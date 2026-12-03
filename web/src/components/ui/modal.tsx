import { useId, useRef } from 'react';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useFocusTrap } from '@/lib/useFocusTrap';
import { useBackdropClose, useEscapeStack } from '@/lib/useEscapeStack';

// Modal shell reutilizable. Cierra en Esc + click fuera; atrapa el foco
// dentro del diálogo y lo restaura al cerrar (useFocusTrap).
// Usar como envoltorio; el consumidor pone su propio contenido.

export function Modal({
  title, onClose, children, size = 'md',
}: {
  title: React.ReactNode;
  onClose: () => void;
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  useFocusTrap(panelRef, true);

  // Solo la capa de arriba responde a Escape (ver useEscapeStack).
  useEscapeStack(onClose);
  const fondo = useBackdropClose(onClose);

  const sizeCls = {
    sm: 'max-w-sm',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
    xl: 'max-w-4xl',
  }[size];

  return (
    <div
      // `data-overlay` avisa a `useAtajos` (cotizador) que hay una capa abierta
      // y que los atajos de teclado de la página deben callar.
      data-overlay
      className="fixed inset-0 z-50 bg-foreground/30 dark:bg-black/70 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
      {...fondo}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={cn(
          // En teléfono es una hoja inferior a todo el ancho; desde `sm` es un diálogo centrado.
          'modal-in bg-card border border-border text-foreground rounded-t-2xl sm:rounded-2xl shadow-elev-3 w-full p-5 sm:p-6 max-h-[92dvh] sm:max-h-[90vh] overflow-y-auto',
          sizeCls,
        )}
      >
        <div className="flex items-center justify-between gap-3 mb-4">
          <h3 id={titleId} className="text-lg font-medium tracking-tight">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="-mr-1.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-surface-2 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function ModalFooter({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col-reverse gap-2 pt-4 mt-4 border-t border-border sm:flex-row sm:justify-end">
      {children}
    </div>
  );
}
