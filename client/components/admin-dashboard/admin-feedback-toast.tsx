"use client";

import { SymbolIcon } from "@/components/shared/symbol-icon";

interface AdminFeedbackToastProps {
  message: string;
  onClose: () => void;
  title: string;
}

export function AdminFeedbackToast({ message, onClose, title }: AdminFeedbackToastProps) {
  return (
    <aside className="fixed top-6 right-6 z-80 w-full max-w-sm overflow-hidden rounded-2xl border border-primary/15 bg-surface-container-lowest/95 shadow-[0_24px_60px_-20px_rgba(0,17,58,0.45)] backdrop-blur-md transition-all duration-300">
      <div className="absolute inset-y-0 left-0 w-1.5 bg-primary" />
      <div className="flex items-start gap-4 px-5 py-4 pl-6">
        <div className="mt-0.5 flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-primary">
          <SymbolIcon name="verified_user" size={20} />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-black tracking-tight text-primary">{title}</p>
          <p className="mt-1 text-sm leading-6 text-on-surface-variant">{message}</p>
        </div>
        <button
          aria-label="Bildirimi kapat"
          className="text-outline transition-colors hover:text-primary"
          onClick={onClose}
          type="button"
        >
          <SymbolIcon name="close" size={18} />
        </button>
      </div>
    </aside>
  );
}