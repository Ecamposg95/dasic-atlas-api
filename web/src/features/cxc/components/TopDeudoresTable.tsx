// Tabla de top deudores con acciones por fila.

import { useState } from 'react';
import { FileText, CreditCard, Users } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  DataTable,
  DataTableHead,
  DataTableBody,
  DataTableRow,
  DataTableEmpty,
} from '@/components/ui/data-table';
import { EmptyState } from '@/components/ui/empty-state';
import { SkeletonRows } from '@/components/ui/skeleton';
import { RegistrarPagoModal } from './RegistrarPagoModal';
import { useIsAdminOrGerente } from '@/lib/permissions';
import type { TopDeudor } from '../types';
import { fmtMoneda } from '@/lib/formato';

function DiasBadge({ dias }: { dias: number }) {
  if (dias > 90) return <Badge variant="rose">{dias}d</Badge>;
  if (dias > 60) return <Badge variant="amber">{dias}d</Badge>;
  if (dias > 30) return <Badge variant="amber">{dias}d</Badge>;
  return <Badge variant="slate">{dias}d</Badge>;
}

interface PagoModal {
  clienteId: number;
  nombreEmpresa: string;
}

interface Props {
  deudores: TopDeudor[];
  loading: boolean;
}

export function TopDeudoresTable({ deudores, loading }: Props) {
  const [pagoModal, setPagoModal] = useState<PagoModal | null>(null);
  const canPay = useIsAdminOrGerente();

  return (
    <>
      <DataTable>
        <DataTableHead>
          <tr>
            <th className="px-3 py-3 text-left">Empresa</th>
            <th className="px-3 py-3 text-right">Saldo</th>
            <th className="px-3 py-3 text-left" title="Días del cargo más atrasado">Atraso</th>
            <th className="px-3 py-3 text-right">Cargos</th>
            <th className="px-3 py-3 text-right">
              <span className="sr-only">Acciones</span>
            </th>
          </tr>
        </DataTableHead>
        <DataTableBody>
          {loading ? (
            <SkeletonRows rows={5} cols={5} />
          ) : deudores.length === 0 ? (
            <DataTableEmpty colSpan={5}>
              <EmptyState icon={Users} title="Sin cuentas por cobrar" className="py-0" />
            </DataTableEmpty>
          ) : (
            deudores.map((d) => (
              <DataTableRow key={d.cliente_id}>
                {/* Empresa */}
                <td className="px-3 py-3 text-foreground text-sm font-medium w-full">
                  {d.nombre_empresa}
                </td>

                {/* Saldo */}
                <td className="px-3 py-3 text-right tabular-nums text-foreground font-medium text-sm whitespace-nowrap">
                  {fmtMoneda(d.saldo)}
                </td>

                {/* Días */}
                <td className="px-3 py-3">
                  <DiasBadge dias={d.dias_max_atraso} />
                </td>

                {/* Cargos */}
                <td className="px-3 py-3 text-right text-muted-foreground text-sm tabular-nums">
                  {d.n_cargos_abiertos}
                </td>

                {/* Acciones */}
                <td className="px-3 py-3">
                  <div className="flex items-center justify-end gap-1">
                    <Button
                      size="sm"
                      variant="ghost"
                      title="Estado de cuenta"
                      aria-label={`Estado de cuenta de ${d.nombre_empresa}`}
                      onClick={() =>
                        window.open(
                          `/api/clientes/${d.cliente_id}/pdf-estado-cuenta`,
                          '_blank',
                        )
                      }
                    >
                      <FileText className="h-3.5 w-3.5" />
                      <span className="ml-1 hidden 2xl:inline">Estado</span>
                    </Button>
                    {canPay && (
                      <Button
                        size="sm"
                        variant="secondary"
                        title="Registrar pago"
                        aria-label={`Registrar pago de ${d.nombre_empresa}`}
                        onClick={() =>
                          setPagoModal({
                            clienteId: d.cliente_id,
                            nombreEmpresa: d.nombre_empresa,
                          })
                        }
                      >
                        <CreditCard className="h-3.5 w-3.5" />
                        <span className="ml-1 hidden 2xl:inline">Pago</span>
                      </Button>
                    )}
                  </div>
                </td>
              </DataTableRow>
            ))
          )}
        </DataTableBody>
      </DataTable>

      {pagoModal && (
        <RegistrarPagoModal
          clienteId={pagoModal.clienteId}
          nombreEmpresa={pagoModal.nombreEmpresa}
          onClose={() => setPagoModal(null)}
        />
      )}
    </>
  );
}
