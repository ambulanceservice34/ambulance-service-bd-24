import type { MetadataRoute } from "next";
import { DHAKA_AREAS, DISTRICT_ROUTES } from "@/data/site-data";
import { getCmsData } from "@/lib/cms";

const BASE = "https://ambulanceservicebd24.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const cms = await getCmsData();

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

  const servicePages = cms.services.map((s) => `/${s.slug}`);
  const areaPages = DHAKA_AREAS.filter((a) => a.slug).map((a) => `/${a.slug}`);
  const districtPages = DISTRICT_ROUTES.map((d) => `/${d.slug}`);
  const blogPages = cms.posts.map((b) => `/blog/${b.slug}`);

  const uniquePaths = Array.from(
    new Set([
      ...staticPages,
      ...servicePages,
      ...areaPages,
      ...districtPages,
      ...blogPages,
    ])
  );

  return uniquePaths.map((path) => ({
    url: `${BASE}${path}`,
    changeFrequency: path === "" ? "daily" : "weekly",
    priority: path === "" ? 1 : path.startsWith("/blog/") ? 0.75 : 0.85,
  }));
}
