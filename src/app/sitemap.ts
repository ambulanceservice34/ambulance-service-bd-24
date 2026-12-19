import type { MetadataRoute } from "next";
import { AMBULANCE_SERVICES, BLOG_GUIDES, DHAKA_AREAS, DISTRICT_ROUTES } from "@/data/site-data";

const BASE = "https://ambulanceservicebd24.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    "",
    "/services",
    "/ambulance-service-areas-dhaka",
    "/about-us",
    "/blog",
    "/contact",
    "/bn",
    "/bn/freezer-ambulance-service",
    "/privacy-policy",
    "/terms",
    "/disclaimer",
  ];

  const servicePages = AMBULANCE_SERVICES.map((s) => `/${s.slug}`);
  const areaPages = DHAKA_AREAS.filter((a) => a.slug).map((a) => `/${a.slug}`);
  const districtPages = DISTRICT_ROUTES.map((d) => `/${d.slug}`);
  const blogPages = BLOG_GUIDES.map((b) => `/blog/${b.slug}`);

  return [...staticPages, ...servicePages, ...areaPages, ...districtPages, ...blogPages].map(
    (path) => ({
      url: `${BASE}${path}`,
      changeFrequency: path === "" ? "daily" : "weekly",
      priority: path === "" ? 1 : 0.8,
    })
  );
}
