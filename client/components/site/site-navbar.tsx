"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { SymbolIcon } from "@/components/shared/symbol-icon";

const defaultNavItems = [
  { href: "/cars", label: "Envanter" },
  { href: "/about", label: "Hakkimizda" },
  { href: "/contact", label: "Iletisim" },
  { href: "/admin/login", label: "Admin" },
];

export interface SiteNavbarItem {
  href: string;
  label: string;
  id?: string;
}

interface SiteNavbarProps {
  activeHref?: string;
  activeLinkClassName?: string;
  brandClassName?: string;
  buttonClassName?: string;
  buttonLabel?: string;
  containerClassName?: string;
  inactiveLinkClassName?: string;
  items?: SiteNavbarItem[];
  navClassName?: string;
  navItemsClassName?: string;
  searchContainerClassName?: string;
  searchIconClassName?: string;
  searchInputClassName?: string;
  searchPlaceholder?: string;
  searchWrapperClassName?: string;
  showSearch?: boolean;
}

export function SiteNavbar({
  activeHref,
  activeLinkClassName = "border-b-2 border-blue-900 pb-1 font-bold text-blue-900",
  brandClassName = "text-xl font-bold tracking-tighter text-blue-950",
  buttonClassName = "rounded-lg bg-primary px-5 py-2 text-sm font-semibold text-on-primary transition-transform active:scale-95 hover:opacity-90",
  buttonLabel = "Aracinizi Degerlendirin",
  containerClassName = "mx-auto flex max-w-full items-center justify-between px-8 py-4",
  inactiveLinkClassName = "text-slate-600 transition-colors hover:text-blue-900",
  items = defaultNavItems,
  navClassName = "fixed top-0 z-50 w-full bg-white/80 shadow-sm backdrop-blur-xl",
  navItemsClassName = "hidden gap-6 text-sm font-medium tracking-tight md:flex",
  searchContainerClassName = "hidden items-center rounded-xs border border-outline-variant/20 bg-surface-container-low px-3 py-1.5 lg:flex",
  searchIconClassName = "text-outline",
  searchInputClassName = "w-48 border-none bg-transparent pl-2 text-xs font-label outline-none",
  searchPlaceholder = "Envanterde ara...",
  searchWrapperClassName = "flex items-center gap-4",
  showSearch = true,
}: SiteNavbarProps) {
  const pathname = usePathname();
  const currentHref = activeHref ?? pathname;

  return (
    <nav className={navClassName}>
      <div className={containerClassName}>
        <div className="flex items-center gap-8">
          <Link className={brandClassName} href="/">
            Elite Motors
          </Link>
          <div className={navItemsClassName}>
            {items.map((item) => {
              const isActive = currentHref === item.href;

              return (
                <Link
                  key={item.id ?? `${item.href}-${item.label}`}
                  className={isActive ? activeLinkClassName : inactiveLinkClassName}
                  href={item.href}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>
        <div className={searchWrapperClassName}>
          {showSearch ? (
            <div className={searchContainerClassName}>
              <SymbolIcon className={searchIconClassName} name="search" />
              <input
                className={searchInputClassName}
                placeholder={searchPlaceholder}
                type="text"
              />
            </div>
          ) : null}
          <button className={buttonClassName} type="button">
            {buttonLabel}
          </button>
        </div>
      </div>
    </nav>
  );
}