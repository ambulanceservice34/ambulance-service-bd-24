import type { Metadata } from "next";
import { HOMEPAGE_FAQS, SITE } from "@/data/site-data";
import { InnerPageHero } from "@/components/InnerPageHero";
import { MohakhaliMapCard } from "@/components/MohakhaliMapCard";
import { FinalCtaAndCallback } from "@/components/FinalCtaAndCallback";
import { WaveDivider } from "@/components/WaveDivider";
import { FaqAccordion } from "@/components/FaqAccordion";

export const metadata: Metadata = {
  title: "Contact Ambulance Service BD 24",
  description:
    "Call 01793-249305 any hour for an emergency ambulance in Dhaka, or request a call back for a planned hospital discharge or district trip.",
};

export default function ContactPage() {
  return (
    <>
      <InnerPageHero
        breadcrumb="Contact"
        badge={`24/7 Dispatch · ${SITE.shortAddress}`}
        title="Contact Ambulance Service BD 24"
        lead="For an emergency, calling 01793-249305 is always fastest. For a planned hospital discharge, freezer van or district trip, call our dispatcher or request a call back below."
        checklistTitle="Fastest ways to reach us"
        checklist={[
          "Emergency right now: call 01793-249305 directly",
          "Planned trip fare check: call anytime 24/7",
          "Want us to call you: leave your number in the callback form",
        ]}
      />

      <MohakhaliMapCard />
      <FinalCtaAndCallback source="contact" />

      <WaveDivider from="page" to="tint" />
      <section className="bg-[var(--tint)] py-20">
        <div className="mx-auto max-w-[920px] px-5 md:px-8">
          <span className="eyebrow-warm">Common questions</span>
          <h2 className="mt-3 text-3xl font-semibold text-[var(--ink)] sm:text-4xl">
            Before you{" "}
            <em className="font-normal italic text-[var(--blue)]">call</em>
          </h2>
          <div className="mt-8">
            <FaqAccordion items={HOMEPAGE_FAQS.slice(0, 6)} defaultOpenIndex={0} />
          </div>
        </div>
      </section>
      <WaveDivider from="tint" to="page" flip />
    </>
  );
}
