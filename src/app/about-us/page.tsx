import type { Metadata } from "next";
import { AMBULANCE_SERVICES, HOMEPAGE_FAQS, SITE, WHY_CALL_US } from "@/data/site-data";
import { InnerPageHero } from "@/components/InnerPageHero";
import { WaveDivider } from "@/components/WaveDivider";
import { GoogleReviewsSection } from "@/components/GoogleReviewsSection";
import { MohakhaliMapCard } from "@/components/MohakhaliMapCard";
import { FaqAccordion } from "@/components/FaqAccordion";
import { FinalCtaAndCallback } from "@/components/FinalCtaAndCallback";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Ambulance Service BD 24",
  description:
    "About Ambulance Service BD 24 — 24/7 emergency ambulance dispatch from Maghbazar, Dhaka covering every area of Dhaka and all 64 districts with upfront confirmed fares.",
};

export default function AboutUsPage() {
  return (
    <>
      <InnerPageHero
        breadcrumb="About us"
        badge="Maghbazar, Dhaka · 24/7"
        title="About Ambulance Service BD 24"
        lead="We operate 24/7 emergency and planned ambulance services from our Maghbazar dispatch base in Dhaka. Our promise is simple: fast local dispatch and a clear fare confirmed before we move."
        checklistTitle="Key details"
        checklist={[
          "Dispatch base: Maghbazar, Dhaka 1217 (Plus Code QC23+6G)",
          "Fleet: ICU, NICU, AC, Freezer Van & Inter-District ambulances",
          "Hotline: 01793-249305 — answered 24 hours a day, 7 days a week",
        ]}
      />

      <section className="bg-[var(--page)] py-20">
        <div className="mx-auto max-w-[1240px] px-5 md:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="eyebrow-warm">Who we are</span>
              <h2 className="mt-3 text-3xl font-semibold text-[var(--ink)] sm:text-4xl">
                Built around{" "}
                <em className="font-normal italic text-[var(--blue)]">
                  honest fares & fast response
                </em>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[var(--body)]">
                When a family needs an ambulance in Dhaka, the last thing they
                should worry about is haggling over hidden fees after reaching
                the hospital. We started Ambulance Service BD 24 to make emergency and
                inter-district transfers transparent, respectful, and fast.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[var(--body)]">
                Before any ambulance leaves our Maghbazar base, the dispatcher
                tells you the complete fare including waiting time and extra
                stops. What we agree on the call is what you pay.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="pebble p-7 sm:p-9">
                <h3 className="serif text-2xl font-semibold text-[var(--ink)]">
                  Business details
                </h3>
                <dl className="mt-5 divide-y divide-[var(--line)] text-sm">
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="text-[var(--body)]">Business name</dt>
                    <dd className="font-semibold text-[var(--ink)]">{SITE.name}</dd>
                  </div>
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="text-[var(--body)]">Base address</dt>
                    <dd className="text-right font-semibold text-[var(--ink)]">
                      {SITE.address}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="text-[var(--body)]">Plus Code</dt>
                    <dd className="font-semibold text-[var(--ink)]">{SITE.plusCode}</dd>
                  </div>
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="text-[var(--body)]">24/7 Hotline</dt>
                    <dd className="font-semibold text-[var(--color-call)]">
                      <a href={SITE.phoneHref}>{SITE.phoneDisplay}</a>
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="text-[var(--body)]">Operating hours</dt>
                    <dd className="font-semibold text-[var(--ink)]">{SITE.hours}</dd>
                  </div>
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="text-[var(--body)]">Coverage</dt>
                    <dd className="text-right font-semibold text-[var(--ink)]">
                      All Dhaka areas &amp; all 64 districts
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>

          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CALL_US.map((item) => (
              <div key={item.title} className="pebble p-6">
                <h3 className="serif text-xl font-semibold text-[var(--ink)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-[var(--body)]">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap gap-3">
            {AMBULANCE_SERVICES.map((svc) => (
              <Link
                key={svc.slug}
                href={`/${svc.slug}`}
                className="rounded-full border border-[var(--line)] bg-[var(--tint)] px-4 py-2 text-sm font-semibold text-[var(--ink)] hover:text-[var(--blue-ink)]"
              >
                {svc.title}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <GoogleReviewsSection />
      <MohakhaliMapCard />

      <WaveDivider from="page" to="tint" />
      <section className="bg-[var(--tint)] py-20">
        <div className="mx-auto max-w-[920px] px-5 md:px-8">
          <h2 className="text-3xl font-semibold text-[var(--ink)]">
            Frequently asked questions
          </h2>
          <div className="mt-8">
            <FaqAccordion items={HOMEPAGE_FAQS.slice(0, 6)} defaultOpenIndex={0} />
          </div>
        </div>
      </section>
      <WaveDivider from="tint" to="page" flip />

      <FinalCtaAndCallback source="about-us" />
    </>
  );
}
