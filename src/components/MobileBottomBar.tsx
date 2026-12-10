"use client";

import { CalendarCheck, Phone } from "lucide-react";
import { BN_COMMON } from "@/data/translations-bn";
import { useLanguage } from "@/context/LanguageContext";
import { useCms } from "@/context/CmsContext";

export function MobileBottomBar() {
  const { isBn } = useLanguage();
  const { settings } = useCms();
  const phoneHref = `tel:${settings.phone_raw}`;

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-[var(--line)] bg-white/95 px-3 py-2.5 shadow-[0_-12px_32px_-12px_rgba(11,11,15,0.2)] backdrop-blur-md md:hidden">
      <div className="mx-auto grid max-w-[480px] grid-cols-12 gap-2.5">
        <a
          href={phoneHref}
          className="col-span-7 inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[var(--color-call)] px-4 py-3 text-sm font-bold text-white shadow-[0_10px_24px_-8px_rgba(200,16,46,0.6)] active:scale-[0.98]"
        >
          <Phone className="h-4 w-4 shrink-0" />
          <span className="font-phone tracking-tight">
            {isBn ? `কল ${settings.phone_display}` : `Call ${settings.phone_display}`}
          </span>
        </a>

        <a
          href={phoneHref}
          className="col-span-5 inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-[var(--blue)] px-3 py-3 text-sm font-bold text-white shadow-[0_10px_24px_-8px_rgba(80,112,252,0.5)] active:scale-[0.98]"
        >
          <CalendarCheck className="h-4 w-4 shrink-0" />
          <span>{isBn ? BN_COMMON.bookNowShort : "Book now"}</span>
        </a>
      </div>
    </div>
  );
}
