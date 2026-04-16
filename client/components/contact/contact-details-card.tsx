import { SymbolIcon } from "@/components/shared/symbol-icon";

const details = [
  {
    icon: "person" as const,
    label: "Yetkili Kisi",
    title: "Ahmet Yılmaz",
    subtitle: "Showroom Muduru",
  },
  {
    icon: "call" as const,
    label: "Telefon",
    title: "+90 (212) 555 01 23",
  },
  {
    icon: "mail" as const,
    label: "E-posta",
    title: "contact@elitemotors.com",
  },
  {
    icon: "location_on" as const,
    label: "Adres",
    title: "Zincirlikuyu, Büyükdere Cd. No:173, 34394 Şişli/İstanbul",
    large: true,
  },
];

export function ContactDetailsCard() {
  return (
    <div className="grow rounded-lg bg-primary p-8 text-on-primary md:p-10">
      <h2 className="mb-8 text-2xl font-bold tracking-tight">Showroom Bilgileri</h2>
      <div className="space-y-8">
        {details.map((detail) => (
          <div key={detail.label} className="flex items-start gap-4">
            <div className="rounded-full bg-primary-container p-3 text-on-primary-container">
              <SymbolIcon name={detail.icon} />
            </div>
            <div>
              <p className="font-label text-xs font-semibold uppercase tracking-[0.2em] text-primary-fixed-dim">
                {detail.label}
              </p>
              <p className={detail.large ? "text-lg leading-relaxed font-medium" : "text-xl font-bold"}>
                {detail.title}
              </p>
              {detail.subtitle ? <p className="text-sm opacity-70">{detail.subtitle}</p> : null}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}