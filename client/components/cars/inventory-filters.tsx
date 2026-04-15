import { SymbolIcon } from "@/components/shared/symbol-icon";

export function InventoryFilters() {
  return (
    <div className="sticky top-28 space-y-8">
      <div>
        <h3 className="mb-6 font-label text-xs font-bold uppercase tracking-[0.2em] text-outline">
          Filter Collection
        </h3>
        <div className="space-y-6">
          <div className="space-y-3">
            <label className="block font-headline text-sm font-bold text-on-surface">Brand</label>
            <select className="w-full rounded-[0.5rem] border-none bg-surface-container-lowest px-4 py-3 text-sm font-label shadow-sm focus:ring-2 focus:ring-primary">
              <option>All Brands</option>
              <option>Porsche</option>
              <option>Mercedes-Benz</option>
              <option>BMW</option>
              <option>Audi</option>
              <option>Land Rover</option>
            </select>
          </div>
          <div className="space-y-3">
            <label className="block font-headline text-sm font-bold text-on-surface">Model</label>
            <select className="w-full rounded-[0.5rem] border-none bg-surface-container-lowest px-4 py-3 text-sm font-label shadow-sm focus:ring-2 focus:ring-primary">
              <option>All Models</option>
              <option>911 Carrera</option>
              <option>S-Class</option>
              <option>M4 Competition</option>
              <option>RS6 Avant</option>
            </select>
          </div>
          <div className="space-y-3">
            <label className="block font-headline text-sm font-bold text-on-surface">Year Range</label>
            <div className="grid grid-cols-2 gap-2">
              <input
                className="rounded-[0.5rem] border-none bg-surface-container-lowest px-4 py-3 text-sm font-label shadow-sm focus:ring-2 focus:ring-primary"
                placeholder="From"
                type="number"
              />
              <input
                className="rounded-[0.5rem] border-none bg-surface-container-lowest px-4 py-3 text-sm font-label shadow-sm focus:ring-2 focus:ring-primary"
                placeholder="To"
                type="number"
              />
            </div>
          </div>
          <button className="w-full rounded-[0.5rem] bg-surface-container-high py-3 font-headline font-bold text-on-surface transition-all hover:bg-surface-dim">
            Reset Filters
          </button>
        </div>
      </div>
      <div className="rounded-[0.5rem] bg-primary-container p-6 text-on-primary-container">
        <div className="mb-4 text-white">
          <SymbolIcon name="stars" size={30} />
        </div>
        <h4 className="mb-2 font-headline font-bold text-white">Exclusive Access</h4>
        <p className="font-label text-xs leading-normal opacity-80">
          Our high-end inventory moves quickly. Sign up for instant alerts on new arrivals.
        </p>
      </div>
    </div>
  );
}