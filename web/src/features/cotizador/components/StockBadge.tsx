type Props = { stock: number; qty: number };

export function StockBadge({ stock, qty }: Props) {
  if (stock >= qty) {
    return (
      <span className="text-[10px] bg-success/10 text-success px-1.5 py-0.5 rounded font-medium">
        {stock} en stock
      </span>
    );
  }
  if (stock > 0) {
    return (
      <span className="text-[10px] bg-warning/10 text-warning px-1.5 py-0.5 rounded font-medium">
        {stock}/{qty} · OC
      </span>
    );
  }
  return (
    <span className="text-[10px] bg-danger/10 text-danger px-1.5 py-0.5 rounded font-medium">
      Sin stock · OC
    </span>
  );
}
