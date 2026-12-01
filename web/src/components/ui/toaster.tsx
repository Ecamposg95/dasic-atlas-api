import { useEffect, useState } from 'react';
import { X, CheckCircle2, AlertCircle, AlertTriangle, Info } from 'lucide-react';
import type { ToastEvent } from '@/lib/toast';
import { cn } from '@/lib/utils';

type ToastItem = ToastEvent & { id: number };

const ICONS = {
  success: CheckCircle2,
  error: AlertCircle,
  warning: AlertTriangle,
  info: Info,
} as const;

// La superficie del toast es la card del tema (legible en claro y oscuro);
// el tono vive en el icono y en el filo izquierdo.
const TONOS = {
  success: { filo: 'border-l-success', icono: 'text-success' },
  error: { filo: 'border-l-danger', icono: 'text-danger' },
  warning: { filo: 'border-l-warning', icono: 'text-warning' },
  info: { filo: 'border-l-info', icono: 'text-info' },
} as const;

export function Toaster() {
  const [items, setItems] = useState<ToastItem[]>([]);

  useEffect(() => {
    function onToast(e: Event) {
      const ce = e as CustomEvent<ToastEvent>;
      const id = Date.now() + Math.random();
      const item: ToastItem = { id, ...ce.detail };
      setItems((prev) => [...prev, item]);
      setTimeout(() => {
        setItems((prev) => prev.filter((x) => x.id !== id));
      }, ce.detail.kind === 'error' ? 6000 : 3500);
    }
    window.addEventListener('app:toast', onToast);
    return () => window.removeEventListener('app:toast', onToast);
  }, []);

  if (items.length === 0) return null;

  return (
    <div
      className="fixed bottom-4 right-4 left-4 sm:left-auto z-[100] flex flex-col gap-2 sm:w-full sm:max-w-md"
      aria-live="polite"
    >
      {items.map((t) => {
        const Icon = ICONS[t.kind];
        const tono = TONOS[t.kind];
        return (
          <div
            key={t.id}
            // Los errores interrumpen al lector de pantalla; el resto espera turno.
            role={t.kind === 'error' ? 'alert' : 'status'}
            className={cn(
              'modal-in bg-card text-foreground border border-border border-l-[3px] rounded-xl shadow-elev-3 px-4 py-3 flex items-start gap-3',
              tono.filo,
            )}
          >
            <Icon className={cn('h-4 w-4 mt-0.5 shrink-0', tono.icono)} aria-hidden="true" />
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium">{t.title}</div>
              {t.description && <div className="text-xs mt-0.5 text-muted-foreground">{t.description}</div>}
            </div>
            <button
              type="button"
              onClick={() => setItems((prev) => prev.filter((x) => x.id !== t.id))}
              className="-m-1 p-1 rounded-full text-muted-foreground hover:text-foreground hover:bg-surface-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              aria-label="Cerrar aviso"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
