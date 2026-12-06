import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check, Phone } from "lucide-react";
import { AMBULANCE_SERVICES, HOMEPAGE_FAQS, SITE } from "@/data/site-data";
import { InnerPageHero } from "@/components/InnerPageHero";
import { WaveDivider } from "@/components/WaveDivider";
import { FaqAccordion } from "@/components/FaqAccordion";
import { MohakhaliMapCard } from "@/components/MohakhaliMapCard";
import { FinalCtaAndCallback } from "@/components/FinalCtaAndCallback";

export const metadata: Metadata = {
  title: "Ambulance Services in Dhaka & Bangladesh",
  description:
    "ICU, NICU, AC, Freezer Van and Inter-District Ambulance services in Dhaka and across all 64 districts. Fare confirmed first. Call 01793-249305.",
};

export default function ServicesPage() {
  return (
    <>
      <InnerPageHero
        breadcrumb="Services"
        badge="Our services · 24/7"
        title="Ambulance services in Dhaka and across Bangladesh"
        lead="ICU, NICU, AC, freezer van and inter-district ambulance transfers across all 64 districts. Tell us the patient and the journey. We match the vehicle and tell you the fare before we dispatch."
        checklistTitle="Not sure which one?"
        checklist={[
          "Tell us who is travelling and the doctor's advice",
          "Tell us the pickup and where the patient is going",
          "We suggest the right vehicle and confirm the fare",
        ]}
      />

      <section className="bg-[var(--page)] py-20 md:py-24">
        <div className="mx-auto max-w-[1240px] px-5 md:px-8">
          <span className="eyebrow-warm">Our fleet</span>
          <h2 className="mt-3 text-4xl font-semibold leading-[1.03] text-[var(--ink)] sm:text-5xl">
            Every ambulance type,{" "}
            <em className="font-normal italic text-[var(--blue)]">
              one 24/7 hotline
            </em>
          </h2>

          <div className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
            {AMBULANCE_SERVICES.map((svc, idx) => (
              <article
                key={svc.slug}
                className={`flex flex-col ${idx % 3 === 1 ? "lg:mt-8" : ""}`}
              >
                <Link
                  href={`/${svc.slug}`}
                  className={`group relative block aspect-[4/3] w-full overflow-hidden shadow-[var(--shadow-soft)] ${svc.blobClass}`}
                >
                  <Image
                    src={svc.image}
                    alt={svc.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 390px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </Link>
                <h3 className="serif mt-6 text-2xl font-semibold text-[var(--ink)]">
                  {svc.title}
                </h3>
                <p className="mt-2.5 text-[0.98rem] leading-relaxed text-[var(--body)]">
                  {svc.description}
                </p>
                <ul className="mt-5 space-y-2.5 text-sm text-[var(--ink)]">
                  {svc.bullets.map((bullet) => (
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
                    className="group inline-flex items-center gap-3 rounded-full bg-[var(--ink)] py-2 pl-5 pr-2 text-sm font-semibold text-white transition hover:bg-black"
                  >
                    <span>View {svc.title}</span>
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15">
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </Link>
                  <a
                    href={SITE.phoneHref}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--body)] underline underline-offset-4 hover:text-[var(--color-call)]"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    <span>Call about this ambulance</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <WaveDivider from="page" to="tint" />
      <section className="bg-[var(--tint)] py-20">
        <div className="mx-auto max-w-[920px] px-5 md:px-8">
          <span className="eyebrow-warm">Common questions</span>
          <h2 className="mt-3 text-3xl font-semibold text-[var(--ink)] sm:text-4xl">
            Choosing an{" "}
            <em className="font-normal italic text-[var(--blue)]">ambulance</em>
          </h2>
          <div className="mt-8">
            <FaqAccordion items={HOMEPAGE_FAQS.slice(0, 6)} defaultOpenIndex={0} />
          </div>
        </div>
      </section>
      <WaveDivider from="tint" to="page" flip />

      <MohakhaliMapCard />
      <FinalCtaAndCallback source="services" />
    </>
  );
}
