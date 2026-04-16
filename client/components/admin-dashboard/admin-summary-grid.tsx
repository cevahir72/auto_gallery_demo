import { SymbolIcon } from "@/components/shared/symbol-icon";

interface AdminSummaryGridProps {
  featuredCars: number;
  totalCars: number;
  withImages: number;
}

export function AdminSummaryGrid({ featuredCars, totalCars, withImages }: AdminSummaryGridProps) {
  const summaryCards = [
    {
      icon: "directions_car" as const,
      badge: `${totalCars} aktif`,
      badgeClassName: "bg-green-50 text-green-600",
      iconClassName: "bg-primary-container/10 text-primary",
      label: "Toplam Arac",
      value: String(totalCars),
    },
    {
      icon: "payments" as const,
      badge: `${featuredCars} vitrin`,
      badgeClassName: "bg-primary-fixed text-primary",
      iconClassName: "bg-secondary-container/30 text-secondary",
      label: "One Cikan Arac",
      value: String(featuredCars),
    },
    {
      icon: "assessment" as const,
      badge: `${withImages} hazir`,
      badgeClassName: "bg-tertiary-fixed text-on-tertiary-container",
      iconClassName: "bg-tertiary-fixed-dim/20 text-tertiary",
      label: "Gorselli Arac",
      value: String(withImages),
    },
  ];

  return (
    <section className="grid grid-cols-1 gap-6 pt-8 md:grid-cols-3">
      {summaryCards.map((card) => (
        <div
          key={card.label}
          className="rounded-lg bg-surface-container-lowest p-6 shadow-[0_12px_32px_-4px_rgba(25,28,30,0.06)]"
        >
          <div className="mb-4 flex items-start justify-between">
            <div className={`rounded-lg p-3 ${card.iconClassName}`}>
              <SymbolIcon name={card.icon} />
            </div>
            <span className={`rounded px-2 py-1 font-label text-xs font-bold ${card.badgeClassName}`}>
              {card.badge}
            </span>
          </div>
          <p className="font-label text-xs font-semibold uppercase tracking-[0.16em] text-secondary">
            {card.label}
          </p>
          <h3 className="mt-1 text-4xl font-extrabold text-primary">{card.value}</h3>
        </div>
      ))}
    </section>
  );
}