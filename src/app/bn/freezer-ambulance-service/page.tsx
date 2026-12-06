import type { Metadata } from "next";
import Image from "next/image";
import { Check } from "lucide-react";
import { InnerPageHero } from "@/components/InnerPageHero";
import { MohakhaliMapCard } from "@/components/MohakhaliMapCard";
import { FinalCtaAndCallback } from "@/components/FinalCtaAndCallback";

export const metadata: Metadata = {
  title: "লাশবাহী ফ্রিজিং গাড়ি সার্ভিস ঢাকা — 01793-249305",
  description:
    "আপনার শোকে আমরা সমব্যথী। ঢাকা থেকে দেশের যেকোনো জেলায় প্রিয়জনের মরদেহ সম্মানের সাথে পৌঁছে দিতে ২৪ ঘণ্টা ফ্রিজিং গাড়ি। রওনা দেওয়ার আগেই ভাড়া নিশ্চিত।",
};

export default function BanglaFreezerVanPage() {
  return (
    <div lang="bn">
      <InnerPageHero
        lang="bn"
        breadcrumb="লাশবাহী ফ্রিজিং গাড়ি"
        badge="২৪ ঘণ্টা সার্ভিস · ঢাকা ও ৬৪ জেলা"
        title="লাশবাহী ফ্রিজিং গাড়ি — সম্মানের সাথে প্রিয়জনকে বাড়ি পৌঁছে দিই"
        lead="আপনার শোকে আমরা সমব্যথী। হাসপাতাল থেকে বাড়ি, জানাজা কিংবা ঢাকা থেকে দেশের যেকোনো জেলায় প্রিয়জনের মরদেহ সম্মানের সাথে পৌঁছে দিতে আমরা ফ্রিজিং গাড়ি পাঠাই। রওনা দেওয়ার আগেই ভাড়া জানিয়ে দিই, অপেক্ষার সময়সহ।"
        checklistTitle="বুকিংয়ের জন্য যা জানাবেন"
        checklist={[
          "হাসপাতাল বা বাসার ঠিকানা এবং গন্তব্য জেলা",
          "বাসায় বা জানাজায় অপেক্ষার সময় প্রয়োজন কি না",
          "আমরা রওনা দেওয়ার আগেই সম্পূর্ণ ভাড়া পরিষ্কারভাবে জানিয়ে দেব",
        ]}
        checklistFooter="কল করুন, আমরা পাশে আছি:"
        badges={[
          "২৪ ঘণ্টা সার্ভিস",
          "ঢাকা ও দেশের ৬৪ জেলা",
          "রওনা দেওয়ার আগেই সম্পূর্ণ ভাড়া নিশ্চিত",
        ]}
      />

      <section className="bg-[var(--page)] py-20">
        <div className="mx-auto grid max-w-[1240px] items-center gap-12 px-5 lg:grid-cols-12 md:px-8">
          <div className="lg:col-span-6">
            <div className="blob-a relative aspect-[4/3] w-full overflow-hidden shadow-[var(--shadow-soft)]">
              <Image
                src="/images/freezer-van-01793.jpg"
                alt="লাশবাহী ফ্রিজিং গাড়ি"
                fill
                sizes="(max-width: 1024px) 100vw, 580px"
                className="object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <h2 className="font-bn text-3xl font-bold text-[var(--ink)] sm:text-4xl">
              কোনো লুকানো খরচ নেই, পূর্ণ মর্যাদায় সেবা
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--body)]">
              দীর্ঘ যাত্রা কিংবা রাতভর অপেক্ষার সময় মরদেহ সুরক্ষিত রাখতে
              আমাদের প্রতিটি ফ্রিজিং গাড়িতে আধুনিক কুলিং চেম্বার রয়েছে।
            </p>
            <ul className="mt-6 space-y-3 text-base text-[var(--ink)]">
              {[
                "হাসপাতাল থেকে বাসা ও জানাজা পর্যন্ত সার্ভিস",
                "ঢাকা থেকে দেশের ৬৪ জেলায় দিন-রাত ২৪ ঘণ্টা যাতায়াত",
                "অপেক্ষার সময়সহ রওনা দেওয়ার আগেই চূড়ান্ত ভাড়া নির্ধারণ",
                "অভিজ্ঞ ও ভদ্র চালক",
              ].map((pt) => (
                <li key={pt} className="flex items-start gap-3">
                  <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--blue-soft)] text-[var(--blue-ink)]">
                    <Check className="h-3 w-3" />
                  </span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <MohakhaliMapCard />
      <FinalCtaAndCallback source="bn-freezer-van" />
    </div>
  );
}
