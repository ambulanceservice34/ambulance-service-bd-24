import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { getCmsData } from "@/lib/cms";
import { getBlogMedia } from "@/lib/blog-media";
import { BookNowCtaButton, CallCtaButton } from "@/components/ActionButtons";

export async function generateStaticParams() {
  const cms = await getCmsData();
  return cms.posts.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cms = await getCmsData();
  const guide = cms.posts.find((g) => g.slug === slug);
  if (!guide) return { title: "Guide Not Found" };
  return {
    title: guide.title,
    description: guide.excerpt,
    alternates: {
      canonical: `/blog/${guide.slug}`,
    },
    openGraph: {
      title: guide.title,
      description: guide.excerpt,
      type: "article",
      url: `https://ambulanceservicebd24.com/blog/${guide.slug}`,
    },
  };
}

function hasBanglaScript(text: string): boolean {
  return /[\u0980-\u09FF]/.test(text);
}

function renderFormattedBody(body: string) {
  const blocks = body
    .split(/\n{2,}/)
    .map((b) => b.trim())
    .filter(Boolean);

  return blocks.map((block, bIdx) => {
    const lines = block
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean);

    const isBulletList = lines.length > 0 && lines.every((l) => /^[-•]\s+/.test(l));
    if (isBulletList) {
      return (
        <ul key={bIdx} className="mt-4 space-y-2.5">
          {lines.map((line, lIdx) => {
            const clean = line.replace(/^[-•]\s+/, "");
            return (
              <li
                key={lIdx}
                lang={hasBanglaScript(clean) ? "bn" : undefined}
                className={`flex items-start gap-2.5 text-base leading-relaxed text-[var(--body)] ${
                  hasBanglaScript(clean) ? "font-bn" : ""
                }`}
              >
                <span className="mt-1.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[var(--blue-soft)] text-[var(--blue-ink)]">
                  <Check className="h-2.5 w-2.5" />
                </span>
                <span>{clean}</span>
              </li>
            );
          })}
        </ul>
      );
    }

    if (lines.length >= 2 && /^Q[:：]/i.test(lines[0])) {
      return (
        <div
          key={bIdx}
          className="mt-4 rounded-2xl border border-[var(--line)] bg-[var(--tint)] p-5"
        >
          <p
            lang={hasBanglaScript(lines[0]) ? "bn" : undefined}
            className={`font-semibold text-[var(--ink)] ${
              hasBanglaScript(lines[0]) ? "font-bn" : ""
            }`}
          >
            {lines[0]}
          </p>
          <p
            lang={hasBanglaScript(lines.slice(1).join(" ")) ? "bn" : undefined}
            className={`mt-2 text-sm leading-relaxed text-[var(--body)] sm:text-base ${
              hasBanglaScript(lines.slice(1).join(" ")) ? "font-bn" : ""
            }`}
          >
            {lines.slice(1).join(" ")}
          </p>
        </div>
      );
    }

    const text = lines.join(" ");
    const isBn = hasBanglaScript(text);
    return (
      <p
        key={bIdx}
        lang={isBn ? "bn" : undefined}
        className={`mt-3 text-base leading-relaxed text-[var(--body)] ${
          isBn ? "font-bn" : ""
        }`}
      >
        {text}
      </p>
    );
  });
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cms = await getCmsData();
  const guide = cms.posts.find((g) => g.slug === slug);
  if (!guide) notFound();

  const media = getBlogMedia(guide.slug, guide.title, guide.category);

  return (
    <article
      lang={guide.lang}
      className="mx-auto max-w-[840px] px-5 py-12 md:px-8 md:py-16"
    >
      <Link
        href="/blog"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--blue-ink)] hover:underline"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>All ambulance guides</span>
      </Link>

      <div className="mt-6 flex flex-wrap items-center gap-3 text-xs font-semibold text-[var(--blue-ink)]">
        <span className="rounded-full bg-[var(--blue-soft)] px-3 py-1">
          {guide.category}
        </span>
        <span className="text-[var(--body)]">{guide.read_time}</span>
      </div>

      <h1
        className={`mt-4 text-3xl font-semibold leading-tight text-[var(--ink)] sm:text-5xl ${
          guide.lang === "bn" ? "font-bn" : ""
        }`}
      >
        {guide.title}
      </h1>
      <p
        className={`mt-4 text-lg leading-relaxed text-[var(--body)] ${
          guide.lang === "bn" ? "font-bn" : ""
        }`}
      >
        {guide.excerpt}
      </p>

      <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-[28px] bg-[var(--tint)] shadow-[var(--shadow-soft)]">
        <Image
          src={media.src}
          alt={media.alt}
          fill
          priority
          sizes="(max-width: 840px) 100vw, 840px"
          className="object-cover"
        />
      </div>

      <div className="mt-10 space-y-9 border-t border-[var(--line)] pt-10">
        {guide.sections.map((sec, idx) => (
          <section key={`${sec.heading}-${idx}`}>
            <h2
              lang={hasBanglaScript(sec.heading) ? "bn" : undefined}
              className={`text-2xl font-semibold text-[var(--ink)] ${
                hasBanglaScript(sec.heading) ? "font-bn" : ""
              }`}
            >
              {sec.heading}
            </h2>
            {renderFormattedBody(sec.body)}
          </section>
        ))}
      </div>

      {/* Helpful Internal Links */}
      <div className="mt-12 rounded-2xl border border-[var(--line)] bg-[var(--tint)] p-6">
        <h2 className="serif text-xl font-semibold text-[var(--ink)]">
          Explore Ambulance Service BD 24 vehicles &amp; booking
        </h2>
        <div className="mt-4 flex flex-wrap gap-2.5">
          {[
            { href: "/icu-ambulance-service-dhaka", label: "ICU Ambulance" },
            { href: "/nicu-ambulance-service-dhaka", label: "NICU Ambulance" },
            { href: "/ac-ambulance-service-dhaka", label: "AC Ambulance" },
            { href: "/freezer-van-ambulance-dhaka", label: "Freezer Van" },
            {
              href: "/inter-district-ambulance-bangladesh",
              label: "Inter-District Ambulance",
            },
            { href: "/services", label: "All Services" },
            { href: "/contact", label: "Contact Dispatch" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-white px-4 py-2 text-xs font-semibold text-[var(--ink)] transition hover:border-[var(--blue)]/40 hover:text-[var(--blue-ink)]"
            >
              <span>{item.label}</span>
              <ArrowRight className="h-3 w-3" />
            </Link>
          ))}
        </div>
      </div>

      <div className="pebble mt-10 p-7 sm:p-9">
        <h2 className="text-2xl font-semibold text-[var(--ink)]">
          Need an ambulance or upfront fare quote?
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[var(--body)] sm:text-base">
          Call our 24/7 Maghbazar, Dhaka dispatch hotline at{" "}
          <strong className="text-[var(--ink)]">
            {cms.settings.phone_display}
          </strong>{" "}
          to confirm vehicle availability and exact fare—including waiting
          time—before dispatch.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <CallCtaButton />
          <BookNowCtaButton />
        </div>
      </div>
    </article>
  );
}
