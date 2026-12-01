import { useEffect, useRef } from 'react';

// Pila de capas abiertas (modales, drawers). Escape solo cierra la de ARRIBA.
//
// Antes cada Modal/Drawer registraba su propio listener en `document`, así que
// con una confirmación abierta sobre un formulario un solo Escape cerraba las
// dos capas y se perdía lo capturado en el formulario de abajo.
const pila: symbol[] = [];

export function useEscapeStack(onClose: () => void, enabled = true) {
  // Ref para no re-registrar (y reordenar la pila) si el consumidor pasa una
  // función nueva en cada render.
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!enabled) return;
    const id = Symbol('capa');
    pila.push(id);
    function onKey(e: KeyboardEvent) {
      if (e.key !== 'Escape' || pila[pila.length - 1] !== id) return;
      e.stopPropagation();
      onCloseRef.current();
    }
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      const i = pila.indexOf(id);
      if (i >= 0) pila.splice(i, 1);
    };
  }, [enabled]);
}

/**
 * Cierre por clic en el fondo que exige que el clic EMPIECE y TERMINE en el
 * fondo. Sin esto, seleccionar texto dentro del diálogo y soltar el mouse
 * fuera lo cerraba y descartaba el formulario.
 */
export function useBackdropClose(onClose: () => void) {
  const empezoEnFondo = useRef(false);
  return {
    onMouseDown: (e: React.MouseEvent) => {
      empezoEnFondo.current = e.target === e.currentTarget;
    },
    onClick: (e: React.MouseEvent) => {
      if (empezoEnFondo.current && e.target === e.currentTarget) onClose();
      empezoEnFondo.current = false;
    },
  };
}
