import { SymbolIcon } from "@/components/shared/symbol-icon";

interface CarDetailPanelsProps {
  expertise: {
    label: string;
    title: string;
    description: string;
  };
  tramer: {
    label: string;
    title: string;
    description: string;
  };
}

export function CarDetailPanels({ expertise, tramer }: CarDetailPanelsProps) {
  return (
    <div className="grid grid-cols-2 gap-4">
      <DetailPanel
        description={expertise.description}
        icon="verified_user"
        label={expertise.label}
        title={expertise.title}
      />
      <DetailPanel
        description={tramer.description}
        icon="history"
        label={tramer.label}
        title={tramer.title}
      />
    </div>
  );
}

interface DetailPanelProps {
  description: string;
  icon: "history" | "verified_user";
  label: string;
  title: string;
}

function DetailPanel({ description, icon, label, title }: DetailPanelProps) {
  return (
    <div className="space-y-2 rounded-[0.5rem] bg-surface-container-low p-5">
      <div className="mb-1 flex items-center gap-2">
        <SymbolIcon className="text-primary" name={icon} size={20} />
        <span className="font-label text-[10px] font-bold uppercase tracking-[0.2em] text-on-surface-variant">
          {label}
        </span>
      </div>
      <p className="text-sm font-bold text-on-surface">{title}</p>
      <p className="font-label text-[11px] leading-relaxed text-on-surface-variant">
        {description}
      </p>
    </div>
  );
}