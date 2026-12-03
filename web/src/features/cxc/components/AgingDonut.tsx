// Donut chart para el reporte de aging de CxC.
// Reutiliza el patrón de PipelineDonut (recharts Pie + leyenda inline).

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Clock } from 'lucide-react';
import { CHART, chartTooltipItemStyle, chartTooltipStyle } from '@/lib/chart-theme';
import type { AgingBucket } from '../types';

const BUCKET_CONFIG: Record<
  string,
  { label: string; color: string; dotClass: string }
> = {
  '0-30': { label: '0 – 30 días', color: CHART.success, dotClass: 'bg-success-solid' },
  '31-60': { label: '31 – 60 días', color: CHART.warning, dotClass: 'bg-warning-solid' },
  '61-90': { label: '61 – 90 días', color: 'color-mix(in srgb, var(--chart-warning) 55%, var(--chart-danger))', dotClass: 'bg-warning-solid' },
  '90+': { label: '90+ días', color: CHART.danger, dotClass: 'bg-danger-solid' },
};

function fmtMXN(n: number): string {
  return `$${Number(n || 0).toLocaleString('es-MX', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

interface Props {
  buckets: AgingBucket[];
  loading: boolean;
}

export function AgingDonut({ buckets, loading }: Props) {
  const data = buckets.map((b) => {
    const cfg = BUCKET_CONFIG[b.rango] ?? { label: b.rango, color: CHART.neutral, dotClass: 'bg-muted-foreground' };
    return { ...cfg, rango: b.rango, value: b.monto, count: b.count };
  });

  const totalMonto = data.reduce((a, d) => a + d.value, 0);
  const totalCount = data.reduce((a, d) => a + d.count, 0);

  return (
    <Card>
      <CardHeader className="pb-2 pt-4 px-4">
        <CardTitle className="text-sm font-semibold flex items-center gap-1.5">
          <Clock className="h-4 w-4 text-primary" /> Antigüedad de saldo
        </CardTitle>
      </CardHeader>
      <CardContent className="px-4 pb-4">
        {loading ? (
          <Skeleton className="h-[200px]" />
        ) : totalMonto === 0 ? (
          <div className="h-[200px] flex items-center justify-center text-sm text-muted-foreground">
            Sin saldos pendientes
          </div>
        ) : (
          <div className="flex items-center gap-4 flex-col xl:flex-row">
            {/* Donut */}
            <div className="relative h-[180px] w-[180px] shrink-0">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={data}
                    dataKey="value"
                    nameKey="label"
                    innerRadius={58}
                    outerRadius={84}
                    paddingAngle={2}
                    isAnimationActive={false}
                  >
                    {data.map((d) => (
                      <Cell key={d.rango} fill={d.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(val, _n, p) => [
                      fmtMXN(Number(val)),
                      (p?.payload as { label?: string })?.label ?? '',
                    ]}
                    contentStyle={chartTooltipStyle}
                    itemStyle={chartTooltipItemStyle}
                  />
                </PieChart>
              </ResponsiveContainer>
              {/* Centro */}
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-[10px] uppercase text-muted-foreground">Cargos</span>
                <span className="text-2xl font-light tracking-tight">{totalCount}</span>
              </div>
            </div>

            {/* Leyenda */}
            <ul className="flex-1 min-w-0 space-y-1.5 w-full">
              {data.map((d) => (
                <li key={d.rango} className="flex items-center gap-2 text-xs">
                  <span
                    className="h-2.5 w-2.5 rounded-sm shrink-0"
                    style={{ backgroundColor: d.color }}
                  />
                  <span className="text-muted-foreground flex-1 min-w-0 truncate">{d.label}</span>
                  <span className="text-muted-foreground">{d.count} cargos</span>
                  <span className="font-mono text-foreground text-right whitespace-nowrap">
                    {fmtMXN(d.value)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
