"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import { useAdminAuth } from "@/components/admin-auth/admin-auth-provider";
import { SymbolIcon } from "@/components/shared/symbol-icon";

export function AdminLoginCard() {
  const router = useRouter();
  const { errorMessage, login, status } = useAdminAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (status === "authenticated") {
      router.replace("/admin/dashboard");
    }
  }, [router, status]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);

    try {
      await login({ email, password });
      router.replace("/admin/dashboard");
    } catch {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="rounded-lg bg-surface-container-lowest p-10 shadow-[0_12px_32px_-4px_rgba(25,28,30,0.06)] md:p-12">
      <div className="mb-8">
        <h2 className="mb-2 font-headline text-2xl font-bold text-on-surface">Yonetici Girisi</h2>
        <p className="font-label text-sm text-on-surface-variant">
          Envanter yonetim paneline erismek icin giris yapin.
        </p>
      </div>
      <form className="space-y-6" onSubmit={handleSubmit}>
        <div className="space-y-1.5">
          <label
            className="font-label text-xs font-semibold uppercase tracking-[0.16em] text-primary"
            htmlFor="email"
          >
              E-posta Adresi
          </label>
          <div className="relative flex items-center">
            <SymbolIcon className="absolute left-4 text-outline" name="person" size={20} />
            <input
              className="w-full rounded-lg border-none bg-surface-container-low py-4 pr-4 pl-12 text-sm transition-all placeholder:text-outline/60 focus:bg-surface-container-highest focus:outline-none focus:shadow-[0_0_0_2px_rgba(0,17,58,0.1)]"
              autoComplete="email"
              id="email"
              name="email"
              onChange={(event) => setEmail(event.target.value)}
              placeholder="admin@autogallery.local"
              required
              type="email"
              value={email}
            />
          </div>
        </div>
        <div className="space-y-1.5">
          <div className="flex items-end justify-between">
            <label
              className="font-label text-xs font-semibold uppercase tracking-[0.16em] text-primary"
              htmlFor="password"
            >
              Sifre
            </label>
            <a
              className="font-label text-[10px] font-bold uppercase tracking-tight text-outline transition-colors hover:text-primary"
              href="#"
            >
              Erisim Sorunu?
            </a>
          </div>
          <div className="relative flex items-center">
            <SymbolIcon className="absolute left-4 text-outline" name="lock" size={20} />
            <input
              className="w-full rounded-lg border-none bg-surface-container-low py-4 pr-4 pl-12 text-sm transition-all placeholder:text-outline/60 focus:bg-surface-container-highest focus:outline-none focus:shadow-[0_0_0_2px_rgba(0,17,58,0.1)]"
              autoComplete="current-password"
              id="password"
              name="password"
              onChange={(event) => setPassword(event.target.value)}
              placeholder="••••••••"
              required
              type="password"
              value={password}
            />
          </div>
        </div>
        {errorMessage ? (
          <div className="rounded-lg bg-error-container/60 px-4 py-3 font-label text-sm text-error">
            {errorMessage}
          </div>
        ) : null}
        <div className="pt-4">
          <button
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-[linear-gradient(135deg,#00113a_0%,#002366_100%)] py-4 font-headline font-bold text-on-primary shadow-lg transition-all duration-200 hover:opacity-90 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
            disabled={isSubmitting || status === "loading"}
            type="submit"
          >
            <span>{isSubmitting || status === "loading" ? "Giris Yapiliyor..." : "Guvenli Giris"}</span>
            <SymbolIcon name="shield" size={18} />
          </button>
        </div>
      </form>
      <div className="mt-8 flex items-center justify-center gap-4">
        <div className="h-px grow bg-surface-container-high" />
        <span className="font-label text-[10px] font-medium uppercase tracking-[0.2em] text-outline">
          Sifrelenmis Oturum
        </span>
        <div className="h-px grow bg-surface-container-high" />
      </div>
      <div className="mt-6 flex items-center justify-center gap-3">
        <div className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
        <p className="font-label text-[11px] font-medium text-on-surface-variant">
          Tum sistemler aktif ve guvende
        </p>
      </div>
    </div>
  );
}
