import { FALLBACK_REVIEWS, type ReviewItem } from "@/data/site-data";
import { getSupabaseServerClient, isSupabaseConfigured } from "@/lib/supabase";
import { GoogleReviewsClient } from "./GoogleReviewsClient";

async function loadReviews(): Promise<ReviewItem[]> {
  "use cache";
  if (!isSupabaseConfigured()) {
    return FALLBACK_REVIEWS;
  }
  try {
    const supabase = getSupabaseServerClient();
    if (!supabase) return FALLBACK_REVIEWS;
    const { data, error } = await supabase
      .from("reviews")
      .select("id, author_name, area, service_used, rating, body")
      .eq("published", true)
      .order("created_at", { ascending: false })
      .limit(3);

    if (error || !data || data.length === 0) {
      return FALLBACK_REVIEWS;
    }

    return data.map((row) => ({
      id: String(row.id),
      author_name: String(row.author_name),
      area: String(row.area || "Dhaka"),
      service_used: String(row.service_used || "Ambulance Service"),
      rating: Number(row.rating || 5),
      body: String(row.body),
      date_label: "Google Review",
    }));
  } catch {
    return FALLBACK_REVIEWS;
  }
}

export async function GoogleReviewsSection() {
  const reviews = await loadReviews();
  return <GoogleReviewsClient reviews={reviews} />;
}
