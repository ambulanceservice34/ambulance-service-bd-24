"use client";

import Link from "next/link";
import { ArrowUp, CalendarCheck, Languages, Navigation, Phone, Star } from "lucide-react";
import { SITE } from "@/data/site-data";
import { BN_COMMON, BN_HOME, BN_NAV } from "@/data/translations-bn";
import { useLanguage } from "@/context/LanguageContext";
import { BrandLogo } from "./BrandLogo";

export function SiteFooter() {
  const { isBn, toggleLang } = useLanguage();
  const f = BN_HOME.footer;

  return (
    <footer className="site-footer mt-16 bg-[var(--ink)] pb-20 text-white md:pb-0">
      {/* Top Hotline Strip */}
      <div className="border-b border-white/10">
        <div className="mx-auto flex max-w-[1240px] flex-col items-start justify-between gap-6 px-5 py-10 md:flex-row md:items-center md:px-8">
          <div>
            <div className="flex items-center gap-2 text-xs font-medium text-white/65">
              <span className="inline-block h-2 w-2 rounded-full bg-[var(--blue)]" />
              <span>
                {isBn ? f.hotlineStrip : `${SITE.hoursShort} · Emergency hotline`}
              </span>
            </div>
            <a
              href={SITE.phoneHref}
              className="font-phone mt-1.5 block text-4xl font-bold tracking-tight text-white transition-colors hover:text-[var(--blue-soft)] sm:text-[2.75rem]"
            >
              {SITE.phoneDisplay}
            </a>
            <p className="mt-1 text-sm text-white/55">
              {isBn
                ? f.hotlineSub
                : "Fare told before dispatch · Dhaka and all 64 districts"}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={SITE.phoneHref}
              className="group inline-flex items-center gap-2.5 rounded-full bg-[var(--color-call)] px-6 py-3.5 text-sm font-bold text-white transition-all hover:bg-[var(--color-call-hover)]"
            >
              <Phone className="phone-ring-icon h-4 w-4" />
              <span>{isBn ? f.callNow : "Call now"}</span>
            </a>
            <Link
              href="/contact#callback"
              className="inline-flex items-center gap-2.5 rounded-full bg-[var(--blue)] px-6 py-3.5 text-sm font-bold text-white transition-all hover:bg-[var(--blue-ink)]"
            >
              <CalendarCheck className="h-4 w-4" />
              <span>
                {isBn ? BN_COMMON.bookNowCta : "Book an ambulance now"}
              </span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main 4-Column Grid */}
      <div className="mx-auto grid max-w-[1240px] gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-12 md:px-8">
        {/* Col 1: Brand & NAP */}
        <div className="lg:col-span-4">
          <Link href="/" className="inline-block">
            <BrandLogo variant="dark" className="h-14 w-auto" />
          </Link>
          <p className="mt-4 text-sm text-white/80">
            {isBn ? BN_COMMON.shortTagline : SITE.shortTagline}
          </p>

          <div className="mt-6 space-y-1 text-sm text-white/75">
            <p className="font-semibold text-white">
              {isBn ? "অ্যাম্বুলেন্স সার্ভিস বিডি ২৪" : SITE.name}
            </p>
            <p>{isBn ? BN_COMMON.address : SITE.address}</p>
            <p className="text-xs text-white/50">
              Plus Code {SITE.plusCode.replace(" Dhaka", "")}
            </p>
            <p className="pt-2">
              <a
                href={SITE.phoneHref}
                className="underline decoration-white/40 underline-offset-4 hover:text-white"
              >
                {SITE.phoneDisplay}
              </a>{" "}
              <span className="text-white/50">
                · {isBn ? BN_COMMON.hoursShort : SITE.hoursShort}
              </span>
            </p>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-5 text-xs font-medium text-white/75">
            <a
              href={SITE.googleDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
            >
              <Navigation className="h-3.5 w-3.5" />
              <span>{isBn ? f.directions : "Get directions"}</span>
            </a>
            <a
              href={SITE.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
            >
              <Star className="h-3.5 w-3.5" />
              <span>{isBn ? f.reviews : "See our Google reviews"}</span>
            </a>
          </div>
        </div>

        {/* Col 2: AMBULANCE SERVICES */}
        <div className="lg:col-span-3">
          <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-white/45">
            {isBn ? f.colServices : "Ambulance Services"}
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-white/75">
            <li>
              <Link href="/icu-ambulance-service-dhaka" className="hover:text-white">
                {isBn
                  ? BN_NAV.servicesList["icu-ambulance-service-dhaka"]
                  : "ICU ambulance in Dhaka"}
              </Link>
            </li>
            <li>
              <Link href="/nicu-ambulance-service-dhaka" className="hover:text-white">
                {isBn
                  ? BN_NAV.servicesList["nicu-ambulance-service-dhaka"]
                  : "NICU ambulance for newborns"}
              </Link>
            </li>
            <li>
              <Link href="/ac-ambulance-service" className="hover:text-white">
                {isBn
                  ? BN_NAV.servicesList["ac-ambulance-service"]
                  : "AC ambulance in Dhaka"}
              </Link>
            </li>
            <li>
              <Link href="/freezer-ambulance-service" className="hover:text-white">
                {isBn
                  ? BN_NAV.servicesList["freezer-ambulance-service"]
                  : "Freezer van (লাশবাহী ফ্রিজিং গাড়ি)"}
              </Link>
            </li>
            <li>
              <Link href="/inter-district-ambulance-service" className="hover:text-white">
                {isBn
                  ? BN_NAV.servicesList["inter-district-ambulance-service"]
                  : "Inter-District ambulance"}
              </Link>
            </li>
          </ul>
        </div>

        {/* Col 3: WHERE WE GO */}
        <div className="lg:col-span-3">
          <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-white/45">
            {isBn ? f.colAreas : "Where We Go"}
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-white/75">
            <li>
              <Link href="/ambulance-service-areas-dhaka" className="hover:text-white">
                {isBn ? f.areaLinks.allDhaka : "Areas we serve in Dhaka"}
              </Link>
            </li>
            <li>
              <Link href="/ambulance-service-maghbazar" className="hover:text-white">
                {isBn ? f.areaLinks.maghbazar : "Ambulance in Maghbazar"}
              </Link>
            </li>
            <li>
              <Link href="/ambulance-service-gulshan" className="hover:text-white">
                {isBn ? f.areaLinks.gulshan : "Ambulance in Gulshan"}
              </Link>
            </li>
            <li>
              <Link href="/ambulance-service-mirpur" className="hover:text-white">
                {isBn ? f.areaLinks.mirpur : "Ambulance in Mirpur"}
              </Link>
            </li>
            <li>
              <Link href="/ambulance-service-uttara" className="hover:text-white">
                {isBn ? f.areaLinks.uttara : "Ambulance in Uttara"}
              </Link>
            </li>
            <li>
              <Link href="/ambulance-service-in-chittagong" className="hover:text-white">
                {isBn ? f.areaLinks.chittagong : "Dhaka to Chittagong ambulance"}
              </Link>
            </li>
            <li>
              <Link href="/ambulance-service-khulna" className="hover:text-white">
                {isBn ? f.areaLinks.khulna : "Dhaka to Khulna ambulance"}
              </Link>
            </li>
            <li>
              <Link href="/ambulance-service-barisal" className="hover:text-white">
                {isBn ? f.areaLinks.barisal : "Dhaka to Barisal ambulance"}
              </Link>
            </li>
            <li>
              <Link href="/ambulance-service-benapole" className="hover:text-white">
                {isBn ? f.areaLinks.benapole : "Dhaka to Benapole ambulance"}
              </Link>
            </li>
            <li>
              <Link href="/inter-district-ambulance-service" className="hover:text-white">
                {isBn ? f.areaLinks.interDistrict : "Dhaka to district ambulance"}
              </Link>
            </li>
          </ul>
        </div>

        {/* Col 4: HELP */}
        <div className="lg:col-span-2">
          <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-white/45">
            {isBn ? f.colHelp : "Help"}
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-white/75">
            <li>
              <Link href="/blog" className="hover:text-white">
                {isBn ? f.helpLinks.guides : "Ambulance guides"}
              </Link>
            </li>
            <li>
              <Link href="/about-us" className="hover:text-white">
                {isBn ? f.helpLinks.about : "About us"}
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-white">
                {isBn ? f.helpLinks.contact : "Contact"}
              </Link>
            </li>
            <li>
              <Link href="/contact#callback" className="hover:text-white">
                {isBn ? f.helpLinks.callback : "Request a call back"}
              </Link>
            </li>
            <li>
              <button
                type="button"
                onClick={toggleLang}
                className="inline-flex items-center gap-1.5 text-left hover:text-white"
              >
                <Languages className="h-3.5 w-3.5" />
                <span>{isBn ? "Switch to English" : "বাংলায় দেখুন"}</span>
              </button>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Legal & Social Bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1240px] flex-col items-center justify-between gap-4 px-5 py-6 text-xs text-white/55 sm:flex-row md:px-8">
          <p>{isBn ? f.copyright : `© 2026 ${SITE.name} · Maghbazar, Dhaka`}</p>

          <div className="flex flex-wrap items-center gap-5">
            <Link href="/privacy-policy" className="hover:text-white">
              {isBn ? f.privacy : "Privacy policy"}
            </Link>
            <Link href="/terms" className="hover:text-white">
              {isBn ? f.terms : "Terms"}
            </Link>
            <Link href="/disclaimer" className="hover:text-white">
              {isBn ? f.disclaimer : "Disclaimer"}
            </Link>

            <div className="flex items-center gap-3.5 pl-1 text-white/65">
              <a
                href={SITE.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="hover:text-white"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a
                href={SITE.social.x}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X"
                className="hover:text-white"
              >
                <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4l16 16M20 4L4 20" />
                </svg>
              </a>
              <a
                href={SITE.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="hover:text-white"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <rect x="2" y="5" width="20" height="14" rx="4" />
                  <polygon points="10 9 15 12 10 15 10 9" fill="currentColor" stroke="none" />
                </svg>
              </a>
            </div>

            <a
              href="#top"
              className="inline-flex items-center gap-1 text-white/75 hover:text-white"
            >
              <span>{isBn ? f.backToTop : "Back to top"}</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
