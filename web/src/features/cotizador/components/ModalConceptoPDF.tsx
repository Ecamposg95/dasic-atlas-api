import { useEffect, useState } from 'react';
import { FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Modal, ModalFooter } from '@/components/ui/modal';
import { useCotizador } from '../store';

export function ModalConceptoPDF() {
  const [open, setOpen] = useState(false);
  const setConcepto = useCotizador((s) => s.setPdfConcepto);
  const [draft, setDraft] = useState('');

  useEffect(() => {
    function onOpen() {
      setDraft(useCotizador.getState().pdf_concepto_unificado);
      setOpen(true);
    }
    window.addEventListener('cot:open-concepto', onOpen);
    return () => window.removeEventListener('cot:open-concepto', onOpen);
  }, []);

  if (!open) return null;
  return (
    <Modal
      title={<span className="flex items-center gap-2"><FileText className="h-4 w-4 text-primary" /> Concepto unificado para PDF</span>}
      onClose={() => setOpen(false)}
      size="md"
    >
      <p className="text-xs text-muted-foreground mb-3">
        Cuando esté activado, el PDF muestra UNA línea con este concepto en lugar del
        detalle por línea. Útil para cotizaciones a clientes que solo necesitan un total
        con descripción ejecutiva.
      </p>
      <textarea
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        rows={6}
        placeholder='Ej. "Suministro de tablero de control eléctrico según especificación adjunta."'
        className="w-full text-sm rounded border border-border-strong bg-card px-3 py-2 focus:border-accent-glow outline-none resize-none"
      />
      <ModalFooter>
        <Button variant="ghost" size="sm" onClick={() => setOpen(false)}>
          Cancelar
        </Button>
        <Button
          size="sm"
          onClick={() => {
            setConcepto(draft);
            setOpen(false);
          }}
        >
          Guardar
        </Button>
      </ModalFooter>
    </Modal>
  );
}
