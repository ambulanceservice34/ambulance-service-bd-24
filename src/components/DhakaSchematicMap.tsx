"use client";

import { useState } from "react";
import { ArrowRight, Layers, MapPin } from "lucide-react";
import { SITE } from "@/data/site-data";
import { useLanguage } from "@/context/LanguageContext";

export function DhakaSchematicMap() {
  const { isBn } = useLanguage();
  const [mapType, setMapType] = useState<"k" | "m">("k"); // "k" = Satellite View, "m" = Standard Map

  const embedUrl = `https://maps.google.com/maps?q=23.7494,90.4031&t=${mapType}&z=14&ie=UTF8&iwloc=&output=embed`;

  return (
    <div className="flex flex-col">
      <div className="blob-d relative aspect-[4/4.3] w-full overflow-hidden border border-[var(--line)] bg-[#0f172a] shadow-[var(--shadow-soft)]">
        {/* Live Google Maps Satellite View */}
        <iframe
          key={mapType}
          title="Maghbazar, Dhaka — Satellite View"
          src={embedUrl}
          className="h-full w-full border-0"
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
        />

        {/* Floating Top-Left Dispatch Base Pill */}
        <div className="pointer-events-none absolute left-4 top-4 z-10 inline-flex items-center gap-2 rounded-full border border-white/25 bg-[var(--ink)]/80 px-3.5 py-1.5 text-xs font-medium text-white shadow-md backdrop-blur-md">
          <MapPin className="h-3.5 w-3.5 text-[#ff5a5f]" />
          <span>
            {isBn ? "মগবাজার · ডিসপ্যাচ বেস" : "Maghbazar · Dispatch base"}
          </span>
        </div>

        {/* Floating Bottom-Left Satellite / Map Switcher */}
        <div className="absolute bottom-4 left-4 z-10 inline-flex items-center gap-1 rounded-full border border-white/25 bg-[var(--ink)]/80 p-1 text-xs font-semibold text-white shadow-md backdrop-blur-md">
          <button
            type="button"
            onClick={() => setMapType("k")}
            className={`inline-flex items-center gap-1 rounded-full px-3 py-1 transition ${
              mapType === "k"
                ? "bg-white text-[var(--ink)] shadow-sm"
                : "text-white/80 hover:text-white"
            }`}
          >
            <Layers className="h-3 w-3" />
            <span>{isBn ? "স্যাটেলাইট" : "Satellite"}</span>
          </button>
          <button
            type="button"
            onClick={() => setMapType("m")}
            className={`rounded-full px-3 py-1 transition ${
              mapType === "m"
                ? "bg-white text-[var(--ink)] shadow-sm"
                : "text-white/80 hover:text-white"
            }`}
          >
            {isBn ? "ম্যাপ" : "Map"}
          </button>
        </div>
      </div>

      <div className="mt-4 flex flex-col items-start gap-1.5 px-1 text-xs sm:flex-row sm:items-center sm:justify-between sm:gap-4">
        <span className="italic text-[var(--body)]">
          {isBn
            ? "লাইভ স্যাটেলাইট ভিউ · মগবাজার, ঢাকা"
            : "Live satellite view · Maghbazar, Dhaka"}
        </span>
        <a
          href={SITE.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-medium text-[var(--blue-ink)] underline decoration-[var(--blue)]/40 underline-offset-4 hover:text-[var(--blue)]"
        >
          <span>{isBn ? "গুগল ম্যাপে দেখুন" : "Find us on Google Maps"}</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  );
}
