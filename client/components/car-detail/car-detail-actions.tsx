import Image from "next/image";
import Link from "next/link";

import { SymbolIcon } from "@/components/shared/symbol-icon";

interface CarDetailActionsProps {
  actions: {
    schedulePath: string;
    whatsappUrl: string;
  };
  location: {
    label: string;
    showroom: string;
    mapImageUrl: string;
  };
}

export function CarDetailActions({ actions, location }: CarDetailActionsProps) {
  return (
    <>
      <div className="flex flex-col gap-3 pt-4">
        <a
          className="group flex w-full items-center justify-center gap-2 rounded-[0.5rem] bg-primary py-4 font-headline text-lg font-bold text-on-primary transition-all hover:opacity-90"
          href={actions.whatsappUrl}
          rel="noreferrer"
          target="_blank"
        >
          WhatsApp ile Iletisime Gec
          <SymbolIcon className="transition-transform group-hover:translate-x-1" name="send" />
        </a>
        <Link
          className="w-full rounded-[0.5rem] bg-secondary-container py-4 text-center font-headline text-md font-bold text-on-secondary-container transition-all hover:bg-outline-variant/20"
          href={actions.schedulePath}
        >
          Ozel Gorusme Planla
        </Link>
      </div>
      <div className="flex items-center gap-3 pt-6">
        <div className="h-12 w-12 flex-shrink-0 overflow-hidden rounded-lg bg-surface-container-high">
          <Image
            alt={location.showroom}
            className="h-full w-full object-cover"
            height={48}
            src={location.mapImageUrl}
            width={48}
          />
        </div>
        <div>
          <p className="font-label text-[10px] font-bold uppercase tracking-[0.2em] text-on-surface-variant">
            {location.label}
          </p>
          <p className="text-xs font-semibold">{location.showroom}</p>
        </div>
      </div>
    </>
  );
}