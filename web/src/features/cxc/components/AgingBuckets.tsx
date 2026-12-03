// 4 tarjetas de resumen por bucket de aging.

import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import type { AgingBucket } from '../types';

const BUCKET_META: Record<
  string,
  { label: string; accentClass: string; textClass: string; borderClass: string }
> = {
  '0-30': {
    label: '0 – 30 días',
    accentClass: 'bg-success-solid',
    textClass: 'text-success',
    borderClass: 'border-l-success',
  },
  '31-60': {
    label: '31 – 60 días',
    accentClass: 'bg-warning-solid',
    textClass: 'text-warning',
    borderClass: 'border-l-warning',
  },
  '61-90': {
    label: '61 – 90 días',
    accentClass: 'bg-warning-solid',
    textClass: 'text-warning',
    borderClass: 'border-l-warning',
  },
  '90+': {
    label: '90+ días',
    accentClass: 'bg-danger-solid',
    textClass: 'text-danger',
    borderClass: 'border-l-danger',
  },
};

function fmtMXN(n: number): string {
  return n.toLocaleString('es-MX', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

interface Props {
  buckets: AgingBucket[];
  loading: boolean;
}

function BucketSkeleton() {
  return (
    <Card>
      <CardContent className="p-4">
        <div className="space-y-2">
          <Skeleton className="h-3 w-20" />
          <Skeleton className="h-7 w-32" />
          <Skeleton className="h-3 w-16" />
        </div>
      </CardContent>
    </Card>
  );
}

export function AgingBuckets({ buckets, loading }: Props) {
  if (loading) {
    return (
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4 xl:grid-cols-2 2xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <BucketSkeleton key={i} />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-4 xl:grid-cols-2 2xl:grid-cols-4">
      {buckets.map((bucket) => {
        const meta = BUCKET_META[bucket.rango] ?? {
          label: bucket.rango,
          accentClass: 'bg-muted-foreground',
          textClass: 'text-muted-foreground',
          borderClass: 'border-l-muted-foreground',
        };
        return (
          // El tono va en un punto junto a la etiqueta (no en un filo lateral, que
          // se deforma con el radio de la card) y la cifra ya no se sale del ancho.
          <Card key={bucket.rango}>
            <CardContent className="p-4">
              <p className="flex items-center gap-1.5 text-[10.5px] text-muted-foreground uppercase tracking-[0.12em] mb-1.5">
                <span className={`h-2 w-2 shrink-0 rounded-full ${meta.accentClass}`} aria-hidden="true" />
                {meta.label}
              </p>
              <p className={`text-lg leading-tight font-light tracking-tight tabular-nums break-words ${meta.textClass}`}>
                ${fmtMXN(bucket.monto)}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                {bucket.count} cargo{bucket.count !== 1 ? 's' : ''}
              </p>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
