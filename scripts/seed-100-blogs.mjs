import fs from "node:fs";
import { createClient } from "@supabase/supabase-js";
import { DISTRICTS_64 } from "./data-districts.mjs";
import { DHAKA_AREAS_36 } from "./data-dhaka-areas.mjs";

const HOTLINE = "01793-249305";

function buildDistrictPost(d, idx) {
  const isDhaka = Boolean(d.isDhakaDistrict);
  const title = isDhaka
    ? "Dhaka District Ambulance Service: 24/7 ICU, NICU, AC and Freezer Van Guide"
    : `Dhaka to ${d.name} Ambulance Service: ICU, NICU, AC and Freezer Van Guide`;

  const excerpt = isDhaka
    ? `24/7 emergency ICU, NICU, AC and Freezer Van ambulance coverage across Dhaka district (Savar, Ashulia, Dhamrai, Keraniganj, Dohar & Nawabganj) with upfront fare confirmation before dispatch. Call ${HOTLINE}.`
    : `24/7 emergency ICU, NICU, AC and Freezer Van ambulance service between Dhaka and ${d.name} (${d.division}) via ${d.route.split(",")[0]}. Upfront fare including waiting time confirmed on the phone at ${HOTLINE}.`;

  const leadVariations = [
    `Families arranging a medical transfer between Dhaka and ${d.name} (${d.division}) need dependable vehicle readiness and clear fare communication before wheels move. From our 24/7 dispatch base in Maghbazar, Dhaka 1217, Ambulance Service BD 24 operates ICU, NICU, AC, and Freezer Van vehicles in both directions — from Dhaka hospitals to ${d.name} and from ${d.name} into Dhaka.`,
    `Whether a patient is being referred from a medical center in ${d.name} (${d.division}) to a specialist unit in Dhaka or returning home after discharge, choosing the right ambulance matters. Ambulance Service BD 24 dispatches fully inspected ICU, NICU, AC, and Freezer Van ambulances round the clock from Maghbazar, Dhaka 1217.`,
    `Coordinating an inter-district transfer across ${d.division} between Dhaka and ${d.name} can feel overwhelming during a medical emergency or bereavement. Our Maghbazar, Dhaka 1217 dispatch desk handles both urgent Dhaka referrals and planned return trips to ${d.name} with upfront fare confirmation on the phone at ${HOTLINE}.`,
  ];

  const introBody = isDhaka
    ? `Covering both metropolitan Dhaka and outer Dhaka District upazilas (Savar, Ashulia, Dhamrai, Keraniganj, Dohar, and Nawabganj), Ambulance Service BD 24 runs 24/7 emergency ICU, NICU, AC, and Freezer Van vehicles from our Maghbazar, Dhaka 1217 base.\n\n${d.routeNotes}\n\nPrimary corridors served: ${d.route}.`
    : `${leadVariations[idx % leadVariations.length]}\n\nPrimary route corridor: ${d.route}.\n\n${d.routeNotes} ${d.specialCareNote}`;

  const vehiclesBody = [
    `Every ${d.name} transfer requires matching the vehicle to the patient's medical stability rather than guessing:`,
    `- ICU Ambulance: Built for critical cardiac, stroke, respiratory, trauma, or ventilator-dependent patients traveling between ${d.name} and Dhaka, equipped with cardiac monitor, oxygen cylinders, suction machine, and ventilator/infusion setup as needed.`,
    `- NICU Ambulance: Dedicated neonatal transport with baby incubator, controlled warmth, and neonatal oxygen support for premature or newborn referrals.`,
    `- AC Ambulance: Comfortable air-conditioned stretcher ambulance with medical oxygen cylinder ready for stable patients, post-surgery discharges, dialysis visits, or specialist appointments.`,
    `- Freezer Van (লাশবাহী ফ্রিজিং গাড়ি): Temperature-controlled mortuary transport providing respectful deceased transfers from Dhaka hospitals or Airport Cargo Village to ${d.name} and surrounding upazilas.`,
  ].join("\n\n");

  const hospitalsList = d.hospitals.map((h) => `- ${h}`).join("\n");
  const pickupsList = d.pickupPoints.map((p) => `- ${p}`).join("\n");

  const hospitalsBody = isDhaka
    ? `Families frequently book pickups or drop-offs involving major hospitals across Dhaka District (listed as common transfer locations, not formal partnerships):\n\n${hospitalsList}\n\nCommon Dhaka District pickup and transfer points include:\n\n${pickupsList}`
    : `Common hospitals in ${d.name} that patients transfer to or from (listed as familiar local medical landmarks and transfer destinations):\n\n${hospitalsList}\n\nWhen shifting patients into Dhaka, common destination hospitals include ${d.dhakaDestinations.join(", ")}. Frequent pickup and drop-off points across ${d.name} include:\n\n${pickupsList}`;

  const fareAndChecklistBody = [
    `Many families worry about unexpected price changes after reaching their destination. At Ambulance Service BD 24, our dispatcher quotes the complete fare on the phone BEFORE dispatching the vehicle—clearly stating waiting time terms, highway/bridge toll handling, and any extra stops up front. Because actual road time depends on traffic, weather, and exact upazila drop-off, we give a realistic dispatch update on the call rather than making artificial time or fixed-price promises.`,
    `Keep these details ready when calling ${HOTLINE} so our Maghbazar dispatch team can quote accurately right away:`,
    `- Exact pickup hospital/ward/gate or home address (plus upazila/union name in ${d.name})`,
    `- Exact destination hospital or village address`,
    `- Patient condition (conscious, oxygen requirement, ventilator/ICU need, newborn/NICU, or Freezer Van)`,
    `- Whether a doctor/nurse escort or extra waiting time at hospital discharge is needed`,
    `- An active mobile number for the attendant meeting the driver at the pickup point`,
  ].join("\n\n");

  const faq1 = isDhaka
    ? `Q: Do you cover outer Dhaka district areas like Savar, Dhamrai, Dohar, and Nawabganj at night?\nA: Yes. Our Maghbazar dispatch desk operates 24 hours a day, 7 days a week for both central Dhaka and outer Dhaka district upazilas.`
    : `Q: Can you pick up a patient from ${d.name} and bring them directly to a Dhaka hospital?\nA: Yes. We handle two-way transfers—both Dhaka to ${d.name} and ${d.name} to Dhaka—for ICU, NICU, AC, and Freezer Van requests. Call ${HOTLINE} with your exact upazila and patient condition for vehicle availability and upfront fare.`;

  const faq2 = `Q: Is the total fare—including waiting time—confirmed before the ambulance moves?\nA: Yes. Before our driver leaves, the dispatcher confirms the full fare on the phone, including waiting-time rules and any intermediate stops you mention, so there are no surprise charges at the end of the trip.`;

  const faq3 = `Q: How should we choose between an AC Ambulance and an ICU Ambulance for ${d.name}?\nA: Choose an AC Ambulance if the patient is stable and only needs comfortable lying transport or basic oxygen. Choose an ICU Ambulance if the patient is coming from an ICU/CCU ward, has unstable vitals, or needs continuous cardiac monitoring or ventilator support. If unsure, tell our dispatcher the doctor's referral note at ${HOTLINE}.`;

  const faqAndBnBody = [
    faq1,
    faq2,
    faq3,
    `বাংলা সারসংক্ষেপ (${d.bnName}): ${d.bnSummary}\nপ্রশ্ন: রওনা দেওয়ার আগেই কি সম্পূর্ণ ভাড়া জানা যাবে?\nউত্তর: হ্যাঁ, ডিসপ্যাচের আগেই ফোনে ওয়েটিং চার্জসহ মোট ভাড়া পরিষ্কারভাবে জানিয়ে দেওয়া হয়। জরুরি প্রয়োজনে সরাসরি কল করুন ${HOTLINE}।`,
  ].join("\n\n");

  return {
    slug: d.slug,
    title,
    lang: "en",
    category: "District Ambulance Guide",
    read_time: "5 min read",
    excerpt,
    published: true,
    sections: [
      {
        heading: isDhaka
          ? "24/7 Coverage Across Dhaka District & Key Corridors"
          : `Dhaka to ${d.name} Ambulance Route & Transfer Overview`,
        body: introBody,
      },
      {
        heading: `Ambulance Types Available for ${d.name} (ICU, NICU, AC & Freezer Van)`,
        body: vehiclesBody,
      },
      {
        heading: `Hospitals & Pickup Locations in ${d.name}`,
        body: hospitalsBody,
      },
      {
        heading: "Upfront Fare Policy & What to Tell the Dispatcher",
        body: fareAndChecklistBody,
      },
      {
        heading: `Frequently Asked Questions & বাংলা গাইড (${d.bnName})`,
        body: faqAndBnBody,
      },
    ],
  };
}

function buildDhakaAreaPost(a, idx) {
  const title = `Ambulance Service in ${a.name}, Dhaka: 24/7 ICU, NICU, AC and Freezer Van`;
  const excerpt = `24/7 emergency ICU, NICU, AC and Freezer Van ambulance service in ${a.name}, Dhaka (${a.zone}). Fast dispatch from Maghbazar with upfront fare confirmation before moving. Call ${HOTLINE}.`;

  const introStyles = [
    `When a sudden medical emergency happens in ${a.name}, Dhaka, every minute spent searching for a reliable vehicle feels stressful. Dispatched from our central Maghbazar, Dhaka 1217 base, Ambulance Service BD 24 provides 24/7 ICU, NICU, AC, and Freezer Van services across ${a.zone}.`,
    `Residents, offices, and hospital attendants in ${a.name} rely on calm, fast dispatch with zero fare surprises. Ambulance Service BD 24 operates round-the-clock ICU, NICU, AC, and Freezer Van transfers across ${a.zone} directly from Maghbazar, Dhaka 1217.`,
    `Whether you need an urgent hospital shift from ${a.name}, an inter-hospital ICU transfer, or a quiet discharge back home, Ambulance Service BD 24 serves ${a.zone} 24/7. Call ${HOTLINE} to hear the exact fare before dispatch.`,
  ];

  const introBody = `${introStyles[idx % introStyles.length]}\n\nKey roads and access corridors: ${a.majorRoads}.\n\n${a.trafficNote}`;

  const vehiclesBody = [
    `Choose the right ambulance for your ${a.name} transfer—or ask our dispatcher at ${HOTLINE} to guide you based on the doctor's advice:`,
    `- ICU Ambulance: Equipped with cardiac monitor, medical oxygen, suction, and ventilator/life-support setup for critical patients shifting to or from emergency and ICU wards.`,
    `- NICU Ambulance: Specialized newborn incubator transport for premature or critical infants needing warm, monitored transit between maternity clinics and neonatal ICUs.`,
    `- AC Ambulance: Clean, air-conditioned stretcher van with oxygen support for hospital admissions, diagnostic tests, dialysis visits, and post-operative home discharges.`,
    `- Freezer Van (লাশবাহী ফ্রিজিং গাড়ি): Refrigerated mortuary vehicle for dignified deceased transport within Dhaka or from ${a.name} to any of the 64 districts across Bangladesh.`,
  ].join("\n\n");

  const hospBullets = a.nearbyHospitals.map((h) => `- ${h}`).join("\n");
  const localBody = [
    `Common nearby hospitals that families in ${a.name} frequently transfer to or from (listed as local healthcare destinations, without implying formal hospital partnerships):`,
    hospBullets,
    `Typical transfer needs in ${a.name}: ${a.transferScenarios}`,
    `Local Pickup Tip for ${a.name}: ${a.pickupTips}`,
  ].join("\n\n");

  const fareChecklistBody = [
    `We confirm your fare on the phone before dispatching any vehicle to ${a.name}. Your quote clearly explains waiting time and any extra stops (such as picking up discharge papers or stopping at a diagnostic center) so you never face sudden add-on charges after the ride. Because Dhaka traffic changes rapidly by hour, our dispatcher gives an honest live ETA on the call rather than unrealistic guarantees.`,
    `What to share when calling ${HOTLINE} from ${a.name}:`,
    `- Exact Road/Lane, Sector or Block, House number, and nearest well-known landmark in ${a.name}`,
    `- Floor number, lift availability, and whether the lane is narrow for large ICU vans`,
    `- Patient condition and whether ICU, NICU, AC, or Freezer Van is needed`,
    `- Destination hospital name (or district destination if leaving Dhaka)`,
    `- Attendant's phone number for gate coordination upon arrival`,
  ].join("\n\n");

  const faq1 = `Q: How fast can an ambulance reach ${a.name}, Dhaka?\nA: Arrival depends on live Dhaka traffic and vehicle position at the moment you call. Our Maghbazar dispatcher checks the nearest available ICU, NICU, AC, or Freezer Van and tells you a realistic ETA before confirming dispatch.`;

  const faq2 = `Q: Can you transfer a patient directly from ${a.name} to another district outside Dhaka?\nA: Yes. We regularly pick up patients or deceased loved ones from homes and hospitals in ${a.name} and travel directly to any of the 64 districts of Bangladesh, with the full fare agreed before departure.`;

  const faq3 = `Q: Do you confirm the fare including waiting time before sending the ambulance?\nA: Yes. Call ${HOTLINE} and our dispatcher will state the exact fare—including waiting-time terms—before our driver moves.`;

  const faqBnBody = [
    faq1,
    faq2,
    faq3,
    `বাংলা সারসংক্ষেপ (${a.bnName}): ${a.bnSummary}\nপ্রশ্ন: ${a.bnName} থেকে কি রাতের বেলাও জরুরি অ্যাম্বুলেন্স পাওয়া যাবে?\nউত্তর: হ্যাঁ, আমাদের মগবাজার ডিসপ্যাচ ডেস্ক দিনরাত ২৪ ঘণ্টা খোলা থাকে। ভাড়া জেনে দ্রুত বুক করতে কল করুন ${HOTLINE}।`,
  ].join("\n\n");

  return {
    slug: a.slug,
    title,
    lang: "en",
    category: "Dhaka City Ambulance Guide",
    read_time: "4 min read",
    excerpt,
    published: true,
    sections: [
      {
        heading: `24/7 Emergency Ambulance Coverage in ${a.name}, Dhaka`,
        body: introBody,
      },
      {
        heading: `ICU, NICU, AC & Freezer Van Options in ${a.name}`,
        body: vehiclesBody,
      },
      {
        heading: `Nearby Hospitals & Local Pickup Tips for ${a.name}`,
        body: localBody,
      },
      {
        heading: "Transparent Upfront Fare & Dispatcher Checklist",
        body: fareChecklistBody,
      },
      {
        heading: `Frequently Asked Questions & বাংলা গাইড (${a.bnName})`,
        body: faqBnBody,
      },
    ],
  };
}

async function main() {
  if (DISTRICTS_64.length !== 64) {
    throw new Error(`Expected 64 districts, got ${DISTRICTS_64.length}`);
  }
  if (DHAKA_AREAS_36.length !== 36) {
    throw new Error(`Expected 36 Dhaka areas, got ${DHAKA_AREAS_36.length}`);
  }

  const districtPosts = DISTRICTS_64.map(buildDistrictPost);
  const areaPosts = DHAKA_AREAS_36.map(buildDhakaAreaPost);
  const all100 = [...districtPosts, ...areaPosts];

  // Validate 100 unique slugs
  const slugSet = new Set(all100.map((p) => p.slug));
  if (slugSet.size !== 100) {
    throw new Error(`Duplicate slug detected! Expected 100 unique slugs, got ${slugSet.size}`);
  }

  // Ensure no WhatsApp or Air Ambulance mentions crept in
  for (const post of all100) {
    const serialized = JSON.stringify(post).toLowerCase();
    if (serialized.includes("whatsapp") || serialized.includes("air ambulance")) {
      throw new Error(`Forbidden service/channel found in post: ${post.slug}`);
    }
  }

  // Load .env.local
  const env = Object.fromEntries(
    fs
      .readFileSync(".env.local", "utf8")
      .split(/\r?\n/)
      .filter((l) => l && !l.startsWith("#") && l.includes("="))
      .map((l) => {
        const i = l.indexOf("=");
        return [l.slice(0, i).trim(), l.slice(i + 1).trim().replace(/^"|"$/g, "")];
      })
  );

  const supabase = createClient(
    env.NEXT_PUBLIC_SUPABASE_URL,
    env.SUPABASE_SERVICE_ROLE_KEY,
    { auth: { persistSession: false } }
  );

  // Check existing posts before seeding
  const { data: beforeRows, error: beforeErr } = await supabase
    .from("blog_posts")
    .select("slug");
  if (beforeErr) throw beforeErr;

  const existingSlugs = new Set((beforeRows || []).map((r) => r.slug));
  const preservedExisting = [...existingSlugs].filter((s) => !slugSet.has(s));
  const toInsertNew = all100.filter((p) => !existingSlugs.has(p.slug));
  const toUpdateExisting = all100.filter((p) => existingSlugs.has(p.slug));

  console.log("BEFORE_TOTAL:", existingSlugs.size);
  console.log("PRESERVED_ORIGINAL_SLUGS:", preservedExisting);
  console.log("NEW_POSTS_TO_INSERT:", toInsertNew.length);
  console.log("EXISTING_SEED_POSTS_TO_UPDATE:", toUpdateExisting.length);

  // Batch upsert in chunks of 25 for safety
  const nowIso = new Date().toISOString();
  let upserted = 0;
  for (let i = 0; i < all100.length; i += 25) {
    const chunk = all100.slice(i, i + 25).map((p) => ({
      ...p,
      updated_at: nowIso,
    }));
    const { error } = await supabase
      .from("blog_posts")
      .upsert(chunk, { onConflict: "slug" });
    if (error) {
      throw new Error(`Upsert failed at batch ${i}: ${error.message}`);
    }
    upserted += chunk.length;
  }

  // Verify final counts
  const { data: afterRows, error: afterErr } = await supabase
    .from("blog_posts")
    .select("slug, category, published");
  if (afterErr) throw afterErr;

  const totalCount = afterRows.length;
  const publishedCount = afterRows.filter((r) => r.published).length;
  const districtCount = afterRows.filter((r) => r.category === "District Ambulance Guide").length;
  const dhakaCityCount = afterRows.filter((r) => r.category === "Dhaka City Ambulance Guide").length;
  const otherCount = totalCount - districtCount - dhakaCityCount;

  console.log("=== SEED COMPLETE ===");
  console.log("UPSERTED_COUNT:", upserted);
  console.log("NEWLY_INSERTED_COUNT:", toInsertNew.length);
  console.log("TOTAL_POSTS_IN_DB:", totalCount);
  console.log("TOTAL_PUBLISHED_IN_DB:", publishedCount);
  console.log("DISTRICT_POSTS:", districtCount);
  console.log("DHAKA_CITY_POSTS:", dhakaCityCount);
  console.log("PRESERVED_ORIGINAL_POSTS:", otherCount);
}

main().catch((err) => {
  console.error("SEED_ERROR:", err);
  process.exit(1);
});
