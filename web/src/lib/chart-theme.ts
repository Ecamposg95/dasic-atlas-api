import type { CSSProperties } from 'react';

// Paleta de gráficas. Los valores viven en `index.css` como variables CSS
// (`--chart-*`), así cambian solos entre tema claro, oscuro y la consola de
// plataforma. Regla de marca (skill atlas-tech-brand): la serie principal va
// en el acento, la de apoyo en índigo/lavanda y el resto en gris; los colores
// de estado solo se usan cuando la serie ES un estado (vencido, por vencer…).
export const CHART = {
  main: 'var(--chart-main)',
  apoyo: 'var(--chart-apoyo)',
  neutral: 'var(--chart-neutral)',
  grid: 'var(--chart-grid)',
  success: 'var(--chart-success)',
  warning: 'var(--chart-warning)',
  danger: 'var(--chart-danger)',
  info: 'var(--chart-info)',
} as const;

/** Tooltip de Recharts sobre la card del tema (antes salía blanco en oscuro). */
export const chartTooltipStyle: CSSProperties = {
  fontSize: 12,
  borderRadius: 12,
  background: 'hsl(var(--surface))',
  border: '1px solid hsl(var(--border))',
  color: 'hsl(var(--foreground))',
  boxShadow: '0 8px 32px -8px hsl(var(--shadow-color) / 0.2)',
};

export const chartTooltipItemStyle: CSSProperties = { color: 'hsl(var(--foreground))' };
