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

export function getBlogMedia(
  slug: string,
  title: string,
  category: string,
  lang: "en" | "bn" = "bn"
): {
  src: string;
  alt: string;
} {
  if (slug.includes("freezer")) {
    return {
      src: "/images/freezer-van-01793.jpg",
      alt:
        lang === "bn"
          ? `${title} — লাশবাহী ফ্রিজিং গাড়ি ও অ্যাম্বুলেন্স সার্ভিস বিডি ২৪`
          : `${title} — Freezer Van and Ambulance Service BD 24`,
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

  if (lang === "bn") {
    const scopeBn =
      category === "জেলা অ্যাম্বুলেন্স গাইড"
        ? "আন্তঃজেলা জরুরি অ্যাম্বুলেন্স ও ফ্রিজিং ভ্যান সেবা"
        : category === "ঢাকা সিটি অ্যাম্বুলেন্স গাইড"
        ? "ঢাকা সিটি ২৪/৭ জরুরি অ্যাম্বুলেন্স ডিসপ্যাচ"
        : "২৪/৭ জরুরি অ্যাম্বুলেন্স গাইড";
    return {
      src,
      alt: `${title} — ${scopeBn} | অ্যাম্বুলেন্স সার্ভিস বিডি ২৪`,
    };
  }

  return {
    src,
    alt: `${title} — 24/7 ambulance guide by Ambulance Service BD 24`,
  };
}
