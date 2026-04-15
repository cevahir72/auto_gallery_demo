import Image from "next/image";

import { SymbolIcon } from "@/components/shared/symbol-icon";

import type { InventoryCar } from "./inventory-page";

interface InventoryGridProps {
  cars: InventoryCar[];
}

export function InventoryGrid({ cars }: InventoryGridProps) {
  return (
    <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
      {cars.map((car) => (
        <InventoryCard key={`${car.year}-${car.title}`} car={car} />
      ))}
    </div>
  );
}

interface InventoryCardProps {
  car: InventoryCar;
}

function InventoryCard({ car }: InventoryCardProps) {
  return (
    <div className="group overflow-hidden rounded-[0.5rem] bg-surface-container-lowest shadow-sm transition-all duration-300 hover:shadow-xl">
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          alt={car.alt}
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          fill
          sizes="(min-width: 1024px) 38vw, (min-width: 768px) 50vw, 100vw"
          src={car.image}
        />
      </div>
      <div className="p-8">
        <div className="mb-4 flex items-start justify-between">
          <div>
            <p className="mb-1 font-label text-xs font-bold uppercase tracking-[0.2em] text-outline">
              {car.year}
            </p>
            <h3 className="font-headline text-2xl font-bold text-on-surface">{car.title}</h3>
          </div>
          {car.condition ? (
            <div className="rounded-lg bg-surface-container-low px-3 py-1">
              <p className="font-label text-[10px] font-bold uppercase text-outline">Condition</p>
              <p className="text-xs font-bold text-primary">{car.condition}</p>
            </div>
          ) : null}
        </div>
        {car.specs?.length ? (
          <div className="mb-8 flex items-center gap-4">
            {car.specs.map((spec) => (
              <div key={`${car.title}-${spec.icon}-${spec.value}`} className="flex items-center gap-1.5">
                <SymbolIcon className="text-outline" name={spec.icon} size={18} />
                <span className="font-label text-xs text-on-surface-variant">{spec.value}</span>
              </div>
            ))}
          </div>
        ) : null}
        <div className="flex items-center justify-between border-t border-surface-container pt-6">
          <p className="text-2xl font-black text-primary">{car.price}</p>
          <a
            className="flex items-center gap-2 font-headline text-sm font-bold text-primary hover:underline"
            href="https://sahibinden.com"
          >
            View on Sahibinden
            <SymbolIcon name="open_in_new" size={14} />
          </a>
        </div>
      </div>
    </div>
  );
}