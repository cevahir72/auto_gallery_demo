import { SymbolIcon } from "@/components/shared/symbol-icon";

export function ContactSecondarySection() {
  return (
    <section className="mx-auto mb-24 max-w-7xl px-6">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="flex flex-col justify-center rounded-lg bg-surface-container-low p-10 md:col-span-2">
          <h3 className="mb-2 text-2xl font-bold">Ana Showroomumuzu Ziyaret Edin</h3>
          <p className="mb-6 max-w-lg text-on-surface-variant">
            Ozel iklimlendirmeye sahip, mimari olarak ayri bir oneme sahip galerimizde luks
            ve egzotik arac koleksiyonumuzu yakindan deneyimleyin.
          </p>
          <div className="flex gap-4">
            <span className="rounded-full bg-surface-container-highest px-4 py-1.5 font-label text-xs font-bold uppercase tracking-tight">
              Pzt - Cum: 09:00 - 19:00
            </span>
            <span className="rounded-full bg-surface-container-highest px-4 py-1.5 font-label text-xs font-bold uppercase tracking-tight">
              Cmt: 10:00 - 16:00
            </span>
          </div>
        </div>
        <div className="flex flex-col items-center justify-center rounded-lg bg-primary-container p-10 text-center text-on-primary-container">
          <SymbolIcon className="mb-4" name="support_agent" size={40} />
          <h3 className="mb-2 text-xl font-bold">7/24 Danismanlik</h3>
          <p className="mb-6 text-sm opacity-80">
            Mevcut kulup uyelerimize ozel destek hatti.
          </p>
          <button className="text-sm font-bold underline decoration-2 underline-offset-4" type="button">
            Daha Fazla Bilgi
          </button>
        </div>
      </div>
    </section>
  );
}