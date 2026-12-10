import { getCmsData } from "@/lib/cms";
import { GoogleReviewsClient } from "./GoogleReviewsClient";

export async function GoogleReviewsSection() {
  const cms = await getCmsData();
  return <GoogleReviewsClient reviews={cms.reviews} />;
}
