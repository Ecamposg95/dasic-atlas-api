import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { statusTone, toneClasses, type StatusTone } from './status-tones';

/**
 * Contraste de los tonos de estado, calculado — no revisado a ojo.
 *
 * Historia: `status-tones.ts` usaba la rampa oscura de Tailwind sin `dark:` y
 * en tema claro pintaba `emerald-400` sobre un lavado casi blanco: 1.66:1,
 * contra el mínimo de 4.5:1 de WCAG AA. No se detecta leyendo el código: hay
 * que hacer la cuenta.
 *
 * Hoy los tonos salen de los tokens de `index.css` (`--success`, `--warning`,
 * `--info`, `--danger`), así que este test LEE ese archivo y calcula el
 * contraste real de cada tono en tema claro y oscuro. Si alguien retoca un
 * token y lo deja ilegible, falla aquí.
 */

const CSS = readFileSync(resolve(dirname(fileURLToPath(import.meta.url)), '../index.css'), 'utf8');

/** Tokens HSL (`--x: H S% L%;`) del bloque que abre con `selector {`. */
function tokens(selector: string): Record<string, [number, number, number]> {
  const inicio = CSS.indexOf(`\n${selector} {`);
  if (inicio < 0) throw new Error(`No encontré el bloque ${selector} en index.css`);
  const bloque = CSS.slice(inicio, CSS.indexOf('\n}', inicio));
  const out: Record<string, [number, number, number]> = {};
  for (const m of bloque.matchAll(/--([\w-]+):\s*([\d.]+)\s+([\d.]+)%\s+([\d.]+)%\s*;/g)) {
    out[m[1]] = [Number(m[2]), Number(m[3]), Number(m[4])];
  }
  return out;
}

type RGB = [number, number, number];

function hslARgb([h, s, l]: [number, number, number]): RGB {
  const sat = s / 100;
  const luz = l / 100;
  const a = sat * Math.min(luz, 1 - luz);
  const f = (n: number) => {
    const k = (n + h / 30) % 12;
    return luz - a * Math.max(-1, Math.min(k - 3, 9 - k, 1));
  };
  return [f(0), f(8), f(4)];
}

function luminancia(rgb: RGB): number {
  const [r, g, b] = rgb.map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contraste(a: RGB, b: RGB): number {
  const [x, y] = [luminancia(a), luminancia(b)];
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}

/** Mezcla `fg` con opacidad `alpha` sobre `bg` (las clases `/10` de Tailwind). */
function mezclar(fg: RGB, alpha: number, bg: RGB): RGB {
  return [0, 1, 2].map((i) => fg[i] * alpha + bg[i] * (1 - alpha)) as RGB;
}

const MINIMO_AA = 4.5;
const TONOS: StatusTone[] = ['success', 'warning', 'info', 'danger'];
const CLARO = tokens(':root');
// El tema oscuro solo redefine lo que cambia; lo demás lo hereda de :root.
const OSCURO = { ...CLARO, ...tokens('.dark') };

describe.each([
  ['claro', CLARO],
  ['oscuro', OSCURO],
])('contraste en tema %s', (_nombre, t) => {
  const card = hslARgb(t.surface);

  it.each(TONOS)('%s: texto sobre su tinte al 10% cumple AA', (tono) => {
    // Lo que pinta StatusBadge / Badge: `bg-<tono>/10 text-<tono>` sobre la card.
    const color = hslARgb(t[tono]);
    expect(contraste(color, mezclar(color, 0.1, card))).toBeGreaterThanOrEqual(MINIMO_AA);
  });

  it.each(TONOS)('%s: texto directo sobre el fondo de página cumple AA', (tono) => {
    expect(contraste(hslARgb(t[tono]), hslARgb(t.background))).toBeGreaterThanOrEqual(MINIMO_AA);
  });

  it('primary (texto de acento y enlaces) cumple AA sobre fondo y card', () => {
    const primary = hslARgb(t.primary);
    expect(contraste(primary, hslARgb(t.background))).toBeGreaterThanOrEqual(MINIMO_AA);
    expect(contraste(primary, card)).toBeGreaterThanOrEqual(MINIMO_AA);
  });

  it('el botón primario (texto sobre primary) cumple AA', () => {
    expect(contraste(hslARgb(t['primary-foreground']), hslARgb(t.primary))).toBeGreaterThanOrEqual(MINIMO_AA);
  });

  it('el texto secundario cumple AA sobre fondo y card', () => {
    const muted = hslARgb(t['muted-foreground']);
    expect(contraste(muted, hslARgb(t.background))).toBeGreaterThanOrEqual(MINIMO_AA);
    expect(contraste(muted, card)).toBeGreaterThanOrEqual(MINIMO_AA);
  });

  it.each(['success-solid', 'warning-solid', 'danger-solid', 'info-solid'])(
    '%s lleva texto blanco legible',
    (solido) => {
      expect(contraste([1, 1, 1], hslARgb(t[solido]))).toBeGreaterThanOrEqual(MINIMO_AA);
    },
  );
});

describe('toneClasses usa solo tokens de estado', () => {
  it.each(TONOS)('%s no trae colores crudos ni variante dark:', (tono) => {
    const clases = toneClasses(tono);
    // Un token consciente del tema no necesita `dark:`; si reaparece, alguien
    // volvió a escribir un color crudo, que es como empezó el bug.
    expect(clases).not.toMatch(/dark:/);
    expect(clases).not.toMatch(/-(rose|amber|emerald|sky|red|green|blue)-\d/);
    expect(clases).toContain(`text-${tono}`);
    expect(clases).toContain(`bg-${tono}/`);
  });

  it('neutral usa tokens semánticos', () => {
    expect(toneClasses('neutral')).toContain('text-muted-foreground');
  });
});

describe('statusTone', () => {
  it('mapea estatus conocidos', () => {
    expect(statusTone('pagada')).toBe('success');
    expect(statusTone('cancelada')).toBe('danger');
    expect(statusTone('pendiente')).toBe('warning');
  });

  it('es insensible a mayúsculas', () => {
    expect(statusTone('PAGADA')).toBe('success');
  });

  it('cae a neutral con lo desconocido, null o vacío', () => {
    expect(statusTone('lo_que_sea')).toBe('neutral');
    expect(statusTone(null)).toBe('neutral');
    expect(statusTone('')).toBe('neutral');
  });
});
