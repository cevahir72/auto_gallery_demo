import { SymbolIcon } from "@/components/shared/symbol-icon";

export interface InventoryFilterValues {
  brand: string;
  maxYear: string;
  minYear: string;
  model: string;
}

interface InventoryFiltersProps {
  availableBrands: string[];
  availableModels: string[];
  filters: InventoryFilterValues;
  onChange: (nextFilters: InventoryFilterValues) => void;
  onReset: () => void;
}

export function InventoryFilters({
  availableBrands,
  availableModels,
  filters,
  onChange,
  onReset,
}: InventoryFiltersProps) {
  const handleChange = <Key extends keyof InventoryFilterValues>(key: Key, value: InventoryFilterValues[Key]) => {
    onChange({
      ...filters,
      [key]: value,
    });
  };

  return (
    <div className="sticky top-28 space-y-8">
      <div>
        <h3 className="mb-6 font-label text-xs font-bold uppercase tracking-[0.2em] text-outline">
          Filtreler
        </h3>
        <div className="space-y-6">
          <div className="space-y-3">
            <label className="block font-headline text-sm font-bold text-on-surface">Marka</label>
            <select
              className="w-full rounded-lg border-none bg-surface-container-lowest px-4 py-3 text-sm font-label shadow-sm focus:ring-2 focus:ring-primary"
              onChange={(event) =>
                onChange({
                  ...filters,
                  brand: event.target.value,
                  model: "",
                })
              }
              value={filters.brand}
            >
              <option value="">Tum Markalar</option>
              {availableBrands.map((brand) => (
                <option key={brand} value={brand}>
                  {brand}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-3">
            <label className="block font-headline text-sm font-bold text-on-surface">Model</label>
            <select
              className="w-full rounded-lg border-none bg-surface-container-lowest px-4 py-3 text-sm font-label shadow-sm focus:ring-2 focus:ring-primary disabled:cursor-not-allowed disabled:opacity-60"
              disabled={availableModels.length === 0}
              onChange={(event) => handleChange("model", event.target.value)}
              value={filters.model}
            >
              <option value="">{filters.brand ? "Tum Modeller" : "Once Marka Secin"}</option>
              {availableModels.map((model) => (
                <option key={model} value={model}>
                  {model}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-3">
            <label className="block font-headline text-sm font-bold text-on-surface">Yil Araligi</label>
            <div className="grid grid-cols-2 gap-2">
              <input
                className="rounded-lg border-none bg-surface-container-lowest px-4 py-3 text-sm font-label shadow-sm focus:ring-2 focus:ring-primary"
                onChange={(event) => handleChange("minYear", event.target.value)}
                placeholder="Baslangic"
                type="number"
                value={filters.minYear}
              />
              <input
                className="rounded-lg border-none bg-surface-container-lowest px-4 py-3 text-sm font-label shadow-sm focus:ring-2 focus:ring-primary"
                onChange={(event) => handleChange("maxYear", event.target.value)}
                placeholder="Bitis"
                type="number"
                value={filters.maxYear}
              />
            </div>
          </div>
          <button
            className="w-full rounded-lg bg-surface-container-high py-3 font-headline font-bold text-on-surface transition-all hover:bg-surface-dim"
            onClick={onReset}
            type="button"
          >
            Filtreleri Sifirla
          </button>
        </div>
      </div>
      <div className="rounded-lg bg-primary-container p-6 text-on-primary-container">
        <div className="mb-4 text-white">
          <SymbolIcon name="stars" size={30} />
        </div>
        <h4 className="mb-2 font-headline font-bold text-white">Ozel Erisim</h4>
        <p className="font-label text-xs leading-normal opacity-80">
          Ozel araclar hizla yeni sahiplerini bulur. Yeni gelen ilanlar icin anlik bildirim alin.
        </p>
      </div>
    </div>
  );
}