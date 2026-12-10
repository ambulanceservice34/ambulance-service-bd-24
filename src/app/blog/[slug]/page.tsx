import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getCmsData } from "@/lib/cms";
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
  };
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

  return (
    <article
      lang={guide.lang}
      className="mx-auto max-w-[820px] px-5 py-14 md:px-8 md:py-20"
    >
      <Link
        href="/blog"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--blue-ink)] hover:underline"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>All ambulance guides</span>
      </Link>

      <div className="mt-6 flex items-center gap-3 text-xs font-semibold text-[var(--blue-ink)]">
        <span className="rounded-full bg-[var(--blue-soft)] px-3 py-1">
          {guide.category}
        </span>
        <span className="text-[var(--body)]">{guide.read_time}</span>
      </div>

      <h1 className="mt-4 text-3xl font-semibold leading-tight text-[var(--ink)] sm:text-5xl">
        {guide.title}
      </h1>
      <p className="mt-4 text-lg leading-relaxed text-[var(--body)]">
        {guide.excerpt}
      </p>

      <div className="mt-10 space-y-8 border-t border-[var(--line)] pt-10">
        {guide.sections.map((sec) => (
          <section key={sec.heading}>
            <h2 className="text-2xl font-semibold text-[var(--ink)]">
              {sec.heading}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[var(--body)]">
              {sec.body}
            </p>
          </section>
        ))}
      </div>

      <div className="pebble mt-12 p-7 sm:p-9">
        <h2 className="text-2xl font-semibold text-[var(--ink)]">
          Need an ambulance or fare quote?
        </h2>
        <p className="mt-2 text-sm text-[var(--body)]">
          Call our 24/7 dispatch hotline at {cms.settings.phone_display} for an
          immediate fare quote.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <CallCtaButton />
          <BookNowCtaButton />
        </div>
      </div>
    </article>
  );
}
