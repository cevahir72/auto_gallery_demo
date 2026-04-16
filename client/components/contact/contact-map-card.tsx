import Image from "next/image";

import { SymbolIcon } from "@/components/shared/symbol-icon";

export function ContactMapCard() {
  return (
    <div className="group relative h-64 overflow-hidden rounded-lg shadow-sm grayscale transition-all duration-500 hover:grayscale-0">
      <Image
        alt="Map of Zincirlikuyu Istanbul"
        className="object-cover"
        fill
        sizes="(min-width: 1024px) 35vw, 100vw"
        src="https://lh3.googleusercontent.com/aida-public/AB6AXuCrpiyhOAPDt7ok-ij0HtydH5UXriB8HW7lAtAtol7LTLxYJxjEohGBLoro1Q9IpOby75rUrXrPHDNF2BFKQgTYQi89bDLkvwMlvwvkMU7K9Sq9M0rGAUFI-4JGVI_APxaJqzcKuMGBMKhxduGB5aKACmRV2_E_KABVXdF-UPc763BHWxg7reKaiJG0gUSuHbePvluu6VD8oz2hzJYxwyvKxdlJU76-Ne_77rNA65MaCtsgMFhYI_eHf7RNf156fZ89ouzdTVrKho2G"
      />
      <div className="absolute inset-0 bg-primary/20 transition-colors group-hover:bg-transparent" />
      <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-lg bg-surface-container-lowest px-4 py-2 text-sm font-bold">
        <SymbolIcon className="scale-75 text-primary" name="explore" />
        Google Haritalar'da Ac
      </div>
    </div>
  );
}