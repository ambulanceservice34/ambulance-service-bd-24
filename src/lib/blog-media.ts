const MEDIA_LIBRARY_BLOG_IMAGES = [
  "/images/inter-district.jpg",
  "/images/icu-ambulance.jpg",
  "/images/ac-ambulance.jpg",
  "/images/nicu-ambulance.jpg",
  "/images/freezer-van-01793.jpg",
  "/images/fare-hotline-van-01793.jpg",
  "/images/hero-ambulance.webp",
  "/images/dispatch-night.jpg",
] as const;

function hashSlug(slug: string): number {
  let h = 0;
  for (let i = 0; i < slug.length; i++) {
    h = (h * 31 + slug.charCodeAt(i)) >>> 0;
  }
  return h;
}

export function getBlogMedia(slug: string, title: string, category: string): {
  src: string;
  alt: string;
} {
  if (slug.includes("freezer")) {
    return {
      src: "/images/freezer-van-01793.jpg",
      alt: `${title} — Freezer Van and Ambulance Service BD 24`,
    };
  }
  if (slug.includes("icu-vs-ac")) {
    return {
      src: "/images/icu-ambulance.jpg",
      alt: `${title} — ICU and AC Ambulance Service BD 24`,
    };
  }
  if (slug.includes("fare-guide")) {
    return {
      src: "/images/fare-hotline-van-01793.jpg",
      alt: `${title} — Transparent Fare Ambulance Service BD 24`,
    };
  }

  const idx = hashSlug(slug) % MEDIA_LIBRARY_BLOG_IMAGES.length;
  const src = MEDIA_LIBRARY_BLOG_IMAGES[idx];
  const scope =
    category === "District Ambulance Guide"
      ? "inter-district ambulance transfer"
      : category === "Dhaka City Ambulance Guide"
      ? "Dhaka city emergency ambulance dispatch"
      : "24/7 ambulance guide";

  return {
    src,
    alt: `${title} — ${scope} by Ambulance Service BD 24`,
  };
}
