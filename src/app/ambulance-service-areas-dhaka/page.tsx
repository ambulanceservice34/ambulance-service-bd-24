import type { Metadata } from "next";
import Link from "next/link";
import { MapPin } from "lucide-react";
import {
  AMBULANCE_SERVICES,
  DHAKA_AREAS,
  DISTRICT_ROUTES,
  HOMEPAGE_FAQS,
  HOSPITALS,
  SITE,
} from "@/data/site-data";
import { InnerPageHero } from "@/components/InnerPageHero";
import { DhakaSchematicMap } from "@/components/DhakaSchematicMap";
import { WaveDivider } from "@/components/WaveDivider";
import { FaqAccordion } from "@/components/FaqAccordion";
import { MohakhaliMapCard } from "@/components/MohakhaliMapCard";
import { FinalCtaAndCallback } from "@/components/FinalCtaAndCallback";

export const metadata: Metadata = {
  title: "Ambulance Service Areas in Dhaka City",
  description:
    "24/7 ambulance coverage in every area of Dhaka city from Maghbazar — Gulshan, Banani, Mirpur, Uttara, Dhanmondi, Mohammadpur, Badda, Bashundhara, Rampura and Old Dhaka.",
};

export default function DhakaAreasPage() {
  return (
    <>
      <InnerPageHero
        breadcrumb="Areas we serve in Dhaka"
        badge="Dhaka coverage · Maghbazar base"
        title="Ambulance in every area of Dhaka city"
        lead="From our dispatch base in Maghbazar, we reach central Dhaka in around 10 minutes depending on traffic — covering Gulshan, Banani, Mirpur, Uttara, Dhanmondi, Bashundhara, Old Dhaka and beyond."
        checklistTitle="How city dispatch works"
        checklist={[
          "Tell us your area and a well-known road or landmark",
          "We locate the nearest ready ICU, NICU, AC or Freezer Van",
          "We confirm your arrival time and exact fare before leaving",
        ]}
      />

      <section className="bg-[var(--page)] py-20">
        <div className="mx-auto grid max-w-[1240px] items-start gap-12 px-5 lg:grid-cols-12 md:px-8">
          <div className="space-y-10 lg:col-span-7">
            <div>
              <span className="eyebrow-warm">Every neighborhood</span>
              <h2 className="mt-3 text-3xl font-semibold text-[var(--ink)] sm:text-4xl">
                Dhaka areas we{" "}
                <em className="font-normal italic text-[var(--blue)]">
                  cover 24/7
                </em>
              </h2>
              <div className="mt-6 flex flex-wrap gap-2.5">
                {DHAKA_AREAS.map((area) => {
                  const cls = `inline-flex items-center gap-2 rounded-full border border-[var(--line)] px-4 py-2.5 text-sm transition ${
                    area.tinted
                      ? "bg-[var(--blue-soft)]/70 hover:bg-[var(--blue-soft)]"
                      : "bg-white hover:bg-[var(--tint)]"
                  }`;
                  const inner = (
                    <>
                      <MapPin className="h-3.5 w-3.5 text-[var(--blue-ink)]" />
                      <span className="font-semibold text-[var(--ink)]">
                        {area.name}
                      </span>
                      {area.detail && (
                        <span className="text-xs text-[var(--body)]">
                          · {area.detail}
                        </span>
                      )}
                    </>
                  );
                  return area.slug ? (
                    <Link key={area.name} href={`/${area.slug}`} className={cls}>
                      {inner}
                    </Link>
                  ) : (
                    <span key={area.name} className={cls}>
                      {inner}
                    </span>
                  );
                })}
              </div>
            </div>

            <div>
              <h3 className="serif text-2xl font-semibold text-[var(--ink)]">
                Inter-district transfers from Dhaka
              </h3>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {DISTRICT_ROUTES.map((route) => (
                  <Link
                    key={route.slug}
                    href={`/${route.slug}`}
                    className="rounded-full border border-[var(--line)] bg-white px-4 py-2 text-sm font-medium text-[var(--ink)] transition hover:bg-[var(--tint)] hover:text-[var(--blue-ink)]"
                  >
                    {route.label}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <h3 className="serif text-2xl font-semibold text-[var(--ink)]">
                Available vehicle types
              </h3>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {AMBULANCE_SERVICES.map((svc) => (
                  <Link
                    key={svc.slug}
                    href={`/${svc.slug}`}
                    className="rounded-full bg-[var(--ink)] px-4 py-2 text-sm font-medium text-white transition hover:bg-black"
                  >
                    {svc.title}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <DhakaSchematicMap />
          </div>
        </div>
      </section>

      <WaveDivider from="page" to="tint" />
      <section className="bg-[var(--tint)] py-20">
        <div className="mx-auto max-w-[1240px] px-5 md:px-8">
          <h2 className="text-3xl font-semibold text-[var(--ink)] sm:text-4xl">
            Major hospitals we transfer patients to
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {HOSPITALS.map((h) => (
              <div key={h.name} className="pebble p-5">
                <div className="serif text-lg font-semibold text-[var(--ink)]">
                  {h.name}
                </div>
                <div className="text-xs text-[var(--body)]">{h.area}</div>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs italic text-[var(--body)]">
            Listed as destinations only. We have no ties to these hospitals. For
            any other clinic or hospital in Dhaka, call {SITE.phoneDisplay}.
          </p>

          <div className="mt-16 max-w-3xl">
            <FaqAccordion items={HOMEPAGE_FAQS.slice(0, 5)} defaultOpenIndex={0} />
          </div>
        </div>
      </section>
      <WaveDivider from="tint" to="page" flip />

      <MohakhaliMapCard />
      <FinalCtaAndCallback source="dhaka-areas" />
    </>
  );
}
