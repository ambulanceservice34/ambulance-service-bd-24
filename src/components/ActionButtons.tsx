"use client";

import { useState } from "react";
import { ArrowRight, CalendarCheck, Check, Copy, Phone, Share2 } from "lucide-react";
import { BN_COMMON } from "@/data/translations-bn";
import { useLanguage } from "@/context/LanguageContext";
import { useCms } from "@/context/CmsContext";

export function CallCtaButton({
  label,
  className = "",
}: {
  label?: string;
  className?: string;
}) {
  const { isBn } = useLanguage();
  const { settings } = useCms();
  const phoneHref = `tel:${settings.phone_raw}`;
  const displayLabel =
    label ??
    (isBn
      ? `কল করুন ${settings.phone_display} — ২৪/৭`
      : `Call ${settings.phone_display} — 24/7`);

  return (
    <a
      href={phoneHref}
      className={`group inline-flex items-center gap-2.5 whitespace-nowrap rounded-full bg-[var(--color-call)] py-2 pl-2 pr-4 text-[0.875rem] font-bold text-white shadow-[0_18px_36px_-12px_rgba(200,16,46,0.58)] transition-all hover:-translate-y-0.5 hover:bg-[var(--color-call-hover)] sm:gap-3 sm:py-2.5 sm:pl-2.5 sm:pr-6 sm:text-base ${className}`}
    >
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-[var(--color-call)] sm:h-10 sm:w-10">
        <Phone className="phone-ring-icon h-4 w-4" />
      </span>
      <span className="font-phone tracking-tight">{displayLabel}</span>
      <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5" />
    </a>
  );
}

export function BookNowCtaButton({
  variant = "solid",
  href,
  label,
  className = "",
}: {
  variant?: "solid" | "outline";
  href?: string;
  label?: string;
  className?: string;
}) {
  const { isBn } = useLanguage();
  const { settings } = useCms();
  const targetHref = href ?? `tel:${settings.phone_raw}`;
  const displayLabel =
    label ?? (isBn ? BN_COMMON.bookNowCta : "Book an ambulance now");

  if (variant === "outline") {
    return (
      <a
        href={targetHref}
        className={`inline-flex items-center gap-2.5 whitespace-nowrap rounded-full border-2 border-[var(--blue)] bg-white px-6 py-3 text-sm font-bold text-[var(--blue-ink)] transition-all hover:-translate-y-0.5 hover:bg-[var(--blue)] hover:text-white ${className}`}
      >
        <CalendarCheck className="h-4 w-4 shrink-0" />
        <span>{displayLabel}</span>
      </a>
    );
  }

  return (
    <a
      href={targetHref}
      className={`inline-flex items-center gap-2.5 whitespace-nowrap rounded-full bg-[var(--blue)] py-2 pl-2 pr-5 text-[0.875rem] font-bold text-white shadow-[0_18px_36px_-12px_rgba(80,112,252,0.55)] transition-all hover:-translate-y-0.5 hover:bg-[var(--blue-ink)] sm:gap-3 sm:py-2.5 sm:pl-2.5 sm:pr-6 sm:text-base ${className}`}
    >
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-[var(--blue-ink)] sm:h-10 sm:w-10">
        <CalendarCheck className="h-4 w-4" />
      </span>
      <span>{displayLabel}</span>
    </a>
  );
}

export function CopyNumberButton() {
  const [copied, setCopied] = useState(false);
  const { isBn } = useLanguage();
  const { settings } = useCms();

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(settings.phone_display);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/8 px-4 py-2 text-xs font-medium text-white/90 transition-colors hover:border-white/40 hover:bg-white/15"
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-emerald-400" />
          <span>{isBn ? BN_COMMON.copied : "Copied"}</span>
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5" />
          <span>{isBn ? BN_COMMON.copyNumber : "Copy number"}</span>
        </>
      )}
    </button>
  );
}

export function ShareNumberButton() {
  const [shared, setShared] = useState(false);
  const { isBn } = useLanguage();
  const { settings } = useCms();

  async function handleShare() {
    const shareText = isBn
      ? `ঢাকায় ২৪/৭ জরুরি অ্যাম্বুলেন্স সার্ভিস (${settings.brand_name_bn}): ${settings.phone_display} — ${settings.short_address_bn}।`
      : `24/7 Emergency Ambulance Service in Dhaka (${settings.brand_name_en}): ${settings.phone_display} — ${settings.short_address_en}. ${settings.tagline_en}`;

    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: settings.brand_name_en,
          text: shareText,
          url: window.location.origin,
        });
        return;
      } catch {
        // Fallback to clipboard copy
      }
    }
    try {
      await navigator.clipboard.writeText(shareText);
      setShared(true);
      setTimeout(() => setShared(false), 2500);
    } catch {
      setShared(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleShare}
      className="inline-flex items-center gap-2.5 rounded-full border border-[var(--line)] bg-white px-5 py-3 text-sm font-medium text-[var(--ink)] shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
    >
      {shared ? (
        <>
          <Check className="h-4 w-4 text-emerald-600" />
          <span>{isBn ? BN_COMMON.sharedCopied : "Number copied to share"}</span>
        </>
      ) : (
        <>
          <Share2 className="h-4 w-4 text-[var(--body)]" />
          <span>
            {isBn ? BN_COMMON.shareNumber : "Share our number with family"}
          </span>
        </>
      )}
    </button>
  );
}
