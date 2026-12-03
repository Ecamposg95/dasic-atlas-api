export type StatusTone = 'success' | 'warning' | 'info' | 'danger' | 'neutral';

// Los tonos salen de los tokens de estado de `index.css` (`--success`,
// `--warning`, `--info`, `--danger`), que cambian solos entre tema claro y
// oscuro: aquí no hay ni un color crudo ni un prefijo `dark:`.
//
// Historia: la primera versión usaba la rampa OSCURA de Tailwind sin `dark:`
// y en tema claro pintaba `emerald-400` sobre un lavado casi blanco (1.66:1
// contra el mínimo de 4.5:1 de WCAG AA). `status-tones.test.ts` calcula el
// contraste a partir de los tokens para que nadie los ajuste a ojo.
const TONE_CLASSES: Record<StatusTone, string> = {
  success: 'bg-success/10 text-success border-success/30',
  warning: 'bg-warning/10 text-warning border-warning/30',
  info: 'bg-info/10 text-info border-info/30',
  danger: 'bg-danger/10 text-danger border-danger/30',
  neutral: 'bg-surface-2 text-muted-foreground border-border',
};

export function toneClasses(tone: StatusTone): string {
  return TONE_CLASSES[tone];
}

// Estatus crudo del backend (lowercase) → tono semántico.
const STATUS_TONE: Record<string, StatusTone> = {
  cotizacion: 'info', borrador: 'info', pendiente: 'warning', pagada: 'success', cancelada: 'danger',
  pospuesto: 'warning', completado: 'success',
  activo: 'success', prospecto: 'warning', inactivo: 'danger',
  recibida: 'success', recibida_parcial: 'warning', en_oc: 'info', recibido: 'success',
  promovido: 'success', descartado: 'danger',
  vigente: 'success', vencida: 'danger', por_vencer: 'warning',
  // Estatus orden de compra
  enviada: 'warning', confirmada: 'info', pagado: 'success',
};

export function statusTone(status: string | null | undefined): StatusTone {
  if (!status) return 'neutral';
  return STATUS_TONE[status.toLowerCase()] ?? 'neutral';
}
