import { SymbolIcon } from "@/components/shared/symbol-icon";

interface CarDetailSpecificationsProps {
  items: Array<{
    label: string;
    value: string;
    striped?: boolean;
  }>;
}

export function CarDetailSpecifications({ items }: CarDetailSpecificationsProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 pb-2">
        <SymbolIcon className="text-primary" name="settings" />
        <h3 className="font-label text-sm font-bold uppercase tracking-[0.16em] text-on-surface-variant">
          Teknik Ozellikler
        </h3>
      </div>
      <div className="overflow-hidden rounded-[0.5rem] border border-outline-variant/10 bg-surface-container-lowest">
        {items.map((item) => (
          <div
            key={item.label}
            className={`flex justify-between p-4 ${item.striped ? "bg-surface-container-low" : ""}`}
          >
            <span className="font-label text-xs uppercase tracking-[0.16em] text-on-surface-variant">
              {item.label}
            </span>
            <span className="text-sm font-semibold">{item.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}