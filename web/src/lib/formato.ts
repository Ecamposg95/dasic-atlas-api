/**
 * Formato único de números y dinero para toda la SPA.
 *
 * Antes cada pantalla traía su propio `fmtMoney` y había ~65 variantes con
 * salidas distintas para el mismo dato («MXN $1,200.00», «US$1,200.00»,
 * «$ 1,200.00 MXN», «$1,200.5»…). Reglas de este módulo:
 *
 *   - Dinero: siempre 2 decimales, separador de miles es-MX.
 *   - Moneda: código ISO antes del símbolo («USD $1,200.00»). Sin código
 *     cuando la pantalla es de una sola moneda («$1,200.00»).
 *   - Negativos: el signo va antes del símbolo («-$189.38», «MXN -$189.38»).
 *   - Sin dato (null, undefined, '', NaN): «—», nunca «$NaN» ni «$0.00».
 *
 * Las fechas viven en `@/lib/fechas`.
 */

type Numerico = number | string | null | undefined;

const VACIO = '—';

function aNumero(n: Numerico): number | null {
  if (n === null || n === undefined || n === '') return null;
  const v = typeof n === 'number' ? n : Number(n);
  return Number.isFinite(v) ? v : null;
}

/** Número con decimales fijos: `fmtNumero(1234.5)` → «1,234.50». */
export function fmtNumero(n: Numerico, decimales = 2): string {
  const v = aNumero(n);
  if (v === null) return VACIO;
  return v.toLocaleString('es-MX', {
    minimumFractionDigits: decimales,
    maximumFractionDigits: decimales,
  });
}

/** Cantidad de documento: hasta 3 decimales, sin ceros colgantes («2», «2.5», «0.125»). */
export function fmtCantidad(n: Numerico): string {
  const v = aNumero(n);
  if (v === null) return VACIO;
  return v.toLocaleString('es-MX', { minimumFractionDigits: 0, maximumFractionDigits: 3 });
}

/** Entero con separador de miles: «12,480». */
export function fmtEntero(n: Numerico): string {
  return fmtNumero(n, 0);
}

/** Porcentaje con un decimal: «42.5%». */
export function fmtPorcentaje(n: Numerico, decimales = 1): string {
  const v = aNumero(n);
  return v === null ? VACIO : `${fmtNumero(v, decimales)}%`;
}

/**
 * Dinero. `fmtMoneda(1200)` → «$1,200.00»; `fmtMoneda(1200, 'USD')` →
 * «USD $1,200.00»; `fmtMoneda(-189.38, 'MXN')` → «MXN -$189.38».
 */
export function fmtMoneda(n: Numerico, moneda?: string | null, decimales = 2): string {
  const v = aNumero(n);
  if (v === null) return VACIO;
  const cifra = `${v < 0 ? '-' : ''}$${fmtNumero(Math.abs(v), decimales)}`;
  const codigo = moneda ? moneda.toUpperCase() : '';
  return codigo ? `${codigo} ${cifra}` : cifra;
}

/** Dinero abreviado para ejes y tarjetas estrechas: «$1.2M», «$340k», «$950». */
export function fmtMonedaCompacta(n: Numerico): string {
  const v = aNumero(n);
  if (v === null) return VACIO;
  const signo = v < 0 ? '-' : '';
  const abs = Math.abs(v);
  if (abs >= 1_000_000) return `${signo}$${(abs / 1_000_000).toFixed(1)}M`;
  if (abs >= 1_000) return `${signo}$${(abs / 1_000).toFixed(0)}k`;
  return `${signo}$${abs.toFixed(0)}`;
}
