import { useEmpresaResumen } from '../../hooks/useEmpresa360';
import { fmtMoneda } from '@/lib/formato';
import { formatFechaDoc } from '@/lib/fechas';

export function ResumenTab({ clienteId }: { clienteId: number }) {
  const { data, isLoading } = useEmpresaResumen(clienteId);
  if (isLoading || !data) return <div className="text-sm text-muted-foreground p-4">Cargando métricas…</div>;
  const cards: [string, string][] = [
    ['Total vendido', fmtMoneda(data.total_vendido)],
    ['Ventas', String(data.n_ventas)],
    ['Cotizaciones', String(data.n_cotizaciones)],
    ['Ticket promedio', fmtMoneda(data.ticket_promedio)],
    ['Última compra', formatFechaDoc(data.ultima_compra)],
    ['Saldo actual', fmtMoneda(data.saldo_actual)],
    ['Crédito disponible', fmtMoneda(data.credito_disponible)],
  ];
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 p-1">
      {cards.map(([label, val]) => (
        <div key={label} className="rounded-2xl border border-border bg-card p-4 shadow-elev-1">
          <div className="text-[10.5px] uppercase tracking-[0.12em] text-muted-foreground">{label}</div>
          <div
            className={`text-xl font-light tracking-tight tabular-nums mt-1.5 ${
              val.startsWith('-') ? 'text-danger' : 'text-foreground'
            }`}
          >
            {val}
          </div>
        </div>
      ))}
    </div>
  );
}
