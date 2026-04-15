import { SymbolIcon } from "@/components/shared/symbol-icon";

const missionCards = [
  {
    icon: "visibility" as const,
    title: "Vizyonumuz",
    description:
      "Lüks otomotiv deneyimini dijital ve fiziksel dünyada yeniden tanımlayarak, global ölçekte bir mükemmellik standardı oluşturmak.",
  },
  {
    icon: "rocket_launch" as const,
    title: "Misyonumuz",
    description:
      "Müşterilerimize sadece bir araç değil, kusursuz bir yaşam tarzı sunmak; güven ve şeffaflık ilkelerimizle her kilometrede yanlarında olmak.",
  },
];

export function AboutMissionSection() {
  return (
    <section className="bg-surface-container-low py-24">
      <div className="container mx-auto px-8">
        <div className="overflow-hidden rounded-[0.5rem] bg-outline-variant/20 md:grid md:grid-cols-2 md:gap-px">
          {missionCards.map((card) => (
            <div key={card.title} className="flex flex-col justify-center bg-surface p-16">
              <div className="mb-6 text-primary">
                <SymbolIcon name={card.icon} size={40} />
              </div>
              <h3 className="mb-6 font-headline text-3xl font-bold text-primary">{card.title}</h3>
              <p className="text-xl leading-relaxed font-light text-on-surface-variant">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}