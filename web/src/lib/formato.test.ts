import { describe, expect, it } from 'vitest';
import { fmtCantidad, fmtEntero, fmtMoneda, fmtMonedaCompacta, fmtNumero, fmtPorcentaje } from './formato';

describe('fmtMoneda', () => {
  it('usa siempre dos decimales y separador de miles', () => {
    expect(fmtMoneda(1200)).toBe('$1,200.00');
    expect(fmtMoneda(1200.5)).toBe('$1,200.50');
    // Antes varias pantallas solo fijaban el mínimo y dejaban pasar «$1.005».
    expect(fmtMoneda(1.005)).toMatch(/^\$1\.0[01]$/);
  });

  it('pone el código de moneda antes del símbolo', () => {
    expect(fmtMoneda(1200, 'USD')).toBe('USD $1,200.00');
    expect(fmtMoneda(1200, 'mxn')).toBe('MXN $1,200.00');
  });

  it('pone el signo antes del símbolo', () => {
    expect(fmtMoneda(-189.38)).toBe('-$189.38');
    expect(fmtMoneda(-189.38, 'MXN')).toBe('MXN -$189.38');
  });

  it('acepta cadenas numéricas del backend', () => {
    expect(fmtMoneda('2500.10', 'MXN')).toBe('MXN $2,500.10');
  });

  it('devuelve raya cuando no hay dato', () => {
    expect(fmtMoneda(null)).toBe('—');
    expect(fmtMoneda(undefined, 'USD')).toBe('—');
    expect(fmtMoneda('')).toBe('—');
    expect(fmtMoneda('abc')).toBe('—');
    expect(fmtMoneda(Number.NaN)).toBe('—');
  });

  it('distingue cero de vacío', () => {
    expect(fmtMoneda(0)).toBe('$0.00');
  });

  it('permite montos sin centavos', () => {
    expect(fmtMoneda(15000, 'MXN', 0)).toBe('MXN $15,000');
  });
});

describe('fmtNumero y derivados', () => {
  it('fija decimales', () => {
    expect(fmtNumero(1234.5)).toBe('1,234.50');
    expect(fmtNumero(20.1234, 4)).toBe('20.1234');
    expect(fmtEntero(12480)).toBe('12,480');
  });

  it('cantidades sin ceros colgantes y máximo tres decimales', () => {
    expect(fmtCantidad(2)).toBe('2');
    expect(fmtCantidad(2.5)).toBe('2.5');
    expect(fmtCantidad(0.125)).toBe('0.125');
  });

  it('porcentaje con un decimal', () => {
    expect(fmtPorcentaje(42.46)).toBe('42.5%');
    expect(fmtPorcentaje(null)).toBe('—');
  });
});

describe('fmtMonedaCompacta', () => {
  it('abrevia miles y millones', () => {
    expect(fmtMonedaCompacta(950)).toBe('$950');
    expect(fmtMonedaCompacta(340_000)).toBe('$340k');
    expect(fmtMonedaCompacta(1_250_000)).toBe('$1.3M');
    expect(fmtMonedaCompacta(-1_200_000)).toBe('-$1.2M');
  });
});
