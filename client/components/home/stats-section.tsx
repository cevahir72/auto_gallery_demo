const stats = [
  { value: "15+", label: "Years Excellence" },
  { value: "500+", label: "Deliveries" },
  { value: "100%", label: "Transparency" },
  { value: "24/7", label: "White-Glove Support" },
];

export function StatsSection() {
  return (
    <section className="bg-surface-container-lowest py-24">
      <div className="mx-auto max-w-7xl px-12">
        <div className="grid grid-cols-2 gap-12 md:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="mb-2 font-headline text-5xl font-black text-primary">{stat.value}</p>
              <p className="font-label text-xs font-bold uppercase tracking-[0.2em] text-outline">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}