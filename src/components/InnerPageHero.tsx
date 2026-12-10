"use client";

import Link from "next/link";
import { ArrowRight, Check, Headphones } from "lucide-react";
import { useCms } from "@/context/CmsContext";
import { BookNowCtaButton, CallCtaButton } from "./ActionButtons";

interface InnerPageHeroProps {
  breadcrumb: string;
  badge: string;
  title: string;
  lead: string;
  checklistTitle: string;
  checklist: readonly string[];
  checklistFooter?: string;
  badges?: readonly string[];
  lang?: "en" | "bn";
}

export function InnerPageHero({
  breadcrumb,
  badge,
  title,
  lead,
  checklistTitle,
  checklist,
  checklistFooter = "Call and we help you choose.",
  badges,
  lang = "en",
}: InnerPageHeroProps) {
  const { settings } = useCms();
  const effectiveBadges = badges || [
    settings.hours_short_en,
    "ICU · NICU · AC · Freezer Van",
    "Fare told before dispatch",
  ];
  const phoneHref = `tel:${settings.phone_raw}`;
  return (
    <section lang={lang} className="px-3 pt-4 md:px-6 md:pt-5">
      <div className="mx-auto max-w-[1240px]">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-4 flex items-center gap-2 px-2 text-sm text-[var(--body)]"
        >
          <Link
            href="/"
            className="text-[var(--blue-ink)] underline decoration-[var(--blue)]/30 underline-offset-4 hover:text-[var(--blue)]"
          >
            Home
          </Link>
          <ArrowRight className="h-3.5 w-3.5 text-[var(--gray)]" />
          <span className="text-[var(--ink)]">{breadcrumb}</span>
        </nav>

        {/* Rounded Dark Hero Card */}
        <div className="hero-surface overflow-hidden rounded-[36px] px-6 py-10 text-white shadow-[var(--shadow-soft)] sm:px-10 md:px-14 md:py-14">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* Left Content */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-4 py-1.5 text-xs font-medium text-white/85">
                <span className="h-2 w-2 rounded-full bg-[var(--blue)]" />
                <span>{badge}</span>
              </div>

              <h1 className="mt-5 text-4xl font-semibold leading-[1.03] text-white sm:text-5xl md:text-[3.4rem]">
                {title}
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
                {lead}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <CallCtaButton />
                <BookNowCtaButton />
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-white/75">
                {effectiveBadges.map((item) => (
                  <span key={item} className="inline-flex items-center gap-1.5">
                    <span className="flex h-4 w-4 items-center justify-center rounded-full bg-white/10 text-[var(--blue-soft)]">
                      <Check className="h-2.5 w-2.5" />
                    </span>
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Right White Checklist Card */}
            <div className="lg:col-span-5">
              <div className="rounded-[28px] bg-white p-7 text-[var(--ink)] shadow-[0_24px_56px_-18px_rgba(0,0,0,0.45)] sm:p-8">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--blue-soft)] text-[var(--blue-ink)]">
                    <Headphones className="h-4 w-4" />
                  </span>
                  <h2 className="serif text-xl font-semibold text-[var(--ink)]">
                    {checklistTitle}
                  </h2>
                </div>

                <ol className="mt-6 space-y-4">
                  {checklist.map((step, i) => (
                    <li key={step} className="flex items-start gap-3.5">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--blue-soft)] text-xs font-bold text-[var(--blue-ink)]">
                        {i + 1}
                      </span>
                      <span className="pt-0.5 text-sm leading-relaxed text-[var(--body)]">
                        {step}
                      </span>
                    </li>
                  ))}
                </ol>

                <div className="mt-6 border-t border-[var(--line)] pt-5">
                  <p className="text-xs italic text-[var(--body)]">
                    {checklistFooter}
                  </p>
                  <a
                    href={phoneHref}
                    className="serif mt-1 block text-2xl font-semibold text-[var(--color-call)] hover:underline"
                  >
                    {settings.phone_display}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
