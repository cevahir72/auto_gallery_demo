interface InventoryHeaderProps {
  count?: number;
}

export function InventoryHeader({ count }: InventoryHeaderProps) {
  return (
    <header className="mb-12">
      <h1 className="mb-4 text-5xl font-extrabold tracking-tighter text-on-surface">
        Guncel Envanter
      </h1>
      <p className="max-w-2xl text-sm leading-relaxed text-on-surface-variant">
        Ozenle secilmis premium otomobil koleksiyonumuzu kesfedin. Showroomumuzdaki her arac,
        kalite ve guven standartlarina gore detayli olarak incelenir.
      </p>
      {typeof count === "number" ? (
        <p className="mt-4 font-label text-xs font-semibold uppercase tracking-[0.18em] text-primary/80">
          {count} arac gosteriliyor
        </p>
      ) : null}
    </header>
  );
}