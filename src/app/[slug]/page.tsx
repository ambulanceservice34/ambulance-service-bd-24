import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowRight, Check, MapPin } from "lucide-react";
import {
  AMBULANCE_SERVICES,
  DHAKA_AREAS,
  DISTRICT_ROUTES,
  HOSPITALS,
  HOW_IT_WORKS_STEPS,
  SITE,
} from "@/data/site-data";
import { InnerPageHero } from "@/components/InnerPageHero";
import { WaveDivider } from "@/components/WaveDivider";
import { FaqAccordion } from "@/components/FaqAccordion";
import { GoogleReviewsSection } from "@/components/GoogleReviewsSection";
import { MohakhaliMapCard } from "@/components/MohakhaliMapCard";
import { FinalCtaAndCallback } from "@/components/FinalCtaAndCallback";

export function generateStaticParams() {
  const serviceSlugs = AMBULANCE_SERVICES.map((s) => ({ slug: s.slug }));
  const areaSlugs = DHAKA_AREAS.filter((a) => a.slug).map((a) => ({
    slug: a.slug as string,
  }));
  const districtSlugs = DISTRICT_ROUTES.map((d) => ({ slug: d.slug }));
  return [...serviceSlugs, ...areaSlugs, ...districtSlugs];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;

  const svc = AMBULANCE_SERVICES.find((s) => s.slug === slug);
  if (svc) {
    return {
      title: svc.heroTitle,
      description: svc.heroLead,
    };
  }

  const area = DHAKA_AREAS.find((a) => a.slug === slug);
  if (area) {
    return {
      title: `Ambulance Service in ${area.name}, Dhaka — 24/7`,
      description: `Fast 24/7 emergency ICU, NICU, AC and Freezer Van ambulance service in ${area.name}, Dhaka. Fare confirmed before dispatch. Call ${SITE.phoneDisplay}.`,
    };
  }

  const district = DISTRICT_ROUTES.find((d) => d.slug === slug);
  if (district) {
    return {
      title: `Dhaka to ${district.district} Ambulance Service — 24/7`,
      description: `24/7 AC, ICU, NICU and Freezer Van ambulance from Dhaka to ${district.district} and back. Fare told before dispatch. Call ${SITE.phoneDisplay}.`,
    };
  }

  return { title: "Page Not Found" };
}

export default async function DynamicLandingPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  // 1. Ambulance Service Page
  const svc = AMBULANCE_SERVICES.find((s) => s.slug === slug);
  if (svc) {
    const otherServices = AMBULANCE_SERVICES.filter((s) => s.slug !== svc.slug);
    return (
      <>
        <InnerPageHero
          breadcrumb={svc.title}
          badge={svc.heroBadge}
          title={svc.heroTitle}
          lead={svc.heroLead}
          checklistTitle={svc.checklistTitle}
          checklist={svc.checklist}
        />

        <section className="bg-[var(--page)] py-20 md:py-24">
          <div className="mx-auto grid max-w-[1240px] items-center gap-12 px-5 lg:grid-cols-12 md:px-8">
            <div className="lg:col-span-6">
              <div
                className={`relative aspect-[4/3] w-full overflow-hidden shadow-[var(--shadow-soft)] ${svc.blobClass}`}
              >
                <Image
                  src={svc.image}
                  alt={svc.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 580px"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6">
              <span className="eyebrow-warm">What is included</span>
              <h2 className="mt-3 text-3xl font-semibold leading-tight text-[var(--ink)] sm:text-4xl">
                Equipped for safe{" "}
                <em className="font-normal italic text-[var(--blue)]">
                  {svc.title.toLowerCase()}
                </em>{" "}
                transfers
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[var(--body)]">
                {svc.detailsIntro}
              </p>

              <ul className="mt-6 space-y-3">
                {svc.equipmentList.map((eq) => (
                  <li
                    key={eq}
                    className="flex items-start gap-3 text-sm text-[var(--ink)] sm:text-base"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--blue-soft)] text-[var(--blue-ink)]">
                      <Check className="h-3 w-3" />
                    </span>
                    <span>{eq}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 rounded-2xl border border-[var(--line)] bg-[var(--tint)] p-5 text-sm leading-relaxed text-[var(--body)]">
                <strong className="text-[var(--ink)]">Fare policy: </strong>
                {svc.fareNote}
              </div>

              {svc.banglaLink && (
                <div className="mt-5">
                  <Link
                    href={svc.banglaLink}
                    className="text-sm font-semibold text-[var(--blue-ink)] underline underline-offset-4 hover:text-[var(--blue)]"
                  >
                    বাংলায় লাশবাহী ফ্রিজিং গাড়ি সম্পর্কে পড়ুন →
                  </Link>
                </div>
              )}
            </div>
          </div>
        </section>

        <WaveDivider from="page" to="tint" />

        <section className="bg-[var(--tint)] py-20">
          <div className="mx-auto max-w-[1240px] px-5 md:px-8">
            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <span className="eyebrow-warm">Common questions</span>
                <h2 className="mt-3 text-3xl font-semibold text-[var(--ink)] sm:text-4xl">
                  {svc.title}{" "}
                  <em className="font-normal italic text-[var(--blue)]">
                    questions
                  </em>
                </h2>
                <p className="mt-3 text-sm text-[var(--body)] sm:text-base">
                  Still unsure? Call {SITE.phoneDisplay} and our dispatcher will
                  confirm vehicle availability and exact fare in under a minute.
                </p>
              </div>
              <div className="lg:col-span-7">
                <FaqAccordion items={svc.faqs} defaultOpenIndex={0} />
              </div>
            </div>

            {/* Other Services */}
            <div className="mt-16 border-t border-[var(--line)] pt-12">
              <h3 className="serif text-2xl font-semibold text-[var(--ink)]">
                Other ambulance services
              </h3>
              <div className="mt-5 flex flex-wrap gap-3">
                {otherServices.map((other) => (
                  <Link
                    key={other.slug}
                    href={`/${other.slug}`}
                    className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-white px-5 py-2.5 text-sm font-medium text-[var(--ink)] transition hover:border-[var(--blue)]/40 hover:text-[var(--blue-ink)]"
                  >
                    <span>{other.title}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        <WaveDivider from="tint" to="page" flip />
        <GoogleReviewsSection />
        <MohakhaliMapCard />
        <FinalCtaAndCallback source={svc.slug} />
      </>
    );
  }

  // 2. Dhaka Area Page
  const area = DHAKA_AREAS.find((a) => a.slug === slug);
  if (area) {
    return (
      <>
        <InnerPageHero
          breadcrumb={`Ambulance in ${area.name}`}
          badge={`Dhaka coverage · ${area.name}`}
          title={`24/7 ambulance service in ${area.name}, Dhaka`}
          lead={`Need an ambulance in ${area.name}? Dispatched from our Maghbazar base with typical arrival around ${area.eta || "10–20 minutes"} depending on traffic. ICU, NICU, AC and Freezer Van available 24/7 with fare confirmed first.`}
          checklistTitle={`Fast pickup in ${area.name}`}
          checklist={[
            `Give a nearby ${area.name} road number, block or landmark`,
            "Describe the patient's condition or vehicle needed",
            "Hear the exact fare and ETA before our driver leaves",
          ]}
        />

        <section className="bg-[var(--page)] py-20">
          <div className="mx-auto max-w-[1240px] px-5 md:px-8">
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <span className="eyebrow-warm">Local dispatch</span>
                <h2 className="mt-3 text-3xl font-semibold text-[var(--ink)] sm:text-4xl">
                  Covering all of{" "}
                  <em className="font-normal italic text-[var(--blue)]">
                    {area.name}
                  </em>
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[var(--body)]">
                  Our drivers know the roads, shortcuts, and emergency hospital
                  entrances around {area.name}. Share a landmark or hospital
                  gate and we send the nearest available ambulance immediately.
                </p>

                {area.landmarks && (
                  <div className="mt-6 flex flex-wrap gap-2.5">
                    {area.landmarks.map((lm) => (
                      <span
                        key={lm}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--tint)] px-4 py-2 text-sm font-medium text-[var(--ink)]"
                      >
                        <MapPin className="h-3.5 w-3.5 text-[var(--blue-ink)]" />
                        <span>{lm}</span>
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="lg:col-span-6">
                <div className="pebble p-7 sm:p-9">
                  <h3 className="serif text-2xl font-semibold text-[var(--ink)]">
                    Vehicles available in {area.name}
                  </h3>
                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    {AMBULANCE_SERVICES.map((item) => (
                      <Link
                        key={item.slug}
                        href={`/${item.slug}`}
                        className="flex items-center justify-between rounded-2xl border border-[var(--line)] px-4 py-3 text-sm font-semibold text-[var(--ink)] transition hover:bg-[var(--tint)] hover:text-[var(--blue-ink)]"
                      >
                        <span>{item.title}</span>
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <WaveDivider from="page" to="tint" />
        <section className="bg-[var(--tint)] py-20">
          <div className="mx-auto max-w-[1240px] px-5 md:px-8">
            <h2 className="text-3xl font-semibold text-[var(--ink)] sm:text-4xl">
              Common hospital destinations from {area.name}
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
          </div>
        </section>
        <WaveDivider from="tint" to="page" flip />

        <MohakhaliMapCard />
        <FinalCtaAndCallback source={slug} />
      </>
    );
  }

  // 3. Inter-District Route Page
  const district = DISTRICT_ROUTES.find((d) => d.slug === slug);
  if (district) {
    return (
      <>
        <InnerPageHero
          breadcrumb={district.label}
          badge={`Inter-district route · 24/7`}
          title={`Dhaka to ${district.district} ambulance service`}
          lead={`Direct 24/7 ambulance service from Dhaka to ${district.district} and from ${district.district} to Dhaka hospitals. Available in AC, ICU, NICU and Freezer Van — total fare confirmed before we depart.`}
          checklistTitle={`Booking Dhaka ↔ ${district.district}`}
          checklist={[
            "Share pickup address in Dhaka (or hospital name) and destination upazila",
            "Tell us whether you need AC, ICU, NICU or a Freezer Van",
            "Get the complete fare upfront including waiting time",
          ]}
        />

        <section className="bg-[var(--page)] py-20">
          <div className="mx-auto max-w-[1240px] px-5 md:px-8">
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <span className="eyebrow-warm">Highway dispatch</span>
                <h2 className="mt-3 text-3xl font-semibold text-[var(--ink)] sm:text-4xl">
                  Reliable long-distance transfer to{" "}
                  <em className="font-normal italic text-[var(--blue)]">
                    {district.district}
                  </em>
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[var(--body)]">
                  {district.distanceNote}. Our highway drivers are experienced
                  with night and daytime transfers, medical oxygen checks before
                  departure, and hospital coordination in Dhaka.
                </p>

                <ol className="mt-8 space-y-5">
                  {HOW_IT_WORKS_STEPS.map((s) => (
                    <li key={s.num} className="flex items-start gap-4">
                      <span className="serif flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--blue-soft)] text-sm font-semibold text-[var(--blue-ink)]">
                        {s.num}
                      </span>
                      <div>
                        <div className="serif text-lg font-semibold text-[var(--ink)]">
                          {s.title}
                        </div>
                        <p className="text-sm text-[var(--body)]">{s.desc}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="lg:col-span-6">
                <div className="blob-e relative aspect-[4/3] w-full overflow-hidden shadow-[var(--shadow-soft)]">
                  <Image
                    src="/images/inter-district.jpg"
                    alt={`Dhaka to ${district.district} ambulance`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 560px"
                    className="object-cover"
                  />
                </div>
                <div className="pebble mt-6 p-6">
                  <h3 className="serif text-xl font-semibold text-[var(--ink)]">
                    Other district routes from Dhaka
                  </h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {DISTRICT_ROUTES.filter((d) => d.slug !== district.slug).map(
                      (other) => (
                        <Link
                          key={other.slug}
                          href={`/${other.slug}`}
                          className="rounded-full border border-[var(--line)] bg-white px-3.5 py-1.5 text-xs font-medium text-[var(--ink)] transition hover:bg-[var(--tint)] hover:text-[var(--blue-ink)]"
                        >
                          {other.district}
                        </Link>
                      )
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <MohakhaliMapCard />
        <FinalCtaAndCallback source={slug} />
      </>
    );
  }

  notFound();
}
