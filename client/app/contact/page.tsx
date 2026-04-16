import { ContactPageContent } from "@/components/contact/contact-page";
import { SiteShell } from "@/components/site/site-shell";

export default function ContactPage() {
  return (
    <SiteShell
      activeHref="/contact"
      contentClassName="min-h-screen pt-24"
      footerProps={{
        brandText: "Elite Motors",
        brandTextClassName: "mb-2 text-lg font-black text-blue-950",
        copyText: "© 2024 Elite Motors dijital deneyimi. Tum haklari saklidir.",
        copyTextClassName: "max-w-xs text-slate-600",
        footerClassName: "w-full rounded-none bg-slate-100",
        iconClassName: "text-slate-400 transition-colors hover:text-primary",
        iconContainerClassName: "cursor-pointer",
        iconNames: ["public", "share", "campaign"],
        iconSize: 24,
        linkClassName:
          "text-slate-600 opacity-80 underline-offset-4 transition-opacity hover:opacity-100 hover:underline hover:text-blue-900",
        links: [
          { href: "#", label: "Gizlilik Politikasi" },
          { href: "#", label: "Kullanim Kosullari" },
          { href: "#", label: "Cerez Tercihleri" },
          { href: "#", label: "Erisilebilirlik" },
        ],
        linksGapClassName: "gap-8",
        wrapperClassName:
          "flex w-full flex-col items-center justify-between px-12 py-10 text-sm tracking-wide md:flex-row",
      }}
    >
      <ContactPageContent />
    </SiteShell>
  );
}