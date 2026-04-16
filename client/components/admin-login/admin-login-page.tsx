import Link from "next/link";

import { AdminLoginCard } from "./admin-login-card";
import { AdminLoginFooterBadges } from "./admin-login-footer-badges";

export function AdminLoginPageContent() {
  return (
    <div className="relative z-10 w-full max-w-120">
      <div className="mb-10 text-center">
        <Link className="inline-block" href="/">
          <h1 className="mb-2 font-headline text-3xl font-extrabold tracking-tighter text-primary transition-opacity hover:opacity-80">
            Elite Motors
          </h1>
        </Link>
        <p className="font-label text-xs font-medium uppercase tracking-[0.2em] text-outline">
          Ayricalikli Showroom Deneyimi
        </p>
      </div>
      <AdminLoginCard />
      <AdminLoginFooterBadges />
    </div>
  );
}