import type { Metadata } from "next";
import { getCmsData } from "@/lib/cms";
import { InnerPageHero } from "@/components/InnerPageHero";
import { FinalCtaAndCallback } from "@/components/FinalCtaAndCallback";
import { BlogIndexClient } from "@/components/BlogIndexClient";

export const metadata: Metadata = {
  title: "Ambulance Guides from Our Dispatch Team",
  description:
    "Practical ambulance guides covering all 64 districts of Bangladesh and 36 Dhaka neighborhoods — ICU, NICU, AC, and Freezer Van dispatch tips and upfront fare guidance.",
};

export default async function BlogPage() {
  const cms = await getCmsData();

  return (
    <>
      <InnerPageHero
        breadcrumb="Blog"
        badge="Guides · Dispatch desk"
        title="Ambulance guides from our dispatch team"
        lead="Clear, practical answers written by our Maghbazar dispatch team — district highway transfers across all 64 districts, local Dhaka area guides, vehicle selection, and upfront fare confirmation."
        checklistTitle="Need help right now?"
        checklist={[
          "Don't spend time reading during an emergency",
          `Call ${cms.settings.phone_display} and tell us the patient's condition`,
          "We pick the vehicle and confirm the fare on the phone",
        ]}
      />

      <section className="bg-[var(--page)] py-16 md:py-20">
        <div className="mx-auto max-w-[1240px] px-5 md:px-8">
          <div className="mb-8">
            <span className="eyebrow-warm">All guides</span>
            <h2 className="mt-3 text-3xl font-semibold text-[var(--ink)] sm:text-4xl">
              District &amp; Dhaka{" "}
              <em className="font-normal italic text-[var(--blue)]">
                ambulance guides
              </em>
            </h2>
          </div>

          <BlogIndexClient posts={cms.posts} />
        </div>
      </section>

      <FinalCtaAndCallback source="blog" />
    </>
  );
}
