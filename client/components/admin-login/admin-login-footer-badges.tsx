import Image from "next/image";

import { SymbolIcon } from "@/components/shared/symbol-icon";

export function AdminLoginFooterBadges() {
  return (
    <div className="mt-8 flex flex-col items-center gap-6">
      <div className="flex items-center gap-8">
        <BadgeItem icon="verified_user" label="Dogrulanmis Panel" />
        <BadgeItem icon="security" label="SSL Sifreli" />
      </div>
      <div className="group relative h-32 w-full overflow-hidden rounded-lg">
        <Image
          alt="Elite Motors Showroom"
          className="object-cover grayscale opacity-30 transition-all duration-700 group-hover:opacity-100 group-hover:grayscale-0"
          fill
          sizes="(min-width: 768px) 480px, 100vw"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuAh5g7YMxzZ3hd2d4kzsWdBpYCYPwJN3OIqZ5nFqtpohocCnKKQfiZjt1VjWFTM5pZC9jSagL4MIj11hL8eyB7ceMuCibLW6wd0FQjAfHia0OieFzgoqSUK-HDNz_NqoJbqSbYML1GD9sKu2g6juk_xus1dFiB1kpBtKUvuQ-aHwZGtTyZJ4AfDJETXpYjc-S9eMcMzJZpqdLs9lE5Q2cokuuKaTvBbq5U9yFDSnW9kk_rHo0t1tmCdccaPj42JeCUfLsywW0iI8V_e"
        />
        <div className="absolute inset-0 bg-linear-to-t from-background to-transparent" />
      </div>
    </div>
  );
}

interface BadgeItemProps {
  icon: "security" | "verified_user";
  label: string;
}

function BadgeItem({ icon, label }: BadgeItemProps) {
  return (
    <div className="flex cursor-default items-center gap-2 opacity-40 grayscale transition-all hover:opacity-100 hover:grayscale-0">
      <SymbolIcon name={icon} size={20} />
      <span className="font-label text-[10px] font-bold uppercase tracking-tight">{label}</span>
    </div>
  );
}