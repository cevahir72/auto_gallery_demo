import Link from "next/link";

import { SymbolIcon } from "@/components/shared/symbol-icon";

type FooterIconName = "campaign" | "location_on" | "mail" | "public" | "share";

interface FooterLink {
  href: string;
  label: string;
}

export interface SiteFooterProps {
  brandText?: string;
  brandTextClassName?: string;
  iconNames?: FooterIconName[];
  iconClassName?: string;
  iconContainerClassName?: string;
  iconSize?: number;
  linkClassName?: string;
  links?: FooterLink[];
  linksGapClassName?: string;
  brandAlignClassName?: string;
  copyText?: string;
  copyTextClassName?: string;
  footerClassName?: string;
  showIcons?: boolean;
  wrapperClassName?: string;
}

export function SiteFooter({
  brandText = "Elite Motors",
  brandTextClassName = "text-md font-bold text-slate-900",
  iconNames = ["share", "location_on"],
  iconClassName = "",
  iconContainerClassName =
    "flex h-8 w-8 cursor-pointer items-center justify-center rounded-[0.75rem] bg-surface-container-high transition-all hover:bg-primary hover:text-on-primary",
  iconSize = 16,
  linkClassName = "text-xs tracking-wide text-slate-500 transition-colors duration-200 hover:text-blue-900",
  links = [
    { href: "#", label: "Gizlilik Politikasi" },
    { href: "#", label: "Kullanim Kosullari" },
    { href: "#", label: "Cerez Tercihleri" },
    { href: "#", label: "Sahibinden Magazasi" },
  ],
  linksGapClassName = "gap-6",
  brandAlignClassName = "items-center md:items-start",
  copyText = "© 2024 Elite Motors. Ayricalikli showroom deneyimi.",
  copyTextClassName = "text-xs tracking-wide text-slate-500",
  footerClassName = "mt-auto w-full border-t border-transparent bg-slate-100",
  showIcons = true,
  wrapperClassName = "flex flex-col items-center justify-between gap-4 px-12 py-8 md:flex-row",
}: SiteFooterProps) {
  return (
    <footer className={footerClassName}>
      <div className={wrapperClassName}>
        <div className={`flex flex-col gap-2 ${brandAlignClassName}`}>
          <span className={brandTextClassName}>{brandText}</span>
          <p className={copyTextClassName}>{copyText}</p>
        </div>
        <div className={`flex flex-wrap justify-center ${linksGapClassName}`}>
          {links.map((link) => (
            <Link key={`${link.href}-${link.label}`} className={linkClassName} href={link.href}>
              {link.label}
            </Link>
          ))}
        </div>
        {showIcons ? (
          <div className="flex gap-4">
            {iconNames.map((iconName) => (
              <div key={iconName} className={iconContainerClassName}>
                <SymbolIcon className={iconClassName} name={iconName} size={iconSize} />
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </footer>
  );
}