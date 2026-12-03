import { useEffect, useMemo, useRef, useState } from 'react';
import { confirm } from '@/lib/confirm';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { ChevronDown, ChevronLeft, ChevronRight, ChevronUp, ClipboardList, Package, Pencil, Plus, Sliders, Trash2, Upload, X } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { PageHeader } from '@/components/ui/page-header';
import { QueryError } from '@/components/ui/query-error';
import {
  DataTable,
  DataTableBody,
  DataTableEmpty,
  DataTableHead,
  DataTableRow,
} from '@/components/ui/data-table';
import { api } from '@/lib/api';
import { toast } from '@/lib/toast';
import { useIsAdmin, useIsAdminOrGerente } from '@/lib/permissions';
import { useImportProductos, useProductos } from '../hooks/useProductos';
import { useMarcas } from '../hooks/useMarcas';
import { useProveedores } from '../hooks/useProveedores';
import { AjusteStockModal } from '../components/AjusteStockModal';
import { KardexModal } from '../components/KardexModal';
import { ProductoFormModal } from '../components/ProductoFormModal';
import type { Producto } from '../types';
import { fmtMoneda } from '@/lib/formato';

// Banner de feedback de import. Mismo contrato que la versión Jinja:
// text (resumen), type ('success'|'error'), hint (subtítulo), errores[] (lista
// granular por fila, máx 50 visibles + contador "+N más").
type ImportFeedback = {
  text: string;
  type: 'success' | 'error';
  hint?: string;
  errores: string[];
};

const PAGE_SIZE = 50;
const SELECT_CLS = 'h-10 rounded-md border border-border-strong bg-card px-2 text-sm';

// Debounce helper
function useDebounced<T>(value: T, delay = 300): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return debounced;
}

function stockBadge(p: Producto) {
  if (p.es_servicio) return <Badge variant="slate">Servicio</Badge>;
  if (p.stock_actual < p.stock_minimo) {
    return <Badge variant="rose">{p.stock_actual}</Badge>;
  }
  if (p.stock_actual === p.stock_minimo) {
    return <Badge variant="amber">{p.stock_actual}</Badge>;
  }
  return <Badge variant="emerald">{p.stock_actual}</Badge>;
}

export function InventarioPage() {
  const [filtroQ, setFiltroQ] = useState('');
  const [filtroMarca, setFiltroMarca] = useState('');
  const [filtroCategoria, setFiltroCategoria] = useState('');
  const [soloBajoStock, setSoloBajoStock] = useState(false);
  const [page, setPage] = useState(1);

  const [modalNuevo, setModalNuevo] = useState(false);
  const [modalEditar, setModalEditar] = useState<Producto | null>(null);
  const [modalAjuste, setModalAjuste] = useState<Producto | null>(null);
  const [modalKardex, setModalKardex] = useState<Producto | null>(null);

  // Import Excel/CSV: ref al <input type=file> oculto + estado del banner.
  const importInputRef = useRef<HTMLInputElement | null>(null);
  const [importFeedback, setImportFeedback] = useState<ImportFeedback | null>(null);
  const [expandErrores, setExpandErrores] = useState(false);
  const importMut = useImportProductos();

  const filtroQDebounced = useDebounced(filtroQ);

  // Reset page when server-side q changes
  const prevQ = useRef(filtroQDebounced);
  useEffect(() => {
    if (prevQ.current !== filtroQDebounced) {
      setPage(1);
      prevQ.current = filtroQDebounced;
    }
  }, [filtroQDebounced]);

  // Los filtros client-side reducen la página actual → volver a página 1 al cambiarlos
  // (evita quedar en una página alta que tras el filtro queda vacía).
  useEffect(() => { setPage(1); }, [filtroMarca, filtroCategoria, soloBajoStock]);

  const { data: productos = [], isLoading, isPlaceholderData, isError, error, refetch } = useProductos(page, filtroQDebounced);
  const { data: marcas = [] } = useMarcas();
  const { data: proveedores = [] } = useProveedores();
  // `isAdmin` = superadmin + administrador, que es lo que exige `allow_admin`
  // (eliminar producto). `puedeVerCosto` cubre además a gerente_comercial,
  // espejo de a quién le manda costos `listar_productos`, y es también el
  // conjunto de `allow_admin_asistente`, que es lo que exige ajustar stock.
  const isAdmin = useIsAdmin();
  const puedeVerCosto = useIsAdminOrGerente();

  const qc = useQueryClient();

  // 401 → login
  useEffect(() => {
    const status = (error as { status?: number } | undefined)?.status;
    if (status === 401) window.location.href = '/spa/login';
  }, [error]);

  // Categorías únicas derivadas del listado
  const categorias = useMemo(() => {
    const cats = new Set<string>();
    productos.forEach((p) => { if (p.categoria) cats.add(p.categoria); });
    return Array.from(cats).sort();
  }, [productos]);

  // Filtros client-side residuales (marca_id, categoria, bajo stock)
  // q ya va al servidor; estos filtros restringen la página actual
  const filtrados = useMemo(() => {
    return productos.filter((p) => {
      if (filtroMarca && String(p.marca_id) !== filtroMarca) return false;
      if (filtroCategoria && p.categoria !== filtroCategoria) return false;
      if (soloBajoStock && (p.es_servicio || p.stock_actual >= p.stock_minimo)) return false;
      return true;
    });
  }, [productos, filtroMarca, filtroCategoria, soloBajoStock]);

  // Delete mutation
  const deleteMut = useMutation<void, { status?: number; detail?: string }, number>({
    mutationFn: (id) => api.delete<void>(`/api/productos/${id}`),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['productos'] });
      toast({ kind: 'success', title: 'Producto eliminado' });
    },
    onError: (e) => {
      if (e.status === 401) { window.location.href = '/spa/login'; return; }
      if (e.status === 403) {
        toast({ kind: 'error', title: 'Solo admin', description: 'Se requiere rol administrador para eliminar.' });
        return;
      }
      toast({ kind: 'error', title: 'No se pudo eliminar', description: e.detail });
    },
  });

  async function onDelete(p: Producto) {
    if (!(await confirm({ mensaje: `¿Eliminar "${p.nombre}"? Esta acción no se puede deshacer.`, tono: 'danger' }))) return;
    deleteMut.mutate(p.id);
  }

  function clearFiltros() {
    setFiltroQ('');
    setFiltroMarca('');
    setFiltroCategoria('');
    setSoloBajoStock(false);
  }

  // Click en "Importar Excel" → abre el file picker oculto.
  function triggerImport() {
    setImportFeedback(null);
    importInputRef.current?.click();
  }

  // Cuando el usuario selecciona un archivo: lanza la mutation y monta el
  // banner de feedback. Reset del input al final para permitir re-subir el
  // mismo archivo (el browser no dispara change si el value no cambió).
  function onImportFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setExpandErrores(false);
    setImportFeedback(null);
    importMut.mutate(file, {
      onSuccess: (data) => {
        const omitidos = data.omitidos ?? 0;
        const resumen = `Importación lista: ${data.creados} creados, ${data.actualizados} actualizados${omitidos ? `, ${omitidos} omitidos` : ''}.`;
        const errores = Array.isArray(data.errores) ? data.errores : [];
        const tieneErrores = errores.length > 0;
        setImportFeedback({
          text: resumen,
          type: tieneErrores ? 'error' : 'success',
          hint: tieneErrores
            ? 'Stock se aplicó como REPLACE auditable (kardex en /inventario timeline).'
            : 'Importación completa, sin errores. Stock auditado en kardex.',
          errores,
        });
      },
      onError: (err) => {
        if (err.status === 401) { window.location.href = '/spa/login'; return; }
        setImportFeedback({
          text: err.mensaje,
          type: 'error',
          hint: err.columnas_compatibles && err.columnas_compatibles.length
            ? `Plantilla base: ${err.columnas_compatibles.join(', ')}`
            : 'Usa CSV UTF-8 o XLSX como formato de carga.',
          errores: [],
        });
      },
      onSettled: () => {
        if (importInputRef.current) importInputRef.current.value = '';
      },
    });
  }

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-4">
      {/* Header */}
      <PageHeader
        title={
          <span className="flex items-center gap-2">
            <Package className="h-5 w-5 text-primary" /> Inventario
          </span>
        }
        actions={
          <>
            <span className="text-xs text-muted-foreground">{filtrados.length} producto(s)</span>
            <Button size="sm" onClick={() => setModalNuevo(true)}>
              <Plus className="h-4 w-4 mr-1" /> Nuevo producto
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={triggerImport}
              disabled={importMut.isPending}
            >
              <Upload className="h-4 w-4 mr-1" />
              {importMut.isPending ? 'Importando…' : 'Importar Excel'}
            </Button>
            <input
              ref={importInputRef}
              type="file"
              accept=".csv,.xlsx,.xls"
              className="hidden"
              onChange={onImportFile}
            />
          </>
        }
      />

      {/* Banner de feedback del import. Verde si OK, rojo si hubo error o
          errores granulares por fila. Permite expandir la lista de errores. */}
      {importFeedback && (
        <div
          className={
            'rounded-xl border px-4 py-3 text-sm ' +
            (importFeedback.type === 'error'
              ? 'border-danger/30 bg-danger/10 text-danger'
              : 'border-success/30 bg-success/10 text-success')
          }
        >
          <div className="flex items-start justify-between gap-3">
            <p className="flex-1 font-medium">{importFeedback.text}</p>
            <button
              type="button"
              onClick={() => { setImportFeedback(null); setExpandErrores(false); }}
              aria-label="Cerrar aviso"
              className="text-muted-foreground hover:text-foreground transition shrink-0"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          {importFeedback.hint && (
            <p className="mt-1 text-xs text-muted-foreground">{importFeedback.hint}</p>
          )}
          {importFeedback.errores.length > 0 && (
            <div className="mt-2 border-t border-danger/30 pt-2">
              <button
                type="button"
                onClick={() => setExpandErrores((v) => !v)}
                className="text-[11px] text-danger hover:underline font-bold uppercase tracking-wide flex items-center gap-1"
              >
                {expandErrores ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
                Ver {importFeedback.errores.length} error(es) por fila
              </button>
              {expandErrores && (
                <ul className="mt-2 space-y-1 text-[11px] font-mono">
                  {importFeedback.errores.slice(0, 50).map((err, i) => (
                    <li key={i} className="text-danger">{err}</li>
                  ))}
                  {importFeedback.errores.length > 50 && (
                    <li className="text-muted-foreground italic">
                      (+{importFeedback.errores.length - 50} errores adicionales no mostrados)
                    </li>
                  )}
                </ul>
              )}
            </div>
          )}
        </div>
      )}

      {/* Filtros */}
      <div className="bg-card border border-border rounded-xl p-3 flex flex-wrap items-center gap-2">
        <Input
          value={filtroQ}
          onChange={(e) => setFiltroQ(e.target.value)}
          placeholder="Buscar SKU, nombre, marca…"
          className="flex-1 w-full sm:w-auto sm:min-w-[200px]"
        />
        <select
          value={filtroMarca}
          onChange={(e) => setFiltroMarca(e.target.value)}
          className={SELECT_CLS}
        >
          <option value="">Todas las marcas</option>
          {marcas.map((m) => (
            <option key={m.id} value={String(m.id)}>{m.nombre}</option>
          ))}
        </select>
        <select
          value={filtroCategoria}
          onChange={(e) => setFiltroCategoria(e.target.value)}
          className={SELECT_CLS}
        >
          <option value="">Todas las categorías</option>
          {categorias.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <label className="flex items-center gap-1.5 text-sm text-foreground cursor-pointer select-none">
          <input
            type="checkbox"
            checked={soloBajoStock}
            onChange={(e) => setSoloBajoStock(e.target.checked)}
            className="rounded border-border-strong bg-card"
          />
          Solo bajo stock
        </label>
        <Button variant="ghost" size="sm" onClick={clearFiltros}>
          Limpiar
        </Button>
      </div>

      {/* Tabla */}
      <DataTable maxBodyHeight="calc(100vh - 22rem)">
        <DataTableHead sticky>
          <tr>
            {/* SKU y SKU comercial viven bajo el nombre: como columnas propias
                la tabla medía 1186px y se desbordaba incluso a 1440. */}
            <th className="px-3 py-2 text-left">Producto</th>
            <th className="px-3 py-2 text-left">Marca</th>
            <th className="hidden xl:table-cell px-3 py-2 text-left">Categoría</th>
            <th className="hidden xl:table-cell px-3 py-2 text-left">SAT</th>
            <th className="px-3 py-2 text-right">Stock</th>
            {puedeVerCosto && <th className="px-3 py-2 text-right">Costo</th>}
            <th className="px-3 py-2 text-right whitespace-nowrap">Precio público</th>
            <th className="px-3 py-2 text-right">Acciones</th>
          </tr>
        </DataTableHead>
        <DataTableBody>
          {isLoading && (
            <DataTableEmpty colSpan={puedeVerCosto ? 8 : 7}>
              Cargando inventario…
            </DataTableEmpty>
          )}
          {!isLoading && isError && (
            <QueryError error={error} onRetry={() => void refetch()} asRow colSpan={puedeVerCosto ? 8 : 7} />
          )}
          {!isLoading && !isError && filtrados.length === 0 && (
            <DataTableEmpty colSpan={puedeVerCosto ? 8 : 7}>
              <Package className="h-8 w-8 mx-auto text-muted-foreground/70 mb-2" />
              Sin productos que coincidan con los filtros
            </DataTableEmpty>
          )}
          {filtrados.map((p) => (
            <DataTableRow key={p.id}>
              {/* `w-full max-w-0` deja que esta celda absorba el ancho sobrante
                  y que `truncate` recorte en vez de empujar la tabla. */}
              <td className="px-3 py-2 w-full max-w-0">
                <div className="truncate text-foreground font-medium" title={p.nombre}>
                  {p.nombre}
                </div>
                <div
                  className="truncate font-mono text-[11px] text-muted-foreground"
                  title={[p.sku, p.sku_comercial].filter(Boolean).join(' · ')}
                >
                  {p.sku ?? '—'}
                  {p.sku_comercial && p.sku_comercial !== p.sku && (
                    <span className="text-muted-foreground/70"> · {p.sku_comercial}</span>
                  )}
                </div>
              </td>
              <td className="px-3 py-2 text-xs text-foreground whitespace-nowrap">{p.marca ?? '—'}</td>
              <td className="hidden xl:table-cell px-3 py-2 text-xs text-foreground">{p.categoria ?? '—'}</td>
              <td className="hidden xl:table-cell px-3 py-2 text-xs font-mono">
                {p.clave_prod_serv ? (
                  <span className="text-foreground">
                    {p.clave_prod_serv}
                    {p.clave_unidad_sat && (
                      <span className="block text-[10px] text-muted-foreground">{p.clave_unidad_sat}</span>
                    )}
                  </span>
                ) : (
                  <span className="text-muted-foreground/70">—</span>
                )}
              </td>
              <td className="px-3 py-2 text-right">{stockBadge(p)}</td>
              {puedeVerCosto && (
                <td className="px-3 py-2 text-right font-mono text-xs text-foreground whitespace-nowrap">
                  {fmtMoneda(p.costo_compra, p.moneda_compra)}
                </td>
              )}
              <td className="px-3 py-2 text-right font-mono text-xs text-foreground whitespace-nowrap">
                {fmtMoneda(p.precio_publico)}
              </td>
              <td className="px-3 py-2 text-right whitespace-nowrap">
                <button
                  onClick={() => setModalEditar(p)}
                  aria-label="Editar" title="Editar"
                  className="text-muted-foreground hover:text-foreground px-1"
                >
                  <Pencil className="h-4 w-4 inline" />
                </button>
                {/* Ajustar stock exige allow_admin_asistente en el backend;
                    sin este gateo, ventas y operativo veían el botón y
                    recibían 403 tras capturar el ajuste. */}
                {!p.es_servicio && puedeVerCosto && (
                  <button
                    onClick={() => setModalAjuste(p)}
                    aria-label="Ajustar stock" title="Ajustar stock"
                    className="text-primary hover:text-primary/80 px-1"
                  >
                    <Sliders className="h-4 w-4 inline" />
                  </button>
                )}
                <button
                  onClick={() => setModalKardex(p)}
                  aria-label="Kardex" title="Kardex"
                  className="text-apoyo hover:text-apoyo px-1"
                >
                  <ClipboardList className="h-4 w-4 inline" />
                </button>
                {isAdmin && (
                  <button
                    onClick={() => onDelete(p)}
                    aria-label="Eliminar" title="Eliminar"
                    className="text-danger hover:text-danger px-1"
                    disabled={deleteMut.isPending}
                  >
                    <Trash2 className="h-4 w-4 inline" />
                  </button>
                )}
              </td>
            </DataTableRow>
          ))}
        </DataTableBody>
      </DataTable>

      {/* Paginación */}
      {(page > 1 || productos.length === PAGE_SIZE) && (
        <div className={`flex items-center justify-between text-sm text-muted-foreground ${isPlaceholderData ? 'opacity-50' : ''}`}>
          <Button variant="outline" size="sm" disabled={page <= 1 || isPlaceholderData} onClick={() => setPage((p) => Math.max(1, p - 1))}>
            <ChevronLeft className="h-4 w-4 mr-1" /> Anterior
          </Button>
          <span>Página {page}{productos.length === PAGE_SIZE ? ' — hay más registros' : ''}</span>
          <Button variant="outline" size="sm" disabled={productos.length < PAGE_SIZE || isPlaceholderData} onClick={() => setPage((p) => p + 1)}>
            Siguiente <ChevronRight className="h-4 w-4 ml-1" />
          </Button>
        </div>
      )}

      {/* Modal nuevo producto */}
      {modalNuevo && (
        <ProductoFormModal
          marcas={marcas}
          proveedores={proveedores}
          onClose={() => setModalNuevo(false)}
        />
      )}

      {/* Modal editar producto */}
      {modalEditar && (
        <ProductoFormModal
          producto={modalEditar}
          marcas={marcas}
          proveedores={proveedores}
          onClose={() => setModalEditar(null)}
        />
      )}

      {/* Modal ajuste de stock */}
      {modalAjuste && (
        <AjusteStockModal
          producto={modalAjuste}
          onClose={() => setModalAjuste(null)}
        />
      )}

      {/* Modal kardex de movimientos */}
      {modalKardex && (
        <KardexModal
          producto={modalKardex}
          onClose={() => setModalKardex(null)}
        />
      )}
    </div>
  );
}
