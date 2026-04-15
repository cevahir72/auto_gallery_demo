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
        copyText: "© 2024 Elite Motors. Excellence in Motion.",
        copyTextClassName: "mt-2 text-sm text-blue-900",
        footerClassName:
          "w-full bg-slate-100 px-12 py-8 text-sm text-blue-900",
        linkClassName:
          "text-slate-500 transition-all duration-200 hover:underline decoration-blue-900",
        links: [
          { href: "#", label: "Privacy Policy" },
          { href: "#", label: "Terms of Service" },
          { href: "#", label: "Cookie Settings" },
          { href: "#", label: "Sitemap" },
          { href: "#", label: "Careers" },
        ],
        linksGapClassName: "gap-6",
        showIcons: false,
        wrapperClassName: "flex flex-col items-center justify-between gap-4 md:flex-row",
      }}
      navbarProps={{
        brandClassName: "font-headline text-2xl font-bold tracking-tight text-blue-900",
        buttonClassName:
          "rounded-[0.5rem] bg-primary px-6 py-2.5 font-medium text-on-primary transition-all hover:opacity-90",
        containerClassName:
          "mx-auto flex max-w-full items-center justify-between px-8 py-4",
        items: [
          { href: "/cars", label: "Inventory" },
          { href: "#services", id: "services", label: "Services" },
          { href: "/about", label: "About Us" },
          { href: "#finance", id: "finance", label: "Finance" },
          { href: "/contact", label: "Contact" },
        ],
        navClassName:
          "fixed top-0 z-50 mx-auto flex w-full items-center justify-between bg-white/80 px-8 py-4 backdrop-blur-md",
        navItemsClassName: "hidden items-center gap-8 md:flex",
        showSearch: false,
      }}
    >
      <AboutPageContent />
    </SiteShell>
  );
}