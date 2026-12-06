"use client";

import Image from "next/image";
import { Clock, MapPin, Phone } from "lucide-react";
import { SITE } from "@/data/site-data";
import { BN_COMMON, BN_HOME } from "@/data/translations-bn";
import { useLanguage } from "@/context/LanguageContext";
import { CallCtaButton, ShareNumberButton } from "./ActionButtons";
import { CallbackForm } from "./CallbackForm";

export function FinalCtaAndCallback({ source = "homepage" }: { source?: string }) {
  const { isBn } = useLanguage();

  return (
    <section className="bg-[var(--page)] pb-12 pt-8 md:pb-20">
      <div className="mx-auto max-w-[1240px] space-y-16 px-5 md:px-8">
        {/* Top Soft-Blue CTA Banner */}
        <div className="overflow-hidden rounded-[36px] bg-[var(--blue-soft)] p-7 sm:p-10 md:p-14">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="text-4xl font-semibold leading-[1.03] text-[var(--ink)] sm:text-5xl md:text-[3.5rem]">
                {isBn ? BN_HOME.sec12Title1 : "Need an ambulance"}{" "}
                <em className="font-normal italic text-[var(--blue)]">
                  {isBn ? BN_HOME.sec12Title2 : "now?"}
                </em>
              </h2>
              <p className="mt-4 max-w-lg text-base text-[var(--body)] sm:text-lg">
                {isBn
                  ? BN_HOME.sec12Body
                  : "Call and tell us where you are. We send the nearest available ambulance."}
              </p>

              <div className="mt-8 flex flex-col items-start gap-4">
                <CallCtaButton />
                <ShareNumberButton />
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative mx-auto aspect-square max-w-[360px] overflow-hidden rounded-full shadow-[var(--shadow-soft)]">
                <Image
                  src="/images/cta-emergency-light.jpg"
                  alt="Blue emergency ambulance light bar at night"
                  fill
                  sizes="(max-width: 1024px) 100vw, 360px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Half: Dispatcher + Callback Request Form */}
        <div className="grid items-start gap-10 lg:grid-cols-12">
          {/* Left: Dispatcher photo + 3 info rows */}
          <div className="lg:col-span-5">
            <div className="blob-e relative aspect-[4/3] w-full overflow-hidden shadow-[var(--shadow-soft)]">
              <Image
                src="/images/bangladeshi-nurse.jpg"
                alt="Bangladeshi hospital nurse — Ambulance Service BD 24"
                fill
                sizes="(max-width: 1024px) 100vw, 480px"
                className="object-cover object-top"
              />
            </div>

            <div className="mt-7 space-y-5">
              <div className="flex items-center gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--gray-soft)] text-[var(--ink)]">
                  <Phone className="h-4 w-4" />
                </span>
                <div>
                  <div className="text-xs italic text-[var(--body)]">
                    {isBn ? BN_HOME.infoLabels.hotline : "Emergency hotline"}
                  </div>
                  <a
                    href={SITE.phoneHref}
                    className="serif text-xl font-semibold text-[var(--ink)] hover:text-[var(--color-call)]"
                  >
                    {SITE.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--blue-soft)] text-[var(--blue-ink)]">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <div className="text-xs italic text-[var(--body)]">
                    {isBn ? BN_HOME.infoLabels.base : "Our base"}
                  </div>
                  <div className="text-sm font-medium text-[var(--ink)] sm:text-base">
                    {isBn ? BN_COMMON.address : SITE.address}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--blue-soft)] text-[var(--blue-ink)]">
                  <Clock className="h-4 w-4" />
                </span>
                <div>
                  <div className="text-xs italic text-[var(--body)]">
                    {isBn ? BN_HOME.infoLabels.hours : "Hours"}
                  </div>
                  <div className="text-sm font-medium text-[var(--ink)] sm:text-base">
                    {isBn ? BN_COMMON.hoursFull : SITE.hours}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Callback Form */}
          <div className="lg:col-span-7">
            <CallbackForm source={source} />
          </div>
        </div>
      </div>
    </section>
  );
}
