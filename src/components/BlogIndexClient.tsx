"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Search } from "lucide-react";
import type { CmsBlogPost } from "@/lib/cms-types";
import { getBlogMedia } from "@/lib/blog-media";

const CATEGORY_TABS = [
  "All Guides",
  "District Ambulance Guide",
  "Dhaka City Ambulance Guide",
  "General & Bangla Guides",
] as const;

export function BlogIndexClient({ posts }: { posts: CmsBlogPost[] }) {
  const [activeCategory, setActiveCategory] = useState<(typeof CATEGORY_TABS)[number]>("All Guides");
  const [query, setQuery] = useState("");

  const counts = useMemo(() => {
    const district = posts.filter((p) => p.category === "District Ambulance Guide").length;
    const dhakaCity = posts.filter((p) => p.category === "Dhaka City Ambulance Guide").length;
    const other = posts.length - district - dhakaCity;
    return { all: posts.length, district, dhakaCity, other };
  }, [posts]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((p) => {
      const catMatch =
        activeCategory === "All Guides"
          ? true
          : activeCategory === "General & Bangla Guides"
          ? p.category !== "District Ambulance Guide" &&
            p.category !== "Dhaka City Ambulance Guide"
          : p.category === activeCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.slug.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      );
    });
  }, [posts, activeCategory, query]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {CATEGORY_TABS.map((tab) => {
            const count =
              tab === "All Guides"
                ? counts.all
                : tab === "District Ambulance Guide"
                ? counts.district
                : tab === "Dhaka City Ambulance Guide"
                ? counts.dhakaCity
                : counts.other;
            const active = activeCategory === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveCategory(tab)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                  active
                    ? "bg-[var(--ink)] text-white"
                    : "border border-[var(--line)] bg-white text-[var(--ink)] hover:border-[var(--blue)]/40 hover:text-[var(--blue-ink)]"
                }`}
              >
                {tab} ({count})
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-80">
          <Search className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-[var(--gray)]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search district or Dhaka area..."
            className="h-10 w-full rounded-full border border-[var(--line)] bg-white pl-10 pr-4 text-sm text-[var(--ink)] outline-none focus:border-[var(--blue)]"
          />
        </div>
      </div>

      <p className="text-sm text-[var(--body)]">
        Showing <strong className="text-[var(--ink)]">{filtered.length}</strong> of{" "}
        <strong className="text-[var(--ink)]">{posts.length}</strong> ambulance guides.
      </p>

      {filtered.length === 0 ? (
        <div className="pebble p-10 text-center text-sm text-[var(--body)]">
          No matching guides found. Try searching another district or Dhaka neighborhood name.
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((guide) => {
            const media = getBlogMedia(guide.slug, guide.title, guide.category);
            return (
              <Link
                key={guide.slug}
                href={`/blog/${guide.slug}`}
                lang={guide.lang}
                className="pebble pebble-lift flex flex-col overflow-hidden"
              >
                <div className="relative aspect-[16/10] w-full bg-[var(--tint)]">
                  <Image
                    src={media.src}
                    alt={media.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 380px"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[var(--blue-ink)]">
                      <span className="rounded-full bg-[var(--blue-soft)] px-3 py-1">
                        {guide.category}
                      </span>
                      <span className="text-[var(--body)]">{guide.read_time}</span>
                    </div>
                    <h3
                      className={`mt-3.5 text-xl font-semibold leading-snug text-[var(--ink)] ${
                        guide.lang === "bn" ? "font-bn" : "serif"
                      }`}
                    >
                      {guide.title}
                    </h3>
                    <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[var(--body)]">
                      {guide.excerpt}
                    </p>
                  </div>
                  <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--blue-ink)]">
                    <span>{guide.lang === "bn" ? "বিস্তারিত পড়ুন" : "Read guide"}</span>
                    <ArrowRight className="h-4 w-4" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
