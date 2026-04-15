import type { ReactNode } from "react";

import { SiteFooter, type SiteFooterProps } from "./site-footer";
import { SiteNavbar, type SiteNavbarItem } from "./site-navbar";

interface SiteShellProps {
  children: ReactNode;
  activeHref?: string;
  contentClassName?: string;
  footerProps?: SiteFooterProps;
  navbarProps?: {
    brandClassName?: string;
    buttonClassName?: string;
    containerClassName?: string;
    items?: SiteNavbarItem[];
    navClassName?: string;
    navItemsClassName?: string;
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