import { AboutPageContent } from "@/components/about/about-page";
import { SiteShell } from "@/components/site/site-shell";

export default function AboutPage() {
  return (
    <SiteShell
      activeHref="/about"
      contentClassName="pt-20"
      footerProps={{
        brandAlignClassName: "items-center md:items-start",
        brandText: "Elite Motors",
        copyText: "© 2024 Elite Motors. Hareketin icindeki zerafet.",
        copyTextClassName: "mt-2 text-sm text-blue-900",
        footerClassName:
          "w-full bg-slate-100 px-12 py-8 text-sm text-blue-900",
        linkClassName:
          "text-slate-500 transition-all duration-200 hover:underline decoration-blue-900",
        links: [
          { href: "#", label: "Gizlilik Politikasi" },
          { href: "#", label: "Kullanim Kosullari" },
          { href: "#", label: "Cerez Tercihleri" },
          { href: "#", label: "Site Haritasi" },
          { href: "#", label: "Kariyer" },
        ],
        linksGapClassName: "gap-6",
        showIcons: false,
        wrapperClassName: "flex flex-col items-center justify-between gap-4 md:flex-row",
      }}
    >
      <AboutPageContent />
    </SiteShell>
  );
}