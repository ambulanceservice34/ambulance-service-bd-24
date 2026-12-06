import type { Metadata } from "next";
import { SITE } from "@/data/site-data";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of service for ${SITE.name}.`,
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-[820px] px-5 py-16 md:px-8 md:py-24">
      <span className="eyebrow-warm">Legal</span>
      <h1 className="mt-3 text-4xl font-semibold text-[var(--ink)]">
        Terms of Service
      </h1>
      <p className="mt-3 text-sm text-[var(--body)]">Last updated: 2026</p>

      <div className="mt-8 space-y-6 text-base leading-relaxed text-[var(--body)]">
        <p>
          By requesting an ambulance or freezer van through {SITE.name}, you
          agree that the total fare — including any planned waiting time or
          additional stops — is confirmed clearly on the call prior to dispatch.
        </p>
        <p>
          Estimated arrival times (such as around 10 minutes in central Dhaka)
          are good-faith estimates and may vary due to road traffic, weather, or
          traffic restrictions.
        </p>
      </div>
    </div>
  );
}
