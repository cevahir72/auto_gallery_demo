interface CarDetailHeaderProps {
  edition: string;
  price: string;
  title: string;
}

export function CarDetailHeader({ edition, price, title }: CarDetailHeaderProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-start justify-between">
        <div>
          <p className="font-label text-xs font-semibold uppercase tracking-[0.1em] text-on-primary-container">
            {edition}
          </p>
          <h1 className="mt-1 font-headline text-4xl font-extrabold leading-none tracking-tight text-on-surface">
            {title}
          </h1>
        </div>
        <div className="text-right">
          <p className="font-label text-xs text-on-surface-variant">Tahmini Fiyat</p>
          <p className="font-headline text-3xl font-bold text-primary">{price}</p>
        </div>
      </div>
    </div>
  );
}