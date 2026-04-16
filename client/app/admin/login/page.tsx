import { AdminLoginPageContent } from "@/components/admin-login/admin-login-page";
import { SiteFooter } from "@/components/site/site-footer";

export default function AdminLoginPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background font-body text-on-surface antialiased">
      <main className="relative flex grow items-center justify-center px-6 py-12">
        <div className="absolute inset-0 z-0 overflow-hidden">
          <div className="absolute -top-[10%] -left-[5%] h-[60%] w-[40%] rounded-full bg-primary/5 blur-[120px]" />
          <div className="absolute right-[5%] bottom-[0%] h-[50%] w-[30%] rounded-full bg-on-primary-container/5 blur-[100px]" />
        </div>
        <AdminLoginPageContent />
      </main>
      <SiteFooter
        brandAlignClassName="items-center"
        brandText="Elite Motors"
        brandTextClassName="font-headline text-md font-bold text-slate-900"
        copyText="© 2024 Elite Motors. Ayricalikli showroom deneyimi."
        copyTextClassName="font-body text-xs tracking-wide text-slate-500"
        footerClassName="mt-auto w-full bg-slate-100"
        linkClassName="font-body text-xs tracking-wide text-slate-500 transition-colors duration-200 hover:text-blue-900"
        links={[
          { href: "#", label: "Gizlilik Politikasi" },
          { href: "#", label: "Kullanim Kosullari" },
          { href: "#", label: "Cerez Tercihleri" },
          { href: "#", label: "Sahibinden Magazasi" },
        ]}
        linksGapClassName="gap-6"
        showIcons={false}
        wrapperClassName="flex flex-col items-center justify-between gap-4 px-12 py-8 md:flex-row"
      />
    </div>
  );
}