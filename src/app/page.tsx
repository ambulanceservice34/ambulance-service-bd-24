import { GoogleReviewsSection } from "@/components/GoogleReviewsSection";
import { HomePageClient } from "@/components/HomePageClient";

export default function HomePage() {
  return <HomePageClient reviewsSlot={<GoogleReviewsSection />} />;
}
