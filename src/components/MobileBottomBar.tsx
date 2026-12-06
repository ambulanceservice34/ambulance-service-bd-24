"use client";

import { ArrowRight, Phone } from "lucide-react";
import { SITE } from "@/data/site-data";
import { BN_COMMON } from "@/data/translations-bn";
import { useLanguage } from "@/context/LanguageContext";

export function MobileBottomBar() {
  const { isBn } = useLanguage();

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-[var(--line)] bg-white/95 px-3 py-2.5 shadow-[0_-12px_32px_-12px_rgba(11,11,15,0.2)] backdrop-blur-md md:hidden">
      <div className="mx-auto max-w-[480px]">
        <a
          href={SITE.phoneHref}
          className="inline-flex w-full items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-[var(--color-call)] px-5 py-3 text-sm font-bold text-white shadow-[0_10px_24px_-8px_rgba(200,16,46,0.6)] active:scale-[0.98]"
        >
          <Phone className="h-4 w-4 shrink-0" />
          <span className="font-phone tracking-tight">
            {isBn ? BN_COMMON.callCta : `Call ${SITE.phoneDisplay} — 24/7`}
          </span>
          <ArrowRight className="h-4 w-4 shrink-0" />
        </a>
      </div>
    </div>
  );
}
