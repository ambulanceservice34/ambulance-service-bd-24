"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Activity,
  ArrowRight,
  Baby,
  BriefcaseMedical,
  Building2,
  Check,
  Clock,
  HeartPulse,
  MapPin,
  Phone,
  ReceiptText,
  Route,
  Send,
  Smile,
  Snowflake,
  Star,
  Truck,
  Wind,
} from "lucide-react";
import {
  AMBULANCE_SERVICES,
  DHAKA_AREAS,
  DISTRICT_ROUTES,
  EMERGENCY_CONDITIONS,
  HOMEPAGE_FAQS,
  HOSPITALS,
  HOW_IT_WORKS_STEPS,
  SITE,
  WHY_CALL_US,
} from "@/data/site-data";
import { BN_COMMON, BN_HOME } from "@/data/translations-bn";
import { useLanguage } from "@/context/LanguageContext";
import {
  BookNowCtaButton,
  CallCtaButton,
  CopyNumberButton,
} from "@/components/ActionButtons";
import { WaveDivider } from "@/components/WaveDivider";
import { DhakaSchematicMap } from "@/components/DhakaSchematicMap";
import { FaqAccordion } from "@/components/FaqAccordion";
import { MohakhaliMapCard } from "@/components/MohakhaliMapCard";
import { FinalCtaAndCallback } from "@/components/FinalCtaAndCallback";

function ConditionIcon({ icon }: { icon: string }) {
  switch (icon) {
    case "heart":
      return <HeartPulse className="h-5 w-5" />;
    case "activity":
      return <BriefcaseMedical className="h-5 w-5" />;
    case "truck":
      return <Truck className="h-5 w-5" />;
    case "baby":
      return <Baby className="h-5 w-5" />;
    case "smile":
      return <Smile className="h-5 w-5" />;
    default:
      return <Wind className="h-5 w-5" />;
  }
}

function TrustIcon({ icon }: { icon: string }) {
  switch (icon) {
    case "clock":
      return <Clock className="h-5 w-5" />;
    case "send":
      return <Send className="h-5 w-5" />;
    case "receipt":
      return <ReceiptText className="h-5 w-5" />;
    default:
      return <Route className="h-5 w-5" />;
  }
}

const HERO_QUICK_ICONS = [HeartPulse, Baby, Activity, Snowflake, Route];

const HERO_QUICK_LINKS_EN = [
  { label: "ICU", href: "/icu-ambulance-service-dhaka" },
  { label: "NICU", href: "/nicu-ambulance-service-dhaka" },
  { label: "AC", href: "/ac-ambulance-service" },
  { label: "Freezer Van", href: "/freezer-ambulance-service" },
  { label: "Inter-District", href: "/inter-district-ambulance-service" },
];

export function HomePageClient({
  reviewsSlot,
}: {
  reviewsSlot: ReactNode;
}) {
  const { isBn } = useLanguage();
  const bn = BN_HOME;

  const quickLinks = isBn ? bn.quickLinks : HERO_QUICK_LINKS_EN;
  const heroCards = isBn
    ? bn.heroCards
    : [
        {
          title: "Fare confirmed first",
          desc: "We tell you the fare before we dispatch.",
        },
        {
          title: "Local dispatch",
          desc: "Nearest ambulance — around 10 minutes in central Dhaka, depending on traffic.",
        },
        {
          title: "One hotline, 24/7",
          desc: "ICU · NICU · AC · Freezer Van",
        },
      ];

  const steps = isBn ? bn.steps : HOW_IT_WORKS_STEPS;
  const hospitals = isBn ? bn.hospitals : HOSPITALS;
  const faqs = isBn ? bn.faqs : HOMEPAGE_FAQS;

  return (
    <>
      {/* ============================================================
          SECTION 0 — HERO CARD
         ============================================================ */}
      <section className="px-3 pt-4 md:px-6 md:pt-5">
        <div className="hero-surface relative mx-auto max-w-[1390px] overflow-hidden rounded-[36px] text-white shadow-[var(--shadow-soft)] md:rounded-[42px]">
          <Image
            src="/images/hero-ambulance.webp"
            alt="ICU CCU Life Support Ambulance in Dhaka"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-28"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 75% 65% at 50% 35%, rgba(16, 22, 52, 0.72), rgba(11, 11, 15, 0.92) 72%)",
            }}
          />

          <div className="relative z-10 mx-auto flex max-w-[1060px] flex-col items-center px-5 pb-10 pt-14 text-center sm:px-8 md:pb-12 md:pt-20">
            {/* Location Pill */}
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/7 px-3 py-1.5 text-[11px] font-medium text-white/90 backdrop-blur-sm sm:px-4 sm:text-xs">
              <span className="h-2 w-2 shrink-0 rounded-full bg-[var(--blue)]" />
              <span className="whitespace-nowrap">
                {isBn ? bn.heroPill : `${SITE.name} · ${SITE.shortAddress}`}
              </span>
            </div>

            {/* Main H1 */}
            <h1 className="mt-6 max-w-4xl font-semibold tracking-[-0.028em] text-white">
              <span className="block text-[2rem] leading-[1.08] sm:text-[2.75rem] md:text-[3.35rem]">
                {isBn ? bn.heroLine1 : "24/7 Emergency Ambulance"}
              </span>
              <span className="mt-1 block text-[2.75rem] leading-[0.98] sm:text-[4rem] md:text-[5rem]">
                {isBn ? bn.heroLine2Prefix : "Service"}{" "}
                <em className="text-[0.72em] font-normal italic text-white/75">
                  {isBn ? bn.heroLine2In : "in"}
                </em>{" "}
                <span className="relative inline-block">
                  <em className="font-normal italic text-[var(--blue)]">
                    {isBn ? bn.heroLine2Highlight : "Dhaka"}
                  </em>
                  <svg
                    viewBox="0 0 260 18"
                    fill="none"
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-2 left-0 w-full"
                  >
                    <path
                      d="M4 13.5 C68 4.5, 178 3.5, 256 12"
                      stroke="#ffffff"
                      strokeWidth="4.2"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </span>
            </h1>

            {/* Lead copy */}
            <p className="mt-8 max-w-[660px] text-base leading-relaxed text-white/80 sm:text-lg">
              <strong className="font-semibold text-white">
                {isBn ? bn.heroLeadBold : "Fast ambulance. Fare confirmed first."}
              </strong>{" "}
              {isBn
                ? bn.heroLeadRest
                : "From our base in Maghbazar, Dhaka, we run ICU, NICU, AC and Freezer Van ambulances 24/7, across Dhaka and from Dhaka to every district. Share your pickup location and the patient's condition."}
            </p>

            {/* 3-Column Glassmorphic Feature Cards */}
            <div className="mt-10 grid w-full max-w-[880px] gap-4 text-left sm:grid-cols-3">
              {[BriefcaseMedical, Send, Phone].map((Icon, i) => (
                <div
                  key={heroCards[i].title}
                  className="rounded-[24px] border border-white/12 bg-white/5 p-5 backdrop-blur-sm"
                >
                  <div className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--blue)]/20 text-[var(--blue-soft)]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <h2 className="serif text-lg font-semibold leading-snug text-white">
                      {heroCards[i].title}
                    </h2>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-white/70">
                    {heroCards[i].desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Sub-label + Giant Serif Hotline + Copy Button */}
            <p className="mt-10 text-xs font-medium tracking-wide text-white/65">
              {isBn ? BN_COMMON.hoursFull : SITE.hours}
            </p>
            <div className="mt-2 flex flex-wrap items-center justify-center gap-4">
              <a
                href={SITE.phoneHref}
                className="serif text-[2.6rem] font-semibold leading-none tracking-tight text-white transition-colors hover:text-[var(--blue-soft)] sm:text-[3.8rem] md:text-[4.4rem]"
              >
                {SITE.phoneDisplay}
              </a>
              <CopyNumberButton />
            </div>

            {/* Dual Pill CTAs */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <CallCtaButton />
              <BookNowCtaButton />
            </div>

            {/* Italic Note + Google Reviews Link */}
            <p className="mt-7 text-sm italic text-white/65">
              {isBn
                ? bn.heroNote
                : "Tell us where you are. We'll take it from there."}
            </p>
            <a
              href={SITE.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-white/90 underline decoration-white/40 underline-offset-4 transition hover:text-white"
            >
              <Star className="h-3.5 w-3.5 text-[var(--blue-soft)]" />
              <span>
                {isBn ? bn.heroReviewsLink : "Read our Google reviews"}
              </span>
            </a>

            {/* Bottom Translucent Ambulance Types Bar */}
            <nav
              aria-label="Ambulance types"
              className="mt-10 flex w-full flex-wrap items-center justify-center gap-1.5 rounded-[24px] border border-white/10 bg-white/6 px-3 py-2.5 backdrop-blur-md sm:justify-around sm:gap-2 sm:rounded-full sm:px-4 sm:py-3"
            >
              {quickLinks.map((item, idx) => {
                const Icon = HERO_QUICK_ICONS[idx];
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-sm font-medium text-white/85 transition-colors hover:bg-white/10 hover:text-white"
                  >
                    <Icon className="h-4 w-4 text-white/70" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 1 — AMBULANCE TYPES (#ambulances)
         ============================================================ */}
      <section id="ambulances" className="bg-[var(--page)] py-20 md:py-28">
        <div className="mx-auto max-w-[1240px] px-5 md:px-8">
          <div className="grid items-end gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="eyebrow-warm">
                {isBn ? bn.sec1Eyebrow : "Our ambulances"}
              </span>
              <h2 className="mt-3 text-4xl font-semibold leading-[1.02] text-[var(--ink)] sm:text-5xl md:text-[3.6rem]">
                {isBn ? bn.sec1Title1 : "Which ambulance"}
                <br />
                <em className="font-normal italic text-[var(--blue)]">
                  {isBn ? bn.sec1Title2 : "do you need?"}
                </em>
              </h2>
            </div>
            <p className="text-base leading-relaxed text-[var(--body)] lg:col-span-5 lg:pb-2">
              {isBn
                ? bn.sec1Blurb
                : "Not sure? Describe the patient on the phone. The dispatcher picks the vehicle — oxygen, stretcher or wheelchair — and tells you the fare."}
            </p>
          </div>

          <div className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
            {AMBULANCE_SERVICES.map((svc, idx) => {
              const bnSvc = bn.services[svc.slug];
              const title = isBn && bnSvc ? bnSvc.title : svc.title;
              const desc = isBn && bnSvc ? bnSvc.desc : svc.description;
              const bullets = isBn && bnSvc ? bnSvc.bullets : svc.bullets;

              return (
                <article
                  key={svc.slug}
                  className={`flex flex-col ${idx % 3 === 1 ? "lg:mt-10" : ""}`}
                >
                  <Link
                    href={`/${svc.slug}`}
                    className={`group relative block aspect-[4/3] w-full overflow-hidden shadow-[var(--shadow-soft)] transition-transform duration-300 hover:-translate-y-1 ${svc.blobClass}`}
                  >
                    <Image
                      src={svc.image}
                      alt={svc.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 390px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </Link>

                  <h3 className="serif mt-6 text-2xl font-semibold text-[var(--ink)]">
                    {title}
                  </h3>
                  <p className="mt-2.5 text-[0.98rem] leading-relaxed text-[var(--body)]">
                    {desc}
                  </p>

                  <ul className="mt-5 space-y-2.5 text-sm text-[var(--ink)]">
                    {bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--blue-soft)] text-[var(--blue-ink)]">
                          <Check className="h-3 w-3" />
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7 flex flex-col items-start gap-3">
                    <Link
                      href={`/${svc.slug}`}
                      className="group inline-flex items-center gap-3 rounded-full bg-[var(--ink)] py-2 pl-5 pr-2 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-black"
                    >
                      <span>
                        {isBn ? `${bn.viewPrefix} ${title}` : `View ${svc.title}`}
                      </span>
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15 transition-transform group-hover:translate-x-0.5">
                        <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </Link>

                    <a
                      href={SITE.phoneHref}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--body)] underline decoration-[var(--line)] underline-offset-4 transition hover:text-[var(--color-call)]"
                    >
                      <Phone className="h-3.5 w-3.5" />
                      <span>
                        {isBn ? bn.callAboutVehicle : "Call about this ambulance"}
                      </span>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Bottom Callout Pill Card */}
          <div className="pebble mt-16 flex flex-col items-start justify-between gap-6 p-7 sm:flex-row sm:items-center sm:p-9">
            <div>
              <h3 className="serif text-2xl font-semibold text-[var(--ink)]">
                {isBn ? bn.notSureTitle : "Not sure which one?"}
              </h3>
              <p className="mt-1.5 max-w-2xl text-sm text-[var(--body)] sm:text-base">
                {isBn
                  ? bn.notSureDesc
                  : "That's what we're here for. Tell the dispatcher the patient's condition and we'll match the right vehicle."}
              </p>
            </div>
            <a
              href={SITE.phoneHref}
              className="group inline-flex shrink-0 items-center gap-3 rounded-full bg-[var(--color-call)] px-6 py-3.5 text-base font-bold text-white shadow-[0_14px_30px_-10px_rgba(200,16,46,0.55)] transition hover:bg-[var(--color-call-hover)]"
            >
              <Phone className="phone-ring-icon h-4 w-4" />
              <span className="font-phone">{SITE.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 2 — WHEN TO CALL AN AMBULANCE
         ============================================================ */}
      <section className="bg-[var(--page)] pb-20 pt-8 md:pb-28">
        <div className="mx-auto grid max-w-[1240px] items-center gap-12 px-5 lg:grid-cols-12 md:px-8">
          <div className="lg:col-span-5">
            <span className="eyebrow-warm">
              {isBn ? bn.sec2Eyebrow : "Any hour"}
            </span>
            <h2 className="mt-3 text-4xl font-semibold leading-[1.03] text-[var(--ink)] sm:text-5xl md:text-[3.5rem]">
              {isBn ? bn.sec2Title1 : "When to call"}
              <br />
              <em className="font-normal italic text-[var(--blue)]">
                {isBn ? bn.sec2Title2 : "an ambulance"}
              </em>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[var(--body)]">
              {isBn
                ? bn.sec2Body
                : "Emergencies don't keep office hours. Early morning, late night or in Dhaka's worst traffic, call us for:"}
            </p>

            <a
              href={SITE.phoneHref}
              className="pebble pebble-lift mt-7 flex items-center gap-4 p-5"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--color-call)] text-white shadow-[0_12px_24px_-8px_rgba(200,16,46,0.55)]">
                <Phone className="h-5 w-5" />
              </span>
              <div>
                <div className="serif text-base font-semibold text-[var(--ink)]">
                  {isBn ? bn.sec2CalloutTitle : "Not sure what to say?"}
                </div>
                <p className="mt-0.5 text-sm text-[var(--body)]">
                  {isBn
                    ? bn.sec2CalloutDesc
                    : "Tell us where you are and how the patient is. We'll ask the rest."}
                </p>
              </div>
            </a>

            <p className="mt-5 text-xs italic text-[var(--body)]">
              {isBn
                ? bn.sec2Footnote
                : "For police or fire, call 999, Bangladesh's national emergency number."}
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {EMERGENCY_CONDITIONS.map((item, idx) => (
              <div
                key={item.title}
                className={`pebble pebble-lift flex items-center gap-4 px-5 py-5 ${
                  idx % 2 === 1 ? "sm:translate-y-4" : ""
                }`}
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--blue-soft)] text-[var(--blue-ink)]">
                  <ConditionIcon icon={item.icon} />
                </span>
                <span className="serif text-base font-semibold leading-snug text-[var(--ink)] sm:text-[1.06rem]">
                  {isBn ? bn.conditions[idx] : item.title}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <WaveDivider from="page" to="tint" />

      {/* ============================================================
          SECTION 3 — HOW A CALL GOES (#how)
         ============================================================ */}
      <section id="how" className="bg-[var(--tint)] py-20 md:py-28">
        <div className="mx-auto grid max-w-[1240px] items-center gap-12 px-5 lg:grid-cols-12 md:px-8">
          <div className="flex flex-col items-center lg:col-span-5">
            <div className="relative aspect-[3/4] w-full max-w-[440px] overflow-hidden rounded-[34px] shadow-[var(--shadow-soft)]">
              <Image
                src="/images/dispatch-night.jpg"
                alt="Ambulances lined up at night ready for dispatch in Dhaka"
                fill
                sizes="(max-width: 1024px) 100vw, 440px"
                className="object-cover"
              />
            </div>

            <div className="mt-7">
              <CallCtaButton />
            </div>
          </div>

          <div className="lg:col-span-7 lg:pl-6">
            <span className="eyebrow-warm">
              {isBn ? bn.sec3Eyebrow : "Here's how a call goes"}
            </span>
            <h2 className="mt-3 text-4xl font-semibold leading-[1.03] text-[var(--ink)] sm:text-5xl md:text-[3.5rem]">
              {isBn ? bn.sec3Title1 : "What happens"}
              <br />
              <em className="font-normal italic text-[var(--blue)]">
                {isBn ? bn.sec3Title2 : "when you call"}
              </em>
            </h2>

            <ol className="relative mt-10 space-y-8">
              <div
                aria-hidden="true"
                className="absolute bottom-6 left-6 top-6 w-px border-l-2 border-dashed border-[var(--blue)]/35"
              />

              {steps.map((step) => (
                <li key={step.num} className="relative flex items-start gap-5">
                  <span className="serif relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-base font-semibold text-[var(--blue-ink)] shadow-[0_10px_24px_-10px_rgba(28,40,110,0.28)] ring-4 ring-[var(--tint)]">
                    {step.num}
                  </span>
                  <div className="pt-0.5">
                    <div className="text-xs italic text-[var(--body)]">
                      {step.eyebrow}
                    </div>
                    <h3 className="serif mt-0.5 text-xl font-semibold text-[var(--ink)] sm:text-2xl">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 max-w-lg text-[0.98rem] leading-relaxed text-[var(--body)]">
                      {step.desc}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* ============================================================
            SECTION 4 — PRICING TRANSPARENCY BANNER
           ============================================================ */}
        <div className="mx-auto mt-24 max-w-[1240px] px-5 md:px-8">
          <div className="fare-surface overflow-hidden rounded-[36px] p-7 text-white shadow-[var(--shadow-soft)] sm:p-10 md:p-14">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <span className="eyebrow-warm eyebrow-warm-light">
                  {isBn ? bn.sec4Eyebrow : "No surprises"}
                </span>
                <h2 className="mt-3 text-4xl font-semibold leading-[1.03] text-white sm:text-5xl md:text-[3.4rem]">
                  {isBn ? bn.sec4Title1 : "The fare is told"}
                  <br />
                  <em className="font-normal italic text-[var(--blue-soft)]">
                    {isBn ? bn.sec4Title2 : "before we move"}
                  </em>
                </h2>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-white/80">
                  {isBn
                    ? bn.sec4Body
                    : "Many families in Dhaka have been quoted one price and charged another. We don't work that way. Before we dispatch, the dispatcher tells you the fare, including waiting time and any extra stops. What we agree is what you pay."}
                </p>

                <ul className="mt-7 space-y-3.5 text-sm font-medium text-white/95 sm:text-base">
                  {(isBn
                    ? bn.sec4Bullets
                    : [
                        "Fare told on the call, before dispatch",
                        "Waiting time and extra stops included in the quote",
                        "No change after the trip",
                      ]
                  ).map((item) => (
                    <li key={item} className="flex items-center gap-3.5">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-[var(--ink)]">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-9 flex flex-col items-start gap-3.5">
                  <CallCtaButton />
                  <BookNowCtaButton variant="outline" />
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="blob-e relative aspect-[4/4.6] w-full overflow-hidden shadow-[0_24px_56px_-18px_rgba(0,0,0,0.55)]">
                  <Image
                    src="/images/fare-hotline-van-01793.jpg"
                    alt="Ambulance Service BD 24 hotline van showing 01793-249305"
                    fill
                    sizes="(max-width: 1024px) 100vw, 440px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <WaveDivider from="tint" to="page" flip />

      {/* ============================================================
          SECTION 5 — SERVICE AREAS & SCHEMATIC MAP (#areas)
         ============================================================ */}
      <section id="areas" className="bg-[var(--page)] py-20 md:py-28">
        <div className="mx-auto max-w-[1240px] px-5 md:px-8">
          <div className="max-w-3xl">
            <span className="eyebrow-warm">
              {isBn ? bn.sec5Eyebrow : "Where we go"}
            </span>
            <h2 className="mt-3 text-4xl font-semibold leading-[1.03] text-[var(--ink)] sm:text-5xl md:text-[3.5rem]">
              {isBn ? bn.sec5Title1 : "Ambulance service"}{" "}
              <em className="font-normal italic text-[var(--blue)]">
                {isBn ? bn.sec5Title2 : "across Dhaka"}
              </em>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--body)] sm:text-lg">
              {isBn
                ? bn.sec5Body
                : "Our base is in Maghbazar. Around 10 minutes in central Dhaka, depending on traffic. We cover every area of the city and run trips from Dhaka to any district."}
            </p>
          </div>

          <div className="mt-12 grid items-start gap-12 lg:grid-cols-12">
            <div className="space-y-10 lg:col-span-7">
              <div>
                <h3 className="serif text-2xl font-semibold text-[var(--ink)]">
                  {isBn ? bn.dhakaAreasHeading : "Dhaka areas"}
                </h3>
                <div className="mt-5 flex flex-wrap gap-2.5">
                  {DHAKA_AREAS.map((area, idx) => {
                    const bnArea = bn.dhakaAreas[idx];
                    const name = isBn && bnArea ? bnArea.name : area.name;
                    const detail = isBn && bnArea ? bnArea.detail : area.detail;

                    const pillClasses = `inline-flex items-center gap-2 rounded-full border border-[var(--line)] px-4 py-2.5 text-sm transition ${
                      area.tinted
                        ? "bg-[var(--blue-soft)]/70 hover:bg-[var(--blue-soft)]"
                        : "bg-white hover:bg-[var(--tint)]"
                    }`;

                    const inner = (
                      <>
                        <MapPin className="h-3.5 w-3.5 shrink-0 text-[var(--blue-ink)]" />
                        <span className="font-semibold text-[var(--ink)]">
                          {name}
                        </span>
                        {detail && (
                          <span className="text-xs text-[var(--body)]">
                            · {detail}
                          </span>
                        )}
                      </>
                    );

                    return area.slug ? (
                      <Link
                        key={area.name}
                        href={`/${area.slug}`}
                        className={pillClasses}
                      >
                        {inner}
                      </Link>
                    ) : (
                      <span key={area.name} className={pillClasses}>
                        {inner}
                      </span>
                    );
                  })}
                </div>
              </div>

              <div>
                <h3 className="serif text-2xl font-semibold text-[var(--ink)]">
                  {isBn ? bn.districtsHeading : "From Dhaka to districts"}
                </h3>
                <div className="mt-5 flex flex-wrap gap-2.5">
                  {DISTRICT_ROUTES.map((route, idx) => (
                    <Link
                      key={route.slug}
                      href={`/${route.slug}`}
                      className="inline-flex items-center rounded-full border border-[var(--line)] bg-white px-4 py-2.5 text-sm font-medium text-[var(--ink)] transition hover:border-[var(--blue)]/35 hover:bg-[var(--tint)] hover:text-[var(--blue-ink)]"
                    >
                      {isBn ? bn.districtLabels[idx] || route.label : route.label}
                    </Link>
                  ))}
                  <a
                    href={SITE.phoneHref}
                    className="inline-flex items-center rounded-full border border-[var(--blue)]/25 bg-[var(--blue-soft)] px-4 py-2.5 text-sm font-semibold text-[var(--blue-ink)] transition hover:bg-[var(--blue)] hover:text-white"
                  >
                    {isBn ? bn.otherDistrictPill : "Any other district: call us"}
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <DhakaSchematicMap />
            </div>
          </div>
        </div>
      </section>

      <WaveDivider from="page" to="tint" />

      {/* ============================================================
          SECTION 6 — HOSPITALS WE TAKE PATIENTS TO
         ============================================================ */}
      <section className="bg-[var(--tint)] py-20 md:py-28">
        <div className="mx-auto grid max-w-[1240px] items-center gap-12 px-5 lg:grid-cols-12 md:px-8">
          <div className="lg:col-span-5">
            <span className="eyebrow-warm">
              {isBn ? bn.sec6Eyebrow : "Where we take you"}
            </span>
            <h2 className="mt-3 text-4xl font-semibold leading-[1.03] text-[var(--ink)] sm:text-5xl md:text-[3.5rem]">
              {isBn ? bn.sec6Title1 : "Hospitals we"}{" "}
              <em className="font-normal italic text-[var(--blue)]">
                {isBn ? bn.sec6Title2 : "take patients to"}
              </em>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--body)]">
              {isBn
                ? bn.sec6Body
                : "Name any hospital in Dhaka and we take the patient there. A few common ones:"}
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="grid gap-4 sm:grid-cols-2">
              {hospitals.map((hospital, idx) => (
                <div
                  key={hospital.name}
                  className={`pebble pebble-lift flex items-start gap-4 p-5 ${
                    idx % 2 === 1 ? "sm:translate-y-4" : ""
                  }`}
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--blue-soft)] text-[var(--blue-ink)]">
                    <Building2 className="h-4 w-4" />
                  </span>
                  <div>
                    <h3 className="serif text-base font-semibold leading-snug text-[var(--ink)] sm:text-lg">
                      {hospital.name}
                    </h3>
                    <p className="mt-0.5 text-xs text-[var(--body)]">
                      {hospital.area}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-8 text-xs italic text-[var(--body)]">
              {isBn
                ? bn.sec6Disclaimer
                : "Listed as destinations only. We have no ties to these hospitals."}
            </p>
          </div>
        </div>
      </section>

      <WaveDivider from="tint" to="page" flip />

      {/* ============================================================
          SECTION 7 — WHY FAMILIES CALL US FIRST
         ============================================================ */}
      <section className="bg-[var(--page)] py-20 md:py-24">
        <div className="mx-auto max-w-[1240px] px-5 md:px-8">
          <span className="eyebrow-warm">
            {isBn ? bn.sec7Eyebrow : "Why families call us"}
          </span>
          <h2 className="mt-3 max-w-2xl text-4xl font-semibold leading-[1.03] text-[var(--ink)] sm:text-5xl md:text-[3.5rem]">
            {isBn ? bn.sec7Title1 : "Families across Dhaka"}{" "}
            <em className="font-normal italic text-[var(--blue)]">
              {isBn ? bn.sec7Title2 : "call us first"}
            </em>
          </h2>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CALL_US.map((card, idx) => (
              <div
                key={card.title}
                className={`pebble pebble-lift flex flex-col p-7 ${
                  idx % 2 === 1 ? "lg:translate-y-7" : ""
                }`}
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--blue-soft)] text-[var(--blue-ink)]">
                  <TrustIcon icon={card.icon} />
                </span>
                <h3 className="serif mt-6 text-xl font-semibold leading-snug text-[var(--ink)]">
                  {isBn ? bn.whyCards[idx].title : card.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--body)]">
                  {isBn ? bn.whyCards[idx].desc : card.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 8 — WHAT FAMILIES TOLD GOOGLE
         ============================================================ */}
      {reviewsSlot}

      {/* ============================================================
          SECTION 9 — BANGLA FREEZER VAN SPOTLIGHT
         ============================================================ */}
      <section className="bg-[var(--page)] py-16 md:py-24">
        <div className="mx-auto max-w-[1240px] px-5 md:px-8">
          <div className="relative grid items-center lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="blob-a relative aspect-[4/3.6] w-full overflow-hidden shadow-[var(--shadow-soft)]">
                <Image
                  src="/images/freezer-van-01793.jpg"
                  alt="লাশবাহী ফ্রিজিং গাড়ি — Ambulance Service BD 24"
                  fill
                  sizes="(max-width: 1024px) 100vw, 580px"
                  className="object-cover"
                />
              </div>
            </div>

            <div
              lang="bn"
              className="pebble relative z-10 -mt-10 p-7 sm:p-10 lg:-ml-16 lg:mt-0 lg:col-span-6 lg:p-12"
            >
              <h2 className="font-bn text-3xl font-bold leading-snug text-[var(--ink)] sm:text-4xl">
                লাশবাহী ফ্রিজিং গাড়ি — সম্মানের সাথে প্রিয়জনকে বাড়ি পৌঁছে দিই
              </h2>

              <p className="mt-5 text-base leading-relaxed text-[var(--ink)]/90 sm:text-lg">
                আপনার শোকে আমরা সমব্যথী। ঢাকা থেকে দেশের যেকোনো জেলায়
                প্রিয়জনের মরদেহ সম্মানের সাথে পৌঁছে দিতে আমরা ফ্রিজিং গাড়ি
                পাঠাই। রওনা দেওয়ার আগেই ভাড়া জানিয়ে দিই, অপেক্ষার সময়সহ।
              </p>

              <p className="mt-4 text-sm leading-relaxed text-[var(--body)]">
                We&apos;re sorry for your loss. We take your loved one home with
                respect, from Dhaka to any district. The fare, including waiting
                time, is told before we leave.
              </p>

              <div className="mt-7 flex flex-col items-start gap-4">
                <a
                  href={SITE.phoneHref}
                  className="group inline-flex items-center gap-3 rounded-full bg-[var(--color-call)] py-2.5 pl-2.5 pr-6 text-sm font-bold text-white shadow-[0_16px_32px_-12px_rgba(200,16,46,0.58)] transition hover:bg-[var(--color-call-hover)] sm:text-base"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[var(--color-call)]">
                    <Phone className="phone-ring-icon h-4 w-4" />
                  </span>
                  <span>কল করুন, আমরা পাশে আছি: {SITE.phoneDisplay}</span>
                </a>

                <Link
                  href="/bn/freezer-ambulance-service"
                  className="text-sm font-medium text-[var(--blue-ink)] underline decoration-[var(--blue)]/45 underline-offset-4 hover:text-[var(--blue)]"
                >
                  লাশবাহী ফ্রিজিং গাড়ি সম্পর্কে বিস্তারিত
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <WaveDivider from="page" to="tint" />

      {/* ============================================================
          SECTION 10 — FAQ ACCORDION (#faq)
         ============================================================ */}
      <section id="faq" className="bg-[var(--tint)] py-20 md:py-28">
        <div className="mx-auto grid max-w-[1240px] items-start gap-12 px-5 lg:grid-cols-12 md:px-8">
          <div className="lg:sticky lg:top-28 lg:col-span-4">
            <span className="eyebrow-warm">
              {isBn ? bn.sec10Eyebrow : "Common questions"}
            </span>
            <h2 className="mt-3 text-4xl font-semibold leading-[1.03] text-[var(--ink)] sm:text-5xl">
              {isBn ? bn.sec10Title1 : "Questions"}{" "}
              <em className="font-normal italic text-[var(--blue)]">
                {isBn ? bn.sec10Title2 : "families ask"}
              </em>
            </h2>
            <p className="mt-4 text-base text-[var(--body)]">
              {isBn
                ? bn.sec10Body
                : "Clear answers before you book. For an urgent emergency, just call and we will guide you on the line."}
            </p>

            <a
              href={SITE.phoneHref}
              className="pebble pebble-lift mt-8 flex items-center gap-4 p-5"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--color-call)] text-white shadow-[0_12px_24px_-8px_rgba(200,16,46,0.55)]">
                <Phone className="h-5 w-5" />
              </span>
              <div>
                <div className="serif text-base font-semibold text-[var(--ink)]">
                  {isBn ? bn.stillWondering : "Still wondering?"}
                </div>
                <div className="text-xs text-[var(--body)]">
                  {isBn ? bn.stillWonderingSub : "Ask us anything, day or night."}
                </div>
                <div className="font-phone mt-1 text-base font-bold text-[var(--ink)]">
                  {SITE.phoneDisplay}
                </div>
              </div>
            </a>
          </div>

          <div className="lg:col-span-8">
            <FaqAccordion items={faqs} defaultOpenIndex={0} />
          </div>
        </div>
      </section>

      <WaveDivider from="tint" to="page" flip />

      {/* ============================================================
          SECTION 11 — FIND US IN MAGHBAZAR (#contact)
         ============================================================ */}
      <MohakhaliMapCard />

      {/* ============================================================
          SECTION 12 — FINAL CTA BANNER & CALLBACK FORM
         ============================================================ */}
      <FinalCtaAndCallback source="homepage" />
    </>
  );
}
