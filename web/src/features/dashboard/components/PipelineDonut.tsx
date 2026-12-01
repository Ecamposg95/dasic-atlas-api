import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { GitBranch } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CHART, chartTooltipItemStyle, chartTooltipStyle } from '@/lib/chart-theme';
import type { PipelineResponse } from '../types';

const STAGES: { key: keyof PipelineResponse; label: string; color: string }[] = [
  { key: 'nueva', label: 'Nuevas', color: CHART.apoyo },
  { key: 'seguimiento', label: 'Seguimiento', color: CHART.neutral },
  { key: 'por_vencer', label: 'Por vencer', color: CHART.warning },
  { key: 'vencida', label: 'Vencidas', color: CHART.danger },
  { key: 'convertida', label: 'Convertidas', color: CHART.main },
];

function fmtMoney(n: number) {
  return `MXN $${Number(n || 0).toLocaleString('es-MX', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export function PipelineDonut({ pipeline, loading }: { pipeline?: PipelineResponse; loading: boolean }) {
  const data = pipeline
    ? STAGES.map((s) => ({ ...s, value: pipeline[s.key].monto_total_mxn, count: pipeline[s.key].count }))
    : [];
  const totalMonto = data.reduce((a, d) => a + d.value, 0);
  const totalCount = data.reduce((a, d) => a + d.count, 0);

  return (
    <Card>
      <CardHeader className="pb-2 pt-4 px-4">
        <CardTitle className="text-sm font-semibold flex items-center gap-1.5">
          <GitBranch className="h-4 w-4 text-primary" /> Pipeline por etapa
        </CardTitle>
      </CardHeader>
      <CardContent className="px-4 pb-4">
        {loading ? (
          <div className="h-[220px] animate-pulse bg-surface-2 rounded" />
        ) : totalMonto === 0 ? (
          <div className="h-[220px] flex items-center justify-center text-sm text-muted-foreground">Sin pipeline activo</div>
        ) : (
          <div className="flex items-center gap-4 flex-col 2xl:flex-row">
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
                      <Cell key={d.key} fill={d.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(val, _n, p) => [fmtMoney(Number(val)), (p?.payload as { label?: string })?.label ?? '']}
                    contentStyle={chartTooltipStyle}
                    itemStyle={chartTooltipItemStyle}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-[10px] uppercase tracking-[0.14em] text-muted-foreground">Total</span>
                <span className="text-2xl font-light tracking-tight">{totalCount}</span>
              </div>
            </div>
            <ul className="flex-1 min-w-0 space-y-1.5 w-full">
              {data.map((d) => (
                <li key={d.key} className="flex items-center gap-2 text-xs">
                  <span className="h-2.5 w-2.5 rounded-sm shrink-0" style={{ backgroundColor: d.color }} />
                  <span className="text-muted-foreground flex-1 min-w-0 truncate">{d.label}</span>
                  <span className="text-muted-foreground tabular-nums">{d.count}</span>
                  <span className="font-mono text-foreground text-right whitespace-nowrap">{fmtMoney(d.value)}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
