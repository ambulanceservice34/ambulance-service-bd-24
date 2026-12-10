import { SITE, type ReviewItem } from "@/data/site-data";
import { BN_COMMON, BN_HOME } from "@/data/translations-bn";

export interface CmsSections {
  hero: {
    line1_en: string;
    line2_en: string;
    highlight_en: string;
    lead_bold_en: string;
    lead_rest_en: string;
    note_en: string;
    line1_bn: string;
    line2_bn: string;
    highlight_bn: string;
    lead_bold_bn: string;
    lead_rest_bn: string;
    note_bn: string;
    bg_image: string;
  };
  fare: {
    title1_en: string;
    title2_en: string;
    body_en: string;
    bullets_en: string[];
    title1_bn: string;
    title2_bn: string;
    body_bn: string;
    bullets_bn: string[];
    image_url: string;
  };
  freezer_spotlight: {
    heading_bn: string;
    body_bn: string;
    body_en: string;
    image_url: string;
  };
  final_cta: {
    title1_en: string;
    title2_en: string;
    body_en: string;
    title1_bn: string;
    title2_bn: string;
    body_bn: string;
    nurse_image: string;
    light_image: string;
  };
}

export interface CmsSettings {
  id: string;
  brand_name_en: string;
  brand_name_bn: string;
  tagline_en: string;
  tagline_bn: string;
  phone_display: string;
  phone_raw: string;
  address_en: string;
  address_bn: string;
  short_address_en: string;
  short_address_bn: string;
  plus_code: string;
  hours_en: string;
  hours_bn: string;
  hours_short_en: string;
  hours_short_bn: string;
  google_maps_url: string;
  google_directions_url: string;
  google_reviews_url: string;
  facebook_url: string;
  x_url: string;
  youtube_url: string;
  seo_title: string;
  seo_description: string;
  sections: CmsSections;
}

export interface CmsService {
  id: string;
  slug: string;
  short_label_en: string;
  short_label_bn: string;
  title_en: string;
  title_bn: string;
  description_en: string;
  description_bn: string;
  bullets_en: string[];
  bullets_bn: string[];
  hero_badge: string;
  hero_title: string;
  hero_lead: string;
  details_intro: string;
  equipment_list: string[];
  fare_note: string;
  image_url: string;
  blob_class: string;
  sort_order: number;
  published: boolean;
}

export interface CmsFaq {
  id: string;
  question_en: string;
  answer_en: string;
  question_bn: string;
  answer_bn: string;
  sort_order: number;
  published: boolean;
}

export interface CmsHospital {
  id: string;
  name_en: string;
  area_en: string;
  name_bn: string;
  area_bn: string;
  sort_order: number;
  published: boolean;
}

export interface CmsBlogPost {
  id: string;
  slug: string;
  title: string;
  lang: "en" | "bn";
  category: string;
  read_time: string;
  excerpt: string;
  sections: { heading: string; body: string }[];
  published: boolean;
}

export interface CmsBundle {
  settings: CmsSettings;
  services: CmsService[];
  faqs: CmsFaq[];
  hospitals: CmsHospital[];
  posts: CmsBlogPost[];
  reviews: ReviewItem[];
}

export const DEFAULT_CMS_SECTIONS: CmsSections = {
  hero: {
    line1_en: "24/7 Emergency Ambulance",
    line2_en: "Service",
    highlight_en: "Dhaka",
    lead_bold_en: "Fast ambulance. Fare confirmed first.",
    lead_rest_en:
      "From our base in Maghbazar, Dhaka, we run ICU, NICU, AC and Freezer Van ambulances 24/7, across Dhaka and from Dhaka to every district. Share your pickup location and the patient's condition.",
    note_en: "Tell us where you are. We'll take it from there.",
    line1_bn: BN_HOME.heroLine1,
    line2_bn: BN_HOME.heroLine2Prefix,
    highlight_bn: BN_HOME.heroLine2Highlight,
    lead_bold_bn: BN_HOME.heroLeadBold,
    lead_rest_bn: BN_HOME.heroLeadRest,
    note_bn: BN_HOME.heroNote,
    bg_image: "/images/hero-ambulance.webp",
  },
  fare: {
    title1_en: "The fare is told",
    title2_en: "before we move",
    body_en:
      "Many families in Dhaka have been quoted one price and charged another. We don't work that way. Before we dispatch, the dispatcher tells you the fare, including waiting time and any extra stops. What we agree is what you pay.",
    bullets_en: [
      "Fare told on the call, before dispatch",
      "Waiting time and extra stops included in the quote",
      "No change after the trip",
    ],
    title1_bn: BN_HOME.sec4Title1,
    title2_bn: BN_HOME.sec4Title2,
    body_bn: BN_HOME.sec4Body,
    bullets_bn: [...BN_HOME.sec4Bullets],
    image_url: "/images/fare-hotline-van-01793.jpg",
  },
  freezer_spotlight: {
    heading_bn: "লাশবাহী ফ্রিজিং গাড়ি — সম্মানের সাথে প্রিয়জনকে বাড়ি পৌঁছে দিই",
    body_bn:
      "আপনার শোকে আমরা সমব্যথী। ঢাকা থেকে দেশের যেকোনো জেলায় প্রিয়জনের মরদেহ সম্মানের সাথে পৌঁছে দিতে আমরা ফ্রিজিং গাড়ি পাঠাই। রওনা দেওয়ার আগেই ভাড়া জানিয়ে দিই, অপেক্ষার সময়সহ।",
    body_en:
      "We're sorry for your loss. We take your loved one home with respect, from Dhaka to any district. The fare, including waiting time, is told before we leave.",
    image_url: "/images/freezer-van-01793.jpg",
  },
  final_cta: {
    title1_en: "Need an ambulance",
    title2_en: "now?",
    body_en: "Call and tell us where you are. We send the nearest available ambulance.",
    title1_bn: BN_HOME.sec12Title1,
    title2_bn: BN_HOME.sec12Title2,
    body_bn: BN_HOME.sec12Body,
    nurse_image: "/images/bangladeshi-nurse.jpg",
    light_image: "/images/cta-emergency-light.jpg",
  },
};

export const DEFAULT_CMS_SETTINGS: CmsSettings = {
  id: "main",
  brand_name_en: SITE.name,
  brand_name_bn: "অ্যাম্বুলেন্স সার্ভিস বিডি ২৪",
  tagline_en: SITE.shortTagline,
  tagline_bn: BN_COMMON.shortTagline,
  phone_display: SITE.phoneDisplay,
  phone_raw: "+8801793249305",
  address_en: SITE.address,
  address_bn: BN_COMMON.address,
  short_address_en: SITE.shortAddress,
  short_address_bn: BN_COMMON.shortAddress,
  plus_code: SITE.plusCode,
  hours_en: SITE.hours,
  hours_bn: BN_COMMON.hoursFull,
  hours_short_en: SITE.hoursShort,
  hours_short_bn: BN_COMMON.hoursShort,
  google_maps_url: SITE.googleMapsUrl,
  google_directions_url: SITE.googleDirectionsUrl,
  google_reviews_url: SITE.googleReviewsUrl,
  facebook_url: SITE.social.facebook,
  x_url: SITE.social.x,
  youtube_url: SITE.social.youtube,
  seo_title: "Ambulance Service in Dhaka: 01793-249305 | Ambulance Service BD 24",
  seo_description:
    "Fast 24/7 emergency ambulance service in Dhaka from Maghbazar. ICU, NICU, AC, Freezer Van and Inter-District Ambulance. Fare confirmed first. Call 01793-249305.",
  sections: DEFAULT_CMS_SECTIONS,
};
