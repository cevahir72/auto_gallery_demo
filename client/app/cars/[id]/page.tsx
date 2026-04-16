import Link from "next/link";

import { CarDetailPage } from "@/components/car-detail/car-detail-page";
import { SiteShell } from "@/components/site/site-shell";
import { SymbolIcon } from "@/components/shared/symbol-icon";

interface CarDetailRouteProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function CarDetailRoute({ params }: CarDetailRouteProps) {
  const { id } = await params;

  return (
    <SiteShell
      activeHref="/cars"
      contentClassName="mx-auto max-w-7xl px-4 pt-24 pb-20 md:px-12"
      footerProps={{
        brandAlignClassName: "items-center md:items-start",
        brandText: "Elite Motors",
        copyText: "© 2024 Elite Motors. Ayricalikli showroom deneyimi.",
        copyTextClassName: "font-body text-xs tracking-wide text-slate-500",
        footerClassName: "w-full bg-slate-100 py-8 px-12",
        linkClassName:
          "font-body text-xs tracking-wide text-slate-500 transition-colors hover:text-blue-900",
        links: [
          { href: "#", label: "Gizlilik Politikasi" },
          { href: "#", label: "Kullanim Kosullari" },
          { href: "#", label: "Sahibinden Magazasi" },
        ],
        linksGapClassName: "gap-6",
        showIcons: false,
        wrapperClassName:
          "flex flex-col items-center justify-between gap-4 md:flex-row",
      }}
    >
      <div className="mb-8 flex items-center gap-2">
        <Link
          className="group flex items-center font-label text-sm font-medium text-on-surface-variant transition-colors hover:text-primary"
          href="/cars"
        >
          <SymbolIcon className="mr-1 transition-transform group-hover:-translate-x-1" name="arrow_back" size={16} />
          Envantere Don
        </Link>
      </div>
      <CarDetailPage carId={id} />
    </SiteShell>
  );
}