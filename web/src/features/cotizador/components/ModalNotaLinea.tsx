import { useEffect, useState } from 'react';
import { MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Modal, ModalFooter } from '@/components/ui/modal';
import { useCotizador } from '../store';

const MAX = 1000;

export function ModalNotaLinea() {
  const [open, setOpen] = useState(false);
  const [uid, setUid] = useState<string | null>(null);
  const [texto, setTexto] = useState('');
  const updateLinea = useCotizador((s) => s.updateLinea);

  useEffect(() => {
    function onOpen(e: Event) {
      const ce = e as CustomEvent<{ uid: string }>;
      const it = useCotizador.getState().cart.find((x) => x.uid === ce.detail.uid);
      if (!it) return;
      setUid(ce.detail.uid);
      setTexto(it.observaciones_linea || '');
      setOpen(true);
    }
    window.addEventListener('cot:open-nota', onOpen);
    return () => window.removeEventListener('cot:open-nota', onOpen);
  }, []);

  function onSave() {
    if (!uid) return;
    updateLinea(uid, { observaciones_linea: texto.slice(0, MAX) });
    setOpen(false);
  }

  if (!open) return null;
  return (
    <Modal
      title={<span className="flex items-center gap-2"><MessageSquare className="h-4 w-4 text-primary" /> Nota / productos similares</span>}
      onClose={() => setOpen(false)}
      size="md"
    >
      <textarea
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        rows={8}
        maxLength={MAX}
        placeholder="Texto que aparece en el PDF debajo de la línea (productos similares, condiciones, etc.)…"
        className="w-full text-sm rounded border border-border-strong bg-card px-3 py-2 focus:border-accent-glow outline-none resize-none"
      />
      <div className="text-[10px] text-muted-foreground text-right mt-1">
        {texto.length}/{MAX}
      </div>
      <ModalFooter>
        <Button variant="ghost" size="sm" onClick={() => setOpen(false)}>
          Cancelar
        </Button>
        <Button size="sm" onClick={onSave}>
          Guardar
        </Button>
      </ModalFooter>
    </Modal>
  );
}
