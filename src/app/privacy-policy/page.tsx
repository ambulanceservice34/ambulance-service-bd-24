import type { Metadata } from "next";
import { SITE } from "@/data/site-data";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy policy for ${SITE.name}.`,
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-[820px] px-5 py-16 md:px-8 md:py-24">
      <span className="eyebrow-warm">Legal</span>
      <h1 className="mt-3 text-4xl font-semibold text-[var(--ink)]">
        Privacy Policy
      </h1>
      <p className="mt-3 text-sm text-[var(--body)]">Last updated: 2026</p>

      <div className="mt-8 space-y-6 text-base leading-relaxed text-[var(--body)]">
        <p>
          {SITE.name} respects your privacy. When you call {SITE.phoneDisplay}
          or submit a callback request on this website, we collect only the
          details needed to coordinate your ambulance transfer — such as your
          name, phone number, pickup address, and destination.
        </p>
        <p>
          We never sell or rent your phone number or personal information to
          third parties. Dispatch details are shared only with the assigned
          driver or medical coordinator handling your transfer.
        </p>
        <p>
          If you would like your callback inquiry removed from our records,
          please call our Maghbazar dispatch desk at{" "}
          <a
            href={SITE.phoneHref}
            className="font-semibold text-[var(--blue-ink)] underline"
          >
            {SITE.phoneDisplay}
          </a>
          .
        </p>
      </div>
    </div>
  );
}
