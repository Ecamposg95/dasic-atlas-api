import { useId, useRef } from 'react';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useFocusTrap } from '@/lib/useFocusTrap';
import { useBackdropClose, useEscapeStack } from '@/lib/useEscapeStack';

// Panel lateral (derecha) para vistas rápidas y edición de datos simples.
// Mismo contrato que Modal: cierra con Esc + click fuera; el consumidor
// pone su propio contenido. Unifica los drawers ad-hoc por feature.

export function Drawer({
  title, onClose, children, size = 'md', footer,
}: {
  title: React.ReactNode;
  onClose: () => void;
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  footer?: React.ReactNode;
}) {
  const panelRef = useRef<HTMLElement>(null);
  useFocusTrap(panelRef as React.RefObject<HTMLElement>, true);

  const titleId = useId();
  useEscapeStack(onClose);
  const fondo = useBackdropClose(onClose);

  const sizeCls = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-2xl',
    xl: 'max-w-4xl',
  }[size];

  return (
    <div
      className="fixed inset-0 z-50 bg-foreground/30 dark:bg-black/70 backdrop-blur-sm flex justify-end"
      {...fondo}
    >
      <aside
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={cn(
          'drawer-in h-full w-full bg-card border-l border-border text-foreground shadow-elev-3 flex flex-col',
          sizeCls,
        )}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-border shrink-0">
          <h3 id={titleId} className="text-lg font-medium tracking-tight truncate">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="-mr-1.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-surface-2 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-5 py-4">{children}</div>
        {footer && (
          <div className="flex justify-end gap-2 px-5 py-3 border-t border-border shrink-0">{footer}</div>
        )}
      </aside>
    </div>
  );
}
