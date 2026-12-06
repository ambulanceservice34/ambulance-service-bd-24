"use client";

import { ArrowRight, Star } from "lucide-react";
import { SITE, type ReviewItem } from "@/data/site-data";
import { BN_HOME } from "@/data/translations-bn";
import { useLanguage } from "@/context/LanguageContext";

export function GoogleReviewsClient({ reviews }: { reviews: ReviewItem[] }) {
  const { isBn } = useLanguage();
  const displayReviews = isBn ? BN_HOME.reviews : reviews;

  return (
    <section
      className="bg-[var(--page)] py-16 md:py-24"
      aria-label="Google reviews"
    >
      <div className="mx-auto max-w-[1240px] px-5 md:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="eyebrow-warm">
              {isBn ? BN_HOME.sec8Eyebrow : "Kind words"}
            </span>
            <h2 className="mt-3 text-4xl font-semibold leading-[1.04] text-[var(--ink)] sm:text-5xl md:text-[3.5rem]">
              {isBn ? BN_HOME.sec8Title1 : "What families"}{" "}
              <em className="font-normal italic text-[var(--blue)]">
                {isBn ? BN_HOME.sec8Title2 : "told Google"}
              </em>
            </h2>
          </div>

          <a
            href={SITE.googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--blue-ink)] underline decoration-[var(--blue)]/40 underline-offset-4 hover:text-[var(--blue)]"
          >
            <span>
              {isBn ? BN_HOME.sec8Link : "Read all our reviews on Google"}
            </span>
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {displayReviews.map((rev, idx) => (
            <article
              key={rev.id}
              className={`pebble pebble-lift flex flex-col justify-between p-7 ${
                idx === 1 ? "md:translate-y-4" : ""
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div
                    className="flex items-center gap-0.5 text-amber-500"
                    aria-label={`${rev.rating} out of 5 stars`}
                  >
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 fill-amber-400 text-amber-400"
                      />
                    ))}
                  </div>
                  <span className="rounded-full bg-[var(--blue-soft)] px-3 py-1 text-xs font-medium text-[var(--blue-ink)]">
                    {rev.service_used}
                  </span>
                </div>

                <p className="mt-5 text-[0.98rem] leading-relaxed text-[var(--body)]">
                  &ldquo;{rev.body}&rdquo;
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[var(--line)] pt-4">
                <div>
                  <div className="serif text-base font-semibold text-[var(--ink)]">
                    {rev.author_name}
                  </div>
                  <div className="text-xs text-[var(--body)]">{rev.area}</div>
                </div>
                <span className="text-xs font-medium text-[var(--gray)]">
                  {rev.date_label}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
