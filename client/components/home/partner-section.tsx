import Link from "next/link";

import { SymbolIcon } from "@/components/shared/symbol-icon";

export function PartnerSection() {
  return (
    <section className="bg-surface-container-low py-20">
      <div className="mx-auto max-w-5xl px-12">
        <div className="flex flex-col items-center gap-12 rounded-3xl border border-outline-variant/10 bg-surface-container-lowest p-12 md:flex-row">
          <div className="flex-1 text-center md:text-left">
            <h2 className="mb-4 font-headline text-3xl font-extrabold tracking-tighter text-on-surface">
              Ozel Is Ortagi Varligi
            </h2>
            <p className="mb-8 text-lg text-on-surface-variant">
              Dogrulanmis tum katalogumuzu ve magaza gecmisimizi Turkiye&apos;nin en buyuk
              premium pazar yerinde inceleyin.
            </p>
            <div className="flex flex-wrap justify-center gap-4 md:justify-start">
              <Link
                className="flex items-center gap-3 rounded-lg bg-secondary px-8 py-4 text-sm font-bold text-on-secondary transition-all hover:opacity-90"
                href="#"
              >
                Sahibinden Magazasini Ziyaret Et
                <SymbolIcon name="open_in_new" />
              </Link>
            </div>
          </div>
          <div className="shrink-0 rounded-2xl bg-white p-8 shadow-sm">
            <div className="flex h-12 w-48 items-center justify-center bg-slate-100 text-xl font-black uppercase italic tracking-tighter text-slate-400">
              sahibinden.com
            </div>
            <p className="mt-2 text-center font-label text-[10px] font-bold uppercase tracking-[0.2em] text-outline">
              Dogrulanmis Kurumsal Satici
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}