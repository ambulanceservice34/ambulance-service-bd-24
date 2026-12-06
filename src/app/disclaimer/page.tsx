import type { Metadata } from "next";
import { SITE } from "@/data/site-data";

export const metadata: Metadata = {
  title: "Disclaimer",
  description: `Service disclaimer for ${SITE.name}.`,
};

export default function DisclaimerPage() {
  return (
    <div className="mx-auto max-w-[820px] px-5 py-16 md:px-8 md:py-24">
      <span className="eyebrow-warm">Legal</span>
      <h1 className="mt-3 text-4xl font-semibold text-[var(--ink)]">
        Disclaimer
      </h1>
      <p className="mt-3 text-sm text-[var(--body)]">Last updated: 2026</p>

      <div className="mt-8 space-y-6 text-base leading-relaxed text-[var(--body)]">
        <p>
          {SITE.name} is an independent private ambulance service operating from{" "}
          {SITE.address}. We are not affiliated with Bangladesh&apos;s national
          emergency number 999. For police or fire emergencies, dial 999.
        </p>
        <p>
          Hospitals named on this website (such as Evercare Hospital Dhaka,
          United Hospital, Square Hospital, Labaid Specialized Hospital, DMCH,
          and Ibn Sina Specialized Hospital) are listed strictly as patient
          destinations. We have no official affiliation or partnership with
          these hospitals.
        </p>
        <p>
          Equipment and onboard medical crew vary by vehicle type and case
          requirements; please confirm required equipment (oxygen, stretcher,
          monitor, ventilator, incubator) with the dispatcher before dispatch.
        </p>
      </div>
    </div>
  );
}
