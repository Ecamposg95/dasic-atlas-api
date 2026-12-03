import { useEmpresaActividad } from '../../hooks/useEmpresa360';
import { fmtMoneda } from '@/lib/formato';
import { formatFechaInstante } from '@/lib/fechas';

const dot: Record<string, string> = {
  venta: 'bg-success-solid', cotizacion: 'bg-info-solid', remision: 'bg-apoyo-solid',
  pago: 'bg-success-solid', cargo: 'bg-warning-solid',
};

export function ActividadTab({ clienteId }: { clienteId: number }) {
  const { data, isLoading } = useEmpresaActividad(clienteId);
  if (isLoading) return <div className="text-sm text-muted-foreground p-4">Cargando actividad…</div>;
  if (!data?.length) return <div className="text-sm text-muted-foreground p-4">Sin actividad.</div>;
  return (
    <ul className="space-y-2 p-1">
      {data.map((e, i) => (
        <li key={i} className="flex items-start gap-3 rounded-lg border border-border bg-surface-2 p-3">
          <span className={`mt-1.5 h-2 w-2 rounded-full ${dot[e.tipo] ?? 'bg-muted-foreground'}`} />
          <div className="flex-1">
            <div className="text-sm text-foreground">{e.descripcion}</div>
            <div className="text-xs text-muted-foreground">
              {formatFechaInstante(e.fecha)}
              {e.monto != null && ` · ${fmtMoneda(e.monto)}`}
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
