import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center rounded-full border px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.08em] transition-colors',
  {
    variants: {
      variant: {
        default: 'border-border bg-surface-2 text-muted-foreground',
        cyan: 'border-primary/30 bg-primary/10 text-primary',
        amber: 'border-warning/30 bg-warning/10 text-warning',
        emerald: 'border-success/30 bg-success/10 text-success',
        rose: 'border-danger/30 bg-danger/10 text-danger',
        sky: 'border-info/30 bg-info/10 text-info',
        violet: 'border-apoyo/30 bg-apoyo/10 text-apoyo',
        slate: 'border-border bg-surface-2 text-muted-foreground',
      },
    },
    defaultVariants: { variant: 'default' },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
