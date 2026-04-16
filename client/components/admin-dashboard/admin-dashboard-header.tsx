interface AdminDashboardHeaderProps {
  onCreate: () => void;
  onSearchChange: (value: string) => void;
  searchQuery: string;
  userEmail: string;
}

import { SymbolIcon } from "@/components/shared/symbol-icon";

export function AdminDashboardHeader({
  onCreate,
  onSearchChange,
  searchQuery,
  userEmail,
}: AdminDashboardHeaderProps) {
  return (
    <header className="sticky top-0 z-40 flex flex-col gap-6 bg-surface/90 px-6 py-6 backdrop-blur-xl lg:flex-row lg:items-center lg:justify-between lg:px-10">
      <div className="min-w-0">
        <h2 className="text-3xl font-extrabold tracking-tight text-primary">
          Envanter Yonetimi
        </h2>
        <p className="mt-1 font-label text-sm text-secondary">
          Giris yapan: {userEmail}
        </p>
      </div>
      <div className="flex flex-col gap-3 md:flex-row md:items-center">
        <div className="flex items-center gap-3 rounded-full border border-outline-variant/10 bg-surface-container-low px-4 py-2">
          <SymbolIcon className="text-primary" name="search" size={18} />
          <input
            className="w-64 border-none bg-transparent text-sm font-label focus:outline-none"
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Baslik, model veya yil ara..."
            type="text"
            value={searchQuery}
          />
        </div>
        <button
          className="flex items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-bold text-white shadow-sm transition-all hover:opacity-90"
          onClick={onCreate}
          type="button"
        >
          <SymbolIcon name="add" size={18} />
          Arac Ekle
        </button>
      </div>
    </header>
  );
}