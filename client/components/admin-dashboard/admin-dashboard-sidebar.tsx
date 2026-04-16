import { SymbolIcon } from "@/components/shared/symbol-icon";

interface AdminDashboardSidebarProps {
  onCreate: () => void;
  onLogout: () => void;
  userEmail: string;
}

const navigationItems = [
  { icon: "dashboard" as const, label: "Genel Bakis" },
  { active: true, icon: "directions_car" as const, label: "Araclar" },
  { icon: "assessment" as const, label: "Envanter" },
  { icon: "settings" as const, label: "Tercihler" },
];

export function AdminDashboardSidebar({ onCreate, onLogout, userEmail }: AdminDashboardSidebarProps) {
  return (
    <aside className="hidden h-screen w-64 flex-col bg-blue-950 p-4 text-white shadow-xl lg:fixed lg:top-0 lg:left-0 lg:z-50 lg:flex">
      <div className="mb-10 px-4">
        <h1 className="text-lg font-black tracking-tighter text-white">Elite Motors</h1>
        <p className="mt-1 font-label text-xs text-slate-300">Yonetim Paneli</p>
      </div>
      <nav className="flex-1 space-y-2 text-white">
        {navigationItems.map((item) => (
          <a
            key={item.label}
            className={
              item.active
                ? "flex items-center gap-3 rounded-lg bg-white/10 px-4 py-3 font-bold text-white"
                : "flex items-center gap-3 rounded-lg px-4 py-3 text-white/85 transition-all hover:bg-white/5 hover:text-white"
            }
            href="#"
          >
            <SymbolIcon name={item.icon} />
            <span className="text-sm text-inherit">{item.label}</span>
          </a>
        ))}
      </nav>
      <div className="mt-auto space-y-4">
        <button
          className="w-full rounded-lg bg-surface-container-lowest py-3 text-sm font-bold text-primary shadow-sm transition-transform duration-200 hover:translate-x-1"
          onClick={onCreate}
          type="button"
        >
          Yeni Ilan Ekle
        </button>
        <div className="rounded-lg bg-white/5 px-4 py-3">
          <p className="font-label text-[10px] uppercase tracking-[0.2em] text-slate-400">Oturum</p>
          <p className="mt-2 truncate text-sm font-medium text-white">{userEmail}</p>
        </div>
        <div className="border-t border-white/10 pt-4">
          <button
            className="flex items-center gap-3 rounded-lg px-4 py-3 text-slate-300 transition-all hover:bg-white/5"
            onClick={onLogout}
            type="button"
          >
            <SymbolIcon name="logout" />
            <span className="text-sm text-white">Cikis Yap</span>
          </button>
        </div>
      </div>
    </aside>
  );
}