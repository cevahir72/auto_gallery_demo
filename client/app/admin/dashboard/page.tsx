import { PagePlaceholder } from "@/components/shared/page-placeholder";

export default function AdminDashboardPage() {
  return (
    <PagePlaceholder
      activeHref="/admin/login"
      description="The Admin Dashboard route is ready. Send its raw HTML and it can be converted into reusable dashboard panels, tables, and management components."
      eyebrow="Control Center"
      title="Admin Dashboard"
    />
  );
}