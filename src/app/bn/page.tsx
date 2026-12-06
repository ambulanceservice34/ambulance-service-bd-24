import type { Metadata } from "next";
import Link from "next/link";
import { Phone } from "lucide-react";
import { SITE } from "@/data/site-data";
import { InnerPageHero } from "@/components/InnerPageHero";
import { MohakhaliMapCard } from "@/components/MohakhaliMapCard";
import { FinalCtaAndCallback } from "@/components/FinalCtaAndCallback";

export const metadata: Metadata = {
  title: "ঢাকায় অ্যাম্বুলেন্স সার্ভিস, ২৪ ঘণ্টা — 01793-249305",
  description:
    "মগবাজার থেকে ঢাকা শহর ও দেশের ৬৪ জেলায় ২৪ ঘণ্টা ICU, NICU, AC অ্যাম্বুলেন্স এবং লাশবাহী ফ্রিজিং গাড়ি। রওনা দেওয়ার আগেই ভাড়া নিশ্চিত।",
};

const BN_SERVICES = [
  {
    title: "আইসিইউ (ICU) অ্যাম্বুলেন্স",
    desc: "হার্ট অ্যাটাক, স্ট্রোক বা গুরুতর অসুস্থ রোগীর জরুরি স্থানান্তরের জন্য অক্সিজেন ও লাইফ সাপোর্ট সুবিধা।",
    href: "/icu-ambulance-service-dhaka",
  },
  {
    title: "এনআইসিইউ (NICU) অ্যাম্বুলেন্স",
    desc: "নবজাতক শিশুর নিরাপদ হাসপাতাল স্থানান্তরের জন্য বিশেষায়িত অ্যাম্বুলেন্স সার্ভিস।",
    href: "/nicu-ambulance-service-dhaka",
  },
  {
    title: "এসি (AC) অ্যাম্বুলেন্স",
    desc: "বাসা থেকে হাসপাতাল, অপারেশনের পর বা দূরপাল্লার আরামদায়ক রোগী পরিবহন।",
    href: "/ac-ambulance-service",
  },
  {
    title: "লাশবাহী ফ্রিজিং গাড়ি",
    desc: "সম্মানের সাথে প্রিয়জনের মরদেহ ঢাকা বা দেশের যেকোনো জেলায় পৌঁছে দিই।",
    href: "/bn/freezer-ambulance-service",
  },
];

export default function BanglaHomePage() {
  return (
    <div lang="bn">
      <InnerPageHero
        lang="bn"
        breadcrumb="বাংলা"
        badge="অ্যাম্বুলেন্স সার্ভিস বিডি ২৪ · মগবাজার, ঢাকা ১২১৭"
        title="ঢাকায় অ্যাম্বুলেন্স সার্ভিস, ২৪ ঘণ্টা"
        lead="দ্রুত অ্যাম্বুলেন্স। রওনা দেওয়ার আগেই ভাড়া নিশ্চিত। মগবাজার বেস থেকে আমরা ঢাকাসহ দেশের ৬৪ জেলায় ২৪ ঘণ্টা ICU, NICU, AC অ্যাম্বুলেন্স এবং লাশবাহী ফ্রিজিং গাড়ি পাঠাই।"
        checklistTitle="কল করে যা বলবেন"
        checklist={[
          "আপনি কোথায় আছেন — এলাকা বা কাছের পরিচিত জায়গার নাম",
          "রোগীর বর্তমান অবস্থা বা কোন ধরনের অ্যাম্বুলেন্স প্রয়োজন",
          "আমরা গাড়ি ও সম্পূর্ণ ভাড়া আগেই জানিয়ে দেব",
        ]}
        checklistFooter="যেকোনো প্রয়োজনে সরাসরি কল করুন:"
        badges={[
          "২৪ ঘণ্টা, সপ্তাহে ৭ দিন",
          "ICU · NICU · AC · ফ্রিজিং গাড়ি",
          "রওনা দেওয়ার আগেই ভাড়া নিশ্চিত",
        ]}
      />

      <section className="bg-[var(--page)] py-20">
        <div className="mx-auto max-w-[1240px] px-5 md:px-8">
          <h2 className="font-bn text-3xl font-bold text-[var(--ink)] sm:text-4xl">
            আমাদের অ্যাম্বুলেন্স সার্ভিসসমূহ
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {BN_SERVICES.map((svc) => (
              <Link
                key={svc.title}
                href={svc.href}
                className="pebble pebble-lift flex flex-col justify-between p-6"
              >
                <div>
                  <h3 className="font-bn text-xl font-bold text-[var(--ink)]">
                    {svc.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--body)]">
                    {svc.desc}
                  </p>
                </div>
                <span className="mt-5 text-sm font-semibold text-[var(--blue-ink)]">
                  বিস্তারিত দেখুন →
                </span>
              </Link>
            ))}
          </div>

          <div className="pebble mt-12 flex flex-col items-start justify-between gap-5 p-7 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-bn text-2xl font-bold text-[var(--ink)]">
                কোন অ্যাম্বুলেন্স লাগবে বুঝতে পারছেন না?
              </h3>
              <p className="mt-1 text-sm text-[var(--body)]">
                আমাদের ফোন করে রোগীর অবস্থা বলুন, ডিসপ্যাচার সঠিক গাড়ি ও ভাড়া জানিয়ে দেবেন।
              </p>
            </div>
            <a
              href={SITE.phoneHref}
              className="inline-flex items-center gap-2.5 rounded-full bg-[var(--color-call)] px-6 py-3.5 text-base font-bold text-white"
            >
              <Phone className="h-4 w-4" />
              <span>{SITE.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>

      <MohakhaliMapCard />
      <FinalCtaAndCallback source="bn-home" />
    </div>
  );
}
