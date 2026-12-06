"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

export interface FaqItem {
  readonly q: string;
  readonly a: string;
}

export function FaqAccordion({
  items,
  defaultOpenIndex = 0,
}: {
  items: readonly FaqItem[];
  defaultOpenIndex?: number;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpenIndex);

  return (
    <div className="space-y-3.5">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={item.q}
            className="overflow-hidden rounded-[26px] border border-[var(--line)] bg-white shadow-[0_14px_32px_-20px_rgba(28,40,110,0.16)] transition-shadow hover:shadow-[0_18px_40px_-20px_rgba(28,40,110,0.22)]"
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
            >
              <span className="serif text-lg font-semibold text-[var(--ink)] sm:text-[1.15rem]">
                {item.q}
              </span>
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--blue-soft)] text-[var(--blue-ink)] transition-transform duration-200 ${
                  isOpen ? "rotate-45" : ""
                }`}
              >
                <Plus className="h-4 w-4" />
              </span>
            </button>
            {isOpen && (
              <div className="px-6 pb-5 pt-0 text-[0.98rem] leading-relaxed text-[var(--body)]">
                {item.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
