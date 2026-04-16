import type { ReactNode } from "react";

import { SiteFooter, type SiteFooterProps } from "./site-footer";
import { SiteNavbar, type SiteNavbarItem } from "./site-navbar";

interface SiteShellProps {
  children: ReactNode;
  activeHref?: string;
  contentClassName?: string;
  footerProps?: SiteFooterProps;
  navbarProps?: {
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
  };
}

export function SiteShell({
  children,
  activeHref,
  contentClassName = "pt-16",
  footerProps,
  navbarProps,
}: SiteShellProps) {
  return (
    <div className="flex min-h-screen flex-col bg-background text-on-surface">
      <SiteNavbar activeHref={activeHref} {...navbarProps} />
      <main className={contentClassName}>{children}</main>
      <SiteFooter {...footerProps} />
    </div>
  );
}