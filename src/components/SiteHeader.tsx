"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import { AMBULANCE_SERVICES, SITE } from "@/data/site-data";
import { BN_NAV } from "@/data/translations-bn";
import { useLanguage } from "@/context/LanguageContext";
import { useCms } from "@/context/CmsContext";
import { BrandLogo } from "./BrandLogo";

export function SiteHeader() {
  const [openDropdown, setOpenDropdown] = useState<"services" | "locations" | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLDivElement>(null);
  const { lang, isBn, setLang } = useLanguage();
  const { settings, services } = useCms();
  const phoneHref = `tel:${settings.phone_raw}`;
  const phoneDisplay = settings.phone_display;
  const navServices = services.length > 0 ? services : AMBULANCE_SERVICES.map((s) => ({ slug: s.slug, title_en: s.navLabel, title_bn: BN_NAV.servicesList[s.slug] || s.navLabel }));

  useEffect(() => {
    function handleOutside(event: MouseEvent) {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 px-3 pt-3 md:px-6 md:pt-4"
    >
      <div className="mx-auto flex h-[62px] max-w-[1240px] items-center justify-between gap-2 rounded-full border border-[var(--line)] bg-white/88 px-3 shadow-[0_14px_40px_-18px_rgba(28,40,110,0.18)] backdrop-blur-md sm:h-[68px] sm:px-4 md:h-[72px] md:px-6">
        {/* Left: Logo */}
        <Link
          href="/"
          className="flex min-w-0 shrink items-center"
          onClick={() => {
            setOpenDropdown(null);
            setMobileOpen(false);
          }}
        >
          <BrandLogo
            variant="light"
            className="h-8 w-auto max-w-[148px] sm:h-11 sm:max-w-none md:h-[52px]"
          />
        </Link>

        {/* Center: Desktop Nav */}
        <nav
          aria-label="Main"
          className="hidden items-center gap-6 text-[0.95rem] font-medium text-[var(--ink)] lg:flex"
        >
          <Link
            href="/"
            className="transition-colors hover:text-[var(--blue-ink)]"
            onClick={() => setOpenDropdown(null)}
          >
            {isBn ? BN_NAV.home : "Home"}
          </Link>

          {/* Services Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown("services")}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              onClick={() =>
                setOpenDropdown(openDropdown === "services" ? null : "services")
              }
              aria-expanded={openDropdown === "services"}
              className={`inline-flex items-center gap-1 py-2 transition-colors ${
                openDropdown === "services"
                  ? "text-[var(--blue)]"
                  : "hover:text-[var(--blue-ink)]"
              }`}
            >
              <span>{isBn ? BN_NAV.services : "Services"}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  openDropdown === "services" ? "rotate-180" : ""
                }`}
              />
            </button>

            {openDropdown === "services" && (
              <div className="absolute left-0 top-full pt-2">
                <div className="w-[270px] rounded-[24px] border border-[var(--line)] bg-white p-2.5 shadow-[0_24px_56px_-18px_rgba(28,40,110,0.24)]">
                  {navServices.map((svc) => (
                    <Link
                      key={svc.slug}
                      href={`/${svc.slug}`}
                      onClick={() => setOpenDropdown(null)}
                      className="block rounded-2xl px-4 py-2.5 text-[0.95rem] font-medium text-[var(--ink)] transition-colors hover:bg-[var(--tint)] hover:text-[var(--blue-ink)]"
                    >
                      {isBn ? svc.title_bn : svc.title_en}
                    </Link>
                  ))}
                  <div className="my-1.5 border-t border-[var(--line)]" />
                  <Link
                    href="/services"
                    onClick={() => setOpenDropdown(null)}
                    className="block rounded-2xl px-4 py-2.5 text-[0.92rem] font-semibold text-[var(--blue-ink)] transition-colors hover:bg-[var(--tint)]"
                  >
                    {isBn ? BN_NAV.allServices : "All ambulance services →"}
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Locations Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown("locations")}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              onClick={() =>
                setOpenDropdown(openDropdown === "locations" ? null : "locations")
              }
              aria-expanded={openDropdown === "locations"}
              className={`inline-flex items-center gap-1 py-2 transition-colors ${
                openDropdown === "locations"
                  ? "text-[var(--blue)]"
                  : "hover:text-[var(--blue-ink)]"
              }`}
            >
              <span>{isBn ? BN_NAV.locations : "Locations"}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  openDropdown === "locations" ? "rotate-180" : ""
                }`}
              />
            </button>

            {openDropdown === "locations" && (
              <div className="absolute left-0 top-full pt-2">
                <div className="w-[260px] rounded-[24px] border border-[var(--line)] bg-white p-2.5 shadow-[0_24px_56px_-18px_rgba(28,40,110,0.24)]">
                  <Link
                    href="/ambulance-service-areas-dhaka"
                    onClick={() => setOpenDropdown(null)}
                    className="block rounded-2xl px-4 py-3 transition-colors hover:bg-[var(--tint)]"
                  >
                    <div className="text-[0.95rem] font-semibold text-[var(--ink)]">
                      {isBn ? BN_NAV.insideDhaka : "Inside Dhaka"}
                    </div>
                    <div className="text-xs text-[var(--body)]">
                      {isBn ? BN_NAV.insideDhakaSub : "Every area of Dhaka city"}
                    </div>
                  </Link>
                  <Link
                    href="/inter-district-ambulance-service"
                    onClick={() => setOpenDropdown(null)}
                    className="block rounded-2xl px-4 py-3 transition-colors hover:bg-[var(--tint)]"
                  >
                    <div className="text-[0.95rem] font-semibold text-[var(--ink)]">
                      {isBn ? BN_NAV.interDistrict : "Inter-District"}
                    </div>
                    <div className="text-xs text-[var(--body)]">
                      {isBn ? BN_NAV.interDistrictSub : "Dhaka to any district"}
                    </div>
                  </Link>
                </div>
              </div>
            )}
          </div>

          <Link
            href="/blog"
            className="transition-colors hover:text-[var(--blue-ink)]"
            onClick={() => setOpenDropdown(null)}
          >
            {isBn ? BN_NAV.blog : "Blog"}
          </Link>

          <Link
            href="/contact"
            className="transition-colors hover:text-[var(--blue-ink)]"
            onClick={() => setOpenDropdown(null)}
          >
            {isBn ? BN_NAV.contact : "Contact"}
          </Link>
        </nav>

        {/* Right: EN / বাংলা Toggle + 24/7 indicator + Red Call CTA */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5 md:gap-3.5">
          {/* Sleek EN / বাংলা Toggle Switch */}
          <div
            role="group"
            aria-label="Language toggle"
            className="inline-flex shrink-0 items-center rounded-full border border-[var(--line)] bg-[var(--gray-soft)] p-0.5 text-[11px] font-semibold sm:text-xs"
          >
            <button
              type="button"
              onClick={() => setLang("en")}
              aria-pressed={lang === "en"}
              className={`rounded-full px-2 py-1 transition-all sm:px-2.5 sm:py-1.5 ${
                lang === "en"
                  ? "bg-[var(--ink)] text-white shadow-sm"
                  : "text-[var(--body)] hover:text-[var(--ink)]"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang("bn")}
              aria-pressed={lang === "bn"}
              className={`rounded-full px-2 py-1 transition-all sm:px-2.5 sm:py-1.5 ${
                lang === "bn"
                  ? "bg-[var(--blue)] text-white shadow-sm"
                  : "text-[var(--body)] hover:text-[var(--ink)]"
              }`}
            >
              বাংলা
            </button>
          </div>

          <div className="hidden items-center gap-2 text-xs font-medium text-[var(--body)] xl:flex">
            <span className="pulse-dot inline-block h-2.5 w-2.5 rounded-full bg-[var(--gray-ink)]" />
            <span>{isBn ? settings.hours_short_bn : settings.hours_short_en}</span>
          </div>

          <a
            href={phoneHref}
            aria-label={`Call ${phoneDisplay}`}
            className="group inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--color-call)] text-white shadow-[0_12px_24px_-10px_rgba(200,16,46,0.6)] transition-all hover:bg-[var(--color-call-hover)] sm:h-auto sm:w-auto sm:gap-2 sm:px-4 sm:py-2.5 sm:text-sm md:px-5 md:py-3"
          >
            <Phone className="phone-ring-icon h-4 w-4 shrink-0" />
            <span className="font-phone hidden whitespace-nowrap tracking-tight sm:inline">
              {isBn ? `${BN_NAV.callPrefix} ` : "Call "}
              {phoneDisplay}
            </span>
          </a>

          {/* Mobile Hamburger */}
          <button
            type="button"
            aria-label="Site menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--line)] bg-white text-[var(--ink)] sm:h-10 sm:w-10 lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4 sm:h-5 sm:w-5" /> : <Menu className="h-4 w-4 sm:h-5 sm:w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="mx-auto mt-2 max-w-[1240px] rounded-[28px] border border-[var(--line)] bg-white p-5 shadow-[0_24px_60px_-20px_rgba(28,40,110,0.28)] lg:hidden">
          <div className="flex flex-col gap-1">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-2.5 text-base font-semibold text-[var(--ink)] hover:bg-[var(--tint)]"
            >
              {isBn ? BN_NAV.home : "Home"}
            </Link>
            <div className="mt-1 px-3 text-xs font-semibold uppercase tracking-wider text-[var(--gray)]">
              {isBn ? BN_NAV.services : "Services"}
            </div>
            <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
              {navServices.map((svc) => (
                <Link
                  key={svc.slug}
                  href={`/${svc.slug}`}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-2 text-sm font-medium text-[var(--ink)] hover:bg-[var(--tint)]"
                >
                  {isBn ? svc.title_bn : svc.title_en}
                </Link>
              ))}
              <Link
                href="/services"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2 text-sm font-semibold text-[var(--blue-ink)] hover:bg-[var(--tint)] sm:col-span-2"
              >
                {isBn ? BN_NAV.allServices : "All ambulance services →"}
              </Link>
            </div>
            <div className="mt-2 px-3 text-xs font-semibold uppercase tracking-wider text-[var(--gray)]">
              {isBn ? BN_NAV.locations : "Locations"}
            </div>
            <Link
              href="/ambulance-service-areas-dhaka"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-2 text-sm font-medium text-[var(--ink)] hover:bg-[var(--tint)]"
            >
              {isBn
                ? `${BN_NAV.insideDhaka} — ${BN_NAV.insideDhakaSub}`
                : "Inside Dhaka — Every area of Dhaka city"}
            </Link>
            <Link
              href="/inter-district-ambulance-service"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-2 text-sm font-medium text-[var(--ink)] hover:bg-[var(--tint)]"
            >
              {isBn
                ? `${BN_NAV.interDistrict} — ${BN_NAV.interDistrictSub}`
                : "Inter-District — Dhaka to any district"}
            </Link>
            <div className="my-2 border-t border-[var(--line)]" />
            <div className="flex flex-wrap gap-2">
              <Link
                href="/blog"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2 text-sm font-semibold text-[var(--ink)] hover:bg-[var(--tint)]"
              >
                {isBn ? BN_NAV.blog : "Blog"}
              </Link>
              <Link
                href="/about-us"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2 text-sm font-semibold text-[var(--ink)] hover:bg-[var(--tint)]"
              >
                {isBn ? BN_NAV.about : "About us"}
              </Link>
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2 text-sm font-semibold text-[var(--ink)] hover:bg-[var(--tint)]"
              >
                {isBn ? BN_NAV.contact : "Contact"}
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
