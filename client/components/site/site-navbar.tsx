"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { SymbolIcon } from "@/components/shared/symbol-icon";

const defaultNavItems = [
  { href: "/cars", label: "Inventory" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/admin/login", label: "Admin" },
];

export interface SiteNavbarItem {
  href: string;
  label: string;
  id?: string;
}

interface SiteNavbarProps {
  activeHref?: string;
  brandClassName?: string;
  buttonClassName?: string;
  containerClassName?: string;
  items?: SiteNavbarItem[];
  navClassName?: string;
  navItemsClassName?: string;
  showSearch?: boolean;
}

export function SiteNavbar({
  activeHref,
  brandClassName = "text-xl font-bold tracking-tighter text-blue-950",
  buttonClassName = "rounded-[0.5rem] bg-primary px-5 py-2 text-sm font-semibold text-on-primary transition-transform active:scale-95 hover:opacity-90",
  containerClassName = "mx-auto flex max-w-full items-center justify-between px-8 py-4",
  items = defaultNavItems,
  navClassName = "fixed top-0 z-50 w-full bg-white/80 shadow-sm backdrop-blur-xl",
  navItemsClassName = "hidden gap-6 text-sm font-medium tracking-tight md:flex",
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
                  className={
                    isActive
                      ? "border-b-2 border-blue-900 pb-1 font-bold text-blue-900"
                      : "text-slate-600 transition-colors hover:text-blue-900"
                  }
                  href={item.href}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>
        <div className="flex items-center gap-4">
          {showSearch ? (
            <div className="hidden items-center rounded-[0.25rem] border border-outline-variant/20 bg-surface-container-low px-3 py-1.5 lg:flex">
              <SymbolIcon className="text-outline" name="search" />
              <input
                className="w-48 border-none bg-transparent pl-2 text-xs font-label outline-none"
                placeholder="Search inventory..."
                type="text"
              />
            </div>
          ) : null}
          <button className={buttonClassName}>
            Value Your Trade
          </button>
        </div>
      </div>
    </nav>
  );
}