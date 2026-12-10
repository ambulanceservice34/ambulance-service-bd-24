import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getCmsData } from "@/lib/cms";
import { InnerPageHero } from "@/components/InnerPageHero";
import { FinalCtaAndCallback } from "@/components/FinalCtaAndCallback";

export const metadata: Metadata = {
  title: "Ambulance Guides from Our Dispatch Team",
  description:
    "Practical guides on ambulance fares in Dhaka, choosing between ICU and AC ambulances, and booking freezer vans across Bangladesh.",
};

export default async function BlogPage() {
  const cms = await getCmsData();
  const englishGuides = cms.posts.filter((g) => g.lang === "en");
  const banglaGuides = cms.posts.filter((g) => g.lang === "bn");

  return (
    <>
      <InnerPageHero
        breadcrumb="Blog"
        badge="Guides · Dispatch desk"
        title="Ambulance guides from our dispatch team"
        lead="Clear, practical answers written by our Maghbazar dispatch team — how fares work, which vehicle to pick, and what to keep ready before calling."
        checklistTitle="Need help right now?"
        checklist={[
          "Don't spend time reading during an emergency",
          "Call 01793-249305 and tell us the patient's condition",
          "We pick the vehicle and confirm the fare on the phone",
        ]}
      />

      <section className="bg-[var(--page)] py-20">
        <div className="mx-auto max-w-[1240px] px-5 md:px-8">
          <span className="eyebrow-warm">All guides</span>
          <h2 className="mt-3 text-3xl font-semibold text-[var(--ink)] sm:text-4xl">
            English{" "}
            <em className="font-normal italic text-[var(--blue)]">guides</em>
          </h2>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {englishGuides.map((guide) => (
              <Link
                key={guide.slug}
                href={`/blog/${guide.slug}`}
                className="pebble pebble-lift flex flex-col justify-between p-7 sm:p-8"
              >
                <div>
                  <div className="flex items-center gap-3 text-xs font-medium text-[var(--blue-ink)]">
                    <span className="rounded-full bg-[var(--blue-soft)] px-3 py-1">
                      {guide.category}
                    </span>
                    <span className="text-[var(--body)]">{guide.read_time}</span>
                  </div>
                  <h3 className="serif mt-4 text-2xl font-semibold leading-snug text-[var(--ink)]">
                    {guide.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--body)] sm:text-base">
                    {guide.excerpt}
                  </p>
                </div>
                <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--blue-ink)]">
                  <span>Read guide</span>
                  <ArrowRight className="h-4 w-4" />
                </div>
              </Link>
            ))}
          </div>

          <div lang="bn" className="mt-16">
            <span className="eyebrow-warm">বাংলায় গাইড</span>
            <h2 className="font-bn mt-3 text-3xl font-bold text-[var(--ink)]">
              বাংলায় অ্যাম্বুলেন্স গাইড
            </h2>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {banglaGuides.map((guide) => (
                <Link
                  key={guide.slug}
                  href={`/blog/${guide.slug}`}
                  className="pebble pebble-lift flex flex-col justify-between p-7 sm:p-8"
                >
                  <div>
                    <div className="flex items-center gap-3 text-xs font-medium text-[var(--blue-ink)]">
                      <span className="rounded-full bg-[var(--blue-soft)] px-3 py-1">
                        {guide.category}
                      </span>
                      <span className="text-[var(--body)]">{guide.read_time}</span>
                    </div>
                    <h3 className="font-bn mt-4 text-2xl font-bold leading-snug text-[var(--ink)]">
                      {guide.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--body)] sm:text-base">
                      {guide.excerpt}
                    </p>
                  </div>
                  <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--blue-ink)]">
                    <span>বিস্তারিত পড়ুন</span>
                    <ArrowRight className="h-4 w-4" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FinalCtaAndCallback source="blog" />
    </>
  );
}
