import { SymbolIcon } from "@/components/shared/symbol-icon";

export function InventoryPagination() {
  return (
    <div className="mt-16 flex items-center justify-center gap-2">
      <button className="flex h-10 w-10 items-center justify-center rounded-lg bg-surface-container-low text-on-surface transition-colors hover:bg-surface-container-high">
        <SymbolIcon name="chevron_left" size={16} />
      </button>
      <button className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary font-label text-xs font-bold text-on-primary">
        1
      </button>
      <button className="flex h-10 w-10 items-center justify-center rounded-lg bg-surface-container-low font-label text-xs text-on-surface transition-colors hover:bg-surface-container-high">
        2
      </button>
      <button className="flex h-10 w-10 items-center justify-center rounded-lg bg-surface-container-low font-label text-xs text-on-surface transition-colors hover:bg-surface-container-high">
        3
      </button>
      <button className="flex h-10 w-10 items-center justify-center rounded-lg bg-surface-container-low text-on-surface transition-colors hover:bg-surface-container-high">
        <SymbolIcon name="chevron_right" size={16} />
      </button>
    </div>
  );
}