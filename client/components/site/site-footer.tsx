import Link from "next/link";

import { SymbolIcon } from "@/components/shared/symbol-icon";

type FooterIconName = "location_on" | "mail" | "share";

interface FooterLink {
  href: string;
  label: string;
}

export interface SiteFooterProps {
  brandText?: string;
  iconNames?: FooterIconName[];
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
  iconNames = ["share", "location_on"],
  linkClassName = "text-xs tracking-wide text-slate-500 transition-colors duration-200 hover:text-blue-900",
  links = [
    { href: "#", label: "Privacy Policy" },
    { href: "#", label: "Terms of Service" },
    { href: "#", label: "Cookie Settings" },
    { href: "#", label: "Sahibinden Store" },
  ],
  linksGapClassName = "gap-6",
  brandAlignClassName = "items-center md:items-start",
  copyText = "© 2024 Elite Motors. Architectural Showroom Excellence.",
  copyTextClassName = "text-xs tracking-wide text-slate-500",
  footerClassName = "mt-auto w-full border-t border-transparent bg-slate-100",
  showIcons = true,
  wrapperClassName = "flex flex-col items-center justify-between gap-4 px-12 py-8 md:flex-row",
}: SiteFooterProps) {
  return (
    <footer className={footerClassName}>
      <div className={wrapperClassName}>
        <div className={`flex flex-col gap-2 ${brandAlignClassName}`}>
          <span className="text-md font-bold text-slate-900">{brandText}</span>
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
              <div
                key={iconName}
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-[0.75rem] bg-surface-container-high transition-all hover:bg-primary hover:text-on-primary"
              >
                <SymbolIcon name={iconName} size={16} />
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </footer>
  );
}