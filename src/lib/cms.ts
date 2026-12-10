import { cacheTag } from "next/cache";
import { getSupabaseServerClient, isSupabaseConfigured } from "@/lib/supabase";
import {
  AMBULANCE_SERVICES,
  BLOG_GUIDES,
  FALLBACK_REVIEWS,
  HOMEPAGE_FAQS,
  HOSPITALS,
  type ReviewItem,
} from "@/data/site-data";
import { BN_HOME } from "@/data/translations-bn";
import {
  DEFAULT_CMS_SECTIONS,
  DEFAULT_CMS_SETTINGS,
  type CmsBlogPost,
  type CmsBundle,
  type CmsFaq,
  type CmsHospital,
  type CmsSections,
  type CmsService,
  type CmsSettings,
} from "@/lib/cms-types";

export * from "@/lib/cms-types";

function getFallbackBundle(): CmsBundle {
  return {
    settings: DEFAULT_CMS_SETTINGS,
    services: AMBULANCE_SERVICES.map((s, i) => ({
      id: s.slug,
      slug: s.slug,
      short_label_en: s.shortLabel,
      short_label_bn: BN_HOME.quickLinks[i]?.label || s.shortLabel,
      title_en: s.title,
      title_bn: BN_HOME.services[s.slug]?.title || s.title,
      description_en: s.description,
      description_bn: BN_HOME.services[s.slug]?.desc || s.description,
      bullets_en: s.bullets,
      bullets_bn: BN_HOME.services[s.slug]?.bullets || s.bullets,
      hero_badge: s.heroBadge,
      hero_title: s.heroTitle,
      hero_lead: s.heroLead,
      details_intro: s.detailsIntro,
      equipment_list: s.equipmentList,
      fare_note: s.fareNote,
      image_url: s.image,
      blob_class: s.blobClass,
      sort_order: i + 1,
      published: true,
    })),
    faqs: HOMEPAGE_FAQS.map((f, i) => ({
      id: `faq-${i}`,
      question_en: f.q,
      answer_en: f.a,
      question_bn: BN_HOME.faqs[i]?.q || f.q,
      answer_bn: BN_HOME.faqs[i]?.a || f.a,
      sort_order: i + 1,
      published: true,
    })),
    hospitals: HOSPITALS.map((h, i) => ({
      id: `hosp-${i}`,
      name_en: h.name,
      area_en: h.area,
      name_bn: BN_HOME.hospitals[i]?.name || h.name,
      area_bn: BN_HOME.hospitals[i]?.area || h.area,
      sort_order: i + 1,
      published: true,
    })),
    posts: BLOG_GUIDES.map((g, i) => ({
      id: `post-${i}`,
      slug: g.slug,
      title: g.title,
      lang: g.lang,
      category: g.category,
      read_time: g.readTime,
      excerpt: g.excerpt,
      sections: g.sections,
      published: true,
    })),
    reviews: FALLBACK_REVIEWS,
  };
}

function mergeSections(raw: unknown): CmsSections {
  const s = (raw && typeof raw === "object" ? raw : {}) as Partial<CmsSections>;
  return {
    hero: { ...DEFAULT_CMS_SECTIONS.hero, ...(s.hero || {}) },
    fare: { ...DEFAULT_CMS_SECTIONS.fare, ...(s.fare || {}) },
    freezer_spotlight: {
      ...DEFAULT_CMS_SECTIONS.freezer_spotlight,
      ...(s.freezer_spotlight || {}),
    },
    final_cta: { ...DEFAULT_CMS_SECTIONS.final_cta, ...(s.final_cta || {}) },
  };
}

export async function getCmsData(): Promise<CmsBundle> {
  "use cache";
  cacheTag("cms");

  const fallback = getFallbackBundle();
  if (!isSupabaseConfigured()) return fallback;

  try {
    const supabase = getSupabaseServerClient();
    if (!supabase) return fallback;

    const [settingsRes, servicesRes, faqsRes, hospitalsRes, postsRes, reviewsRes] =
      await Promise.all([
        supabase.from("site_settings").select("*").eq("id", "main").maybeSingle(),
        supabase
          .from("ambulance_services")
          .select("*")
          .eq("published", true)
          .order("sort_order", { ascending: true }),
        supabase
          .from("faqs")
          .select("*")
          .eq("published", true)
          .order("sort_order", { ascending: true }),
        supabase
          .from("hospitals")
          .select("*")
          .eq("published", true)
          .order("sort_order", { ascending: true }),
        supabase
          .from("blog_posts")
          .select("*")
          .eq("published", true)
          .order("created_at", { ascending: false }),
        supabase
          .from("reviews")
          .select("*")
          .eq("published", true)
          .order("created_at", { ascending: false })
          .limit(6),
      ]);

    const settings: CmsSettings = settingsRes.data
      ? {
          ...DEFAULT_CMS_SETTINGS,
          ...settingsRes.data,
          sections: mergeSections(settingsRes.data.sections),
        }
      : fallback.settings;

    const services: CmsService[] =
      servicesRes.data && servicesRes.data.length > 0
        ? (servicesRes.data as CmsService[])
        : fallback.services;

    const faqs: CmsFaq[] =
      faqsRes.data && faqsRes.data.length > 0
        ? (faqsRes.data as CmsFaq[])
        : fallback.faqs;

    const hospitals: CmsHospital[] =
      hospitalsRes.data && hospitalsRes.data.length > 0
        ? (hospitalsRes.data as CmsHospital[])
        : fallback.hospitals;

    const posts: CmsBlogPost[] =
      postsRes.data && postsRes.data.length > 0
        ? (postsRes.data as CmsBlogPost[])
        : fallback.posts;

    const reviews: ReviewItem[] =
      reviewsRes.data && reviewsRes.data.length > 0
        ? reviewsRes.data.map((row) => ({
            id: String(row.id),
            author_name: String(row.author_name),
            area: String(row.area || "Dhaka"),
            service_used: String(row.service_used || "Ambulance Service"),
            rating: Number(row.rating || 5),
            body: String(row.body),
            date_label: "Google Review",
          }))
        : fallback.reviews;

    return { settings, services, faqs, hospitals, posts, reviews };
  } catch (err) {
    console.error("getCmsData fallback:", err);
    return fallback;
  }
}
