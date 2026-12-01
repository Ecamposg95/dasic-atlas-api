import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Modal, ModalFooter } from '@/components/ui/modal';
import type { RemisionLineaEdit } from '../types';

export function AgregarLineaFantasmaModal({
  open,
  onClose,
  onAdd,
  initialDescripcion,
  initialSku,
}: {
  open: boolean;
  onClose: () => void;
  onAdd: (linea: RemisionLineaEdit) => void;
  /** Prefill desde el buscador (ProductSearchPanel.onOpenAddFantasma). Solo
   * aplica al montar — el editor monta el modal condicionalmente para que
   * cada apertura tome el prefill fresco. */
  initialDescripcion?: string;
  initialSku?: string;
}) {
  const [descripcion, setDescripcion] = useState(initialDescripcion ?? '');
  const [sku, setSku] = useState(initialSku ?? '');
  const [claveUnidad, setClaveUnidad] = useState('');
  const [cantidad, setCantidad] = useState('1');
  const [precio, setPrecio] = useState('0');
  const [err, setErr] = useState<string | null>(null);

  if (!open) return null;

  function reset() {
    setDescripcion(''); setSku(''); setClaveUnidad(''); setCantidad('1'); setPrecio('0'); setErr(null);
  }

  function handleClose() {
    reset();
    onClose();
  }

  function onSave() {
    const desc = descripcion.trim();
    if (!desc) { setErr('La descripción es obligatoria.'); return; }
    const q = parseInt(cantidad, 10);
    if (!Number.isFinite(q) || q <= 0) { setErr('La cantidad debe ser mayor a 0.'); return; }
    onAdd({
      detalle_orden_id: null,
      incluir: true,
      descripcion: desc,
      sku: sku.trim() || null,
      clave_unidad_sat: claveUnidad.trim() || null,
      precio_unitario: parseFloat(precio) || 0,
      cantidad: q,
      cantidad_max: null,
      observaciones_linea: '',
    });
    reset();
    onClose();
  }

  return (
    <Modal title="Agregar producto fantasma" onClose={handleClose} size="md">
      <div className="space-y-3">
        <div>
          <label className="block text-xs text-muted-foreground mb-1">Descripción *</label>
          <Input value={descripcion} onChange={(e) => setDescripcion(e.target.value)} placeholder="Descripción del producto" />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs text-muted-foreground mb-1">SKU</label>
            <Input value={sku} onChange={(e) => setSku(e.target.value)} className="font-mono" />
          </div>
          <div>
            <label className="block text-xs text-muted-foreground mb-1">Clave unidad SAT</label>
            <Input value={claveUnidad} onChange={(e) => setClaveUnidad(e.target.value)} maxLength={10} placeholder="Ej. H87" className="font-mono" />
          </div>
          <div>
            <label className="block text-xs text-muted-foreground mb-1">Cantidad *</label>
            <Input type="number" min="1" value={cantidad} onChange={(e) => setCantidad(e.target.value)} />
          </div>
          <div>
            <label className="block text-xs text-muted-foreground mb-1">Precio unitario</label>
            <Input type="number" step="0.01" min="0" value={precio} onChange={(e) => setPrecio(e.target.value)} className="text-right font-mono" />
          </div>
        </div>
        {err && <div className="text-xs bg-danger/10 border border-danger/30 rounded p-2 text-danger">{err}</div>}
      </div>
      <ModalFooter>
        <Button variant="ghost" size="sm" onClick={handleClose}>Cancelar</Button>
        <Button size="sm" onClick={onSave} className="bg-warning-solid hover:bg-warning-solid/90 text-white">Agregar</Button>
      </ModalFooter>
    </Modal>
  );
}
