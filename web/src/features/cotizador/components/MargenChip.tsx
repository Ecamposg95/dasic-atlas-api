type Props = { utilidad: number };

export function MargenChip({ utilidad }: Props) {
  let cls = 'bg-success/10 text-success';
  if (utilidad < 5) cls = 'bg-danger/10 text-danger font-bold';
  else if (utilidad < 15) cls = 'bg-warning/10 text-warning';
  return (
    <span className={`text-[10px] px-1.5 py-0.5 rounded ${cls}`}>
      {utilidad.toFixed(1)}% util.
    </span>
  );
}
