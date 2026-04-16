import type { ReactNode } from "react";

import { AdminAuthProvider } from "@/components/admin-auth/admin-auth-provider";

interface AdminLayoutProps {
  children: ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  return <AdminAuthProvider>{children}</AdminAuthProvider>;
}