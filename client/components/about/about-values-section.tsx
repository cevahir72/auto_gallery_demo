import { SymbolIcon } from "@/components/shared/symbol-icon";

const values = [
  {
    icon: "handshake" as const,
    title: "Güven",
    description:
      "Her satışımız ve servisimiz, nesiller boyu sürecek bir güvenin ilk adımıdır. Şeffaflık temel ilkemizdir.",
  },
  {
    icon: "workspace_premium" as const,
    title: "Mükemmellik",
    description:
      "Detaylara olan tutkumuz, sunduğumuz araçların kondisyonundan verdiğimiz danışmanlık hizmetine kadar her noktadadır.",
  },
  {
    icon: "history_edu" as const,
    title: "Miras",
    description:
      "Geçmişin tecrübesini, geleceğin teknolojisiyle harmanlayarak sürdürülebilir bir otomotiv kültürü yaratıyoruz.",
  },
];

export function AboutValuesSection() {
  return (
    <section className="bg-surface py-24">
      <div className="container mx-auto px-8">
        <div className="mb-16 text-center">
          <h2 className="font-headline text-4xl font-extrabold tracking-tight text-primary">
            Değerlerimiz
          </h2>
          <div className="mx-auto mt-4 h-1 w-12 bg-primary" />
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {values.map((value) => (
            <div
              key={value.title}
              className="group rounded-[0.5rem] bg-surface-container-lowest p-10 transition-all duration-300 hover:shadow-xl"
            >
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-lg bg-surface-container-low transition-colors group-hover:bg-primary-container">
                <SymbolIcon className="text-primary group-hover:text-white" name={value.icon} size={22} />
              </div>
              <h4 className="mb-4 font-headline text-2xl font-bold">{value.title}</h4>
              <p className="leading-relaxed text-on-surface-variant">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}