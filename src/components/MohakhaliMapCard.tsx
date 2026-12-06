"use client";

import { useState } from "react";
import {
  Building2,
  Clock,
  ExternalLink,
  Map,
  MapPin,
  Navigation,
  Phone,
  RotateCcw,
  Star,
} from "lucide-react";
import { SITE } from "@/data/site-data";
import { BN_COMMON, BN_HOME } from "@/data/translations-bn";
import { useLanguage } from "@/context/LanguageContext";
import { CallCtaButton } from "./ActionButtons";
import { Bangladesh3DMap } from "./Bangladesh3DMap";

export function MohakhaliMapCard() {
  const [showLiveMap, setShowLiveMap] = useState(false);
  const { isBn } = useLanguage();
  const nap = BN_HOME.napLabels;

  return (
    <section id="contact" className="bg-[var(--page)] py-20 md:py-28">
      <div className="mx-auto max-w-[1240px] px-5 md:px-8">
        {/* Header Row */}
        <div className="grid items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="eyebrow-warm">
              {isBn ? BN_HOME.sec11Eyebrow : "Our home base"}
            </span>
            <h2 className="mt-3 text-4xl font-semibold leading-[1.03] text-[var(--ink)] sm:text-5xl md:text-[3.5rem]">
              {isBn ? BN_HOME.sec11Title1 : "Find us in"}{" "}
              <em className="font-normal italic text-[var(--blue)]">
                {isBn ? BN_HOME.sec11Title2 : "Maghbazar"}
              </em>
            </h2>
          </div>
          <p className="text-base text-[var(--body)] lg:col-span-5 lg:pb-2">
            {isBn
              ? BN_HOME.sec11Note
              : "You never need to come to the base. Call, and the ambulance comes to you."}
          </p>
        </div>

        {/* Overlapping 2-col layout */}
        <div className="relative mt-12 grid items-center gap-8 lg:grid-cols-12 lg:gap-0">
          {/* Left Elevated Info Card */}
          <div className="pebble relative z-10 p-7 sm:p-9 lg:col-span-5 lg:-mr-10">
            <div className="divide-y divide-[var(--line)]">
              <div className="flex items-start gap-4 pb-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--blue-soft)] text-[var(--blue-ink)]">
                  <Building2 className="h-4 w-4" />
                </span>
                <div>
                  <div className="text-xs italic text-[var(--body)]">
                    {isBn ? nap.business : "Business"}
                  </div>
                  <div className="serif mt-0.5 text-base font-semibold text-[var(--ink)] sm:text-lg">
                    {isBn ? "অ্যাম্বুলেন্স সার্ভিস বিডি ২৪" : SITE.name}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4 py-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--blue-soft)] text-[var(--blue-ink)]">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <div className="text-xs italic text-[var(--body)]">
                    {isBn ? nap.address : "Address"}
                  </div>
                  <div className="mt-0.5 text-sm font-medium text-[var(--ink)] sm:text-base">
                    {isBn ? BN_COMMON.address : SITE.address}
                  </div>
                  <div className="mt-0.5 text-xs text-[var(--body)]">
                    Plus Code: {isBn ? BN_COMMON.plusCode : SITE.plusCode}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4 py-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--gray-soft)] text-[var(--ink)]">
                  <Phone className="h-4 w-4" />
                </span>
                <div>
                  <div className="text-xs italic text-[var(--body)]">
                    {isBn ? nap.hotline : "24/7 Hotline"}
                  </div>
                  <a
                    href={SITE.phoneHref}
                    className="serif mt-0.5 block text-2xl font-semibold text-[var(--color-call)] hover:underline"
                  >
                    {SITE.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 py-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--blue-soft)] text-[var(--blue-ink)]">
                  <Clock className="h-4 w-4" />
                </span>
                <div>
                  <div className="text-xs italic text-[var(--body)]">
                    {isBn ? nap.hours : "Hours"}
                  </div>
                  <div className="mt-0.5 text-sm font-medium text-[var(--ink)] sm:text-base">
                    {isBn ? BN_COMMON.hoursFull : SITE.hours}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 space-y-4">
              <CallCtaButton className="w-full justify-between" />

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={SITE.googleDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-white px-4 py-2 text-sm font-medium text-[var(--ink)] transition hover:bg-[var(--tint)]"
                >
                  <Navigation className="h-3.5 w-3.5" />
                  <span>{isBn ? nap.directions : "Get directions"}</span>
                </a>
                <a
                  href={SITE.googleReviewsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--blue-ink)] underline decoration-[var(--blue)]/40 underline-offset-4 hover:text-[var(--blue)]"
                >
                  <Star className="h-3.5 w-3.5" />
                  <span>{isBn ? nap.seeGoogle : "See us on Google"}</span>
                </a>
              </div>

              <p className="text-xs italic text-[var(--body)]">
                {isBn
                  ? nap.gbpNote
                  : "Name, address and phone are the same as our Google Business Profile."}
              </p>
            </div>
          </div>

          {/* Right Map Card — 3D Bangladesh Coverage Map + Live Google Map Toggle */}
          <div className="lg:col-span-7">
            <div className="blob-a relative flex w-full flex-col items-center justify-between overflow-hidden border border-[var(--line)] bg-gradient-to-br from-white via-[#fafbff] to-[#f2f5ff] shadow-[var(--shadow-soft)] lg:min-h-[520px] lg:pl-12">
              {showLiveMap ? (
                <div className="relative h-[520px] w-full">
                  <iframe
                    title="Ambulance Service BD 24 — Maghbazar, Dhaka"
                    src="https://maps.google.com/maps?q=23.7494,90.4031&t=k&z=15&ie=UTF8&iwloc=&output=embed"
                    className="h-full w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                  <button
                    type="button"
                    onClick={() => setShowLiveMap(false)}
                    className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-white/95 px-4 py-2 text-xs font-semibold text-[var(--ink)] shadow-md backdrop-blur-sm transition hover:bg-[var(--tint)]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>{isBn ? nap.show3dMap : "3D Coverage Map"}</span>
                  </button>
                </div>
              ) : (
                <>
                  <div className="flex w-full flex-1 items-center justify-center px-4 pb-2 pt-6 sm:px-6">
                    <Bangladesh3DMap />
                  </div>

                  {/* Clean Bottom Action Strip */}
                  <div className="relative z-10 flex w-full flex-wrap items-center justify-center gap-4 border-t border-[var(--line)] bg-white/80 px-6 py-4 backdrop-blur-sm">
                    <button
                      type="button"
                      onClick={() => setShowLiveMap(true)}
                      className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-white px-5 py-2 text-sm font-semibold text-[var(--ink)] shadow-sm transition hover:-translate-y-0.5 hover:bg-[var(--tint)] hover:shadow-md"
                    >
                      <Map className="h-4 w-4 text-[var(--blue-ink)]" />
                      <span>{isBn ? nap.showGoogleMap : "Show Google map"}</span>
                    </button>

                    <a
                      href={SITE.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--blue-ink)] underline decoration-[var(--blue)]/40 underline-offset-4 hover:text-[var(--blue)]"
                    >
                      <span>{isBn ? nap.openGoogleMaps : "Open in Google Maps"}</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </>
              )}
            </div>

            <p className="mt-3 pl-2 text-xs italic text-[var(--body)] lg:pl-14">
              {isBn
                ? nap.mapCaption
                : "Coverage across Dhaka and all 64 districts. Ambulances come to your location — no need to visit the base."}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
