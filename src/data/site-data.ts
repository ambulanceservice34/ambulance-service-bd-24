export const SITE = {
  name: "Ambulance Service BD 24",
  tagline: "Committed To Saving Lives",
  shortTagline: "Fast ambulance. Fare confirmed first.",
  phoneDisplay: "01793-249305",
  phoneHref: "tel:+8801793249305",
  address: "Maghbazar, Dhaka 1217, Bangladesh",
  shortAddress: "Maghbazar, Dhaka 1217",
  plusCode: "QC23+6G Dhaka",
  hours: "Open 24 hours, 7 days a week",
  hoursShort: "Open 24 hours, 7 days",
  googleReviewsUrl:
    "https://search.google.com/local/reviews?placeid=ChIJ4RUtzdyTfYcR3KkqAqu2f3E",
  googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Maghbazar+Dhaka+1217+Bangladesh",
  googleDirectionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=Maghbazar,+Dhaka+1217,+Bangladesh",
  social: {
    facebook: "https://www.facebook.com/AmbulanceBD24Service",
    x: "https://x.com/BdAmbulance",
    youtube: "https://www.youtube.com/@ambulancebd24",
  },
} as const;

export interface AmbulanceService {
  slug: string;
  shortLabel: string;
  title: string;
  navLabel: string;
  footerLabel: string;
  heroBadge: string;
  heroTitle: string;
  heroLead: string;
  description: string;
  bullets: string[];
  image: string;
  imageAlt: string;
  blobClass: string;
  checklistTitle: string;
  checklist: string[];
  detailsIntro: string;
  equipmentList: string[];
  fareNote: string;
  faqs: { q: string; a: string }[];
  banglaLink?: string;
}

export const AMBULANCE_SERVICES: AmbulanceService[] = [
  {
    slug: "icu-ambulance-service-dhaka",
    shortLabel: "ICU",
    title: "ICU Ambulance",
    navLabel: "ICU Ambulance",
    footerLabel: "ICU ambulance in Dhaka",
    heroBadge: "Critical care · 24/7",
    heroTitle: "ICU ambulance service in Dhaka, 24/7",
    heroLead:
      "Doctor advised an ICU transfer? Tell us the patient's condition, pickup point and destination hospital. We match the right life-support ambulance and tell you the fare before we dispatch.",
    description:
      "Doctor advised an ICU transfer? Tell us the patient's condition. We match the vehicle and tell you the fare first. Crew depends on the case — ask the dispatcher.",
    bullets: [
      "Heart attack or cardiac arrest",
      "Stroke",
      "Severe breathing difficulty",
      "Critical-care hospital transfers",
    ],
    image: "/images/icu-ambulance.jpg",
    imageAlt: "ICU CCU Life Support Ambulance in Dhaka",
    blobClass: "blob-a",
    checklistTitle: "Before you call for an ICU transfer",
    checklist: [
      "Share the patient's current condition and doctor's advice",
      "Tell us whether oxygen, ventilator or monitor support is needed",
      "Confirm the pickup hospital or home and destination hospital",
    ],
    detailsIntro:
      "Our ICU and CCU ambulances are positioned across central Dhaka from our Maghbazar dispatch base for urgent critical-care transfers within Dhaka and to or from any district.",
    equipmentList: [
      "Central oxygen cylinder system with flow meter",
      "Cardiac patient monitor (ECG, SpO2, NIBP)",
      "Portable ventilator support (confirm availability on the call)",
      "Suction unit, syringe/infusion pump setup and stretcher",
      "Medical attendant or doctor on request depending on the case",
    ],
    fareNote:
      "ICU ambulance fare depends on the equipment required, distance, and whether an attendant or doctor accompanies the transfer. We confirm the full amount before dispatching.",
    faqs: [
      {
        q: "Does the ICU ambulance include a doctor or nurse?",
        a: "Crew depends on the case. Tell the dispatcher what the doctor recommended so we can arrange an attendant or medical crew and confirm the exact fare beforehand.",
      },
      {
        q: "How quickly can an ICU ambulance reach central Dhaka?",
        a: "Around 10 to 20 minutes in central Dhaka depending on traffic and equipment readiness. The dispatcher gives you a clear ETA on the call.",
      },
      {
        q: "Can an ICU ambulance travel outside Dhaka?",
        a: "Yes. We run inter-district ICU transfers from Dhaka to any district hospital and back to Dhaka.",
      },
    ],
  },
  {
    slug: "nicu-ambulance-service-dhaka",
    shortLabel: "NICU",
    title: "NICU Ambulance",
    navLabel: "NICU Ambulance",
    footerLabel: "NICU ambulance for newborns",
    heroBadge: "Newborn care · 24/7",
    heroTitle: "NICU ambulance service in Dhaka for newborns",
    heroLead:
      "Your baby needs a NICU bed at another hospital? We guide you step by step, match the right newborn-ready vehicle, and confirm the fare before dispatch.",
    description:
      "Your baby needs a NICU at another hospital? We guide you step by step and tell you the fare first.",
    bullets: [
      "Newborn transfer to a NICU bed",
      "Referral to a specialist NICU",
      "District hospital to Dhaka",
      "Back to a hospital nearer home",
    ],
    image: "/images/nicu-ambulance.jpg",
    imageAlt: "NICU Ambulance for newborn transfers in Dhaka",
    blobClass: "blob-b",
    checklistTitle: "What helps us dispatch faster",
    checklist: [
      "Baby's age/weight and the hospital's referral note",
      "Whether an incubator or continuous oxygen is required",
      "Current hospital ward and receiving NICU hospital name",
    ],
    detailsIntro:
      "Moving a newborn requires gentle handling, steady temperature, and clear coordination between the discharging and receiving hospitals. Call our 24/7 hotline and our dispatcher will walk you through every step.",
    equipmentList: [
      "Transport incubator / baby warmer arrangement (confirm on call)",
      "Pediatric oxygen supply with gentle flow control",
      "Smooth-ride air-conditioned ambulance cabin",
      "Space for parents or attending medical staff",
    ],
    fareNote:
      "NICU transfer fares depend on incubator/equipment needs and trip distance. Every cost — including hospital waiting time — is confirmed clearly before the vehicle moves.",
    faqs: [
      {
        q: "Do I need to confirm the receiving NICU bed first?",
        a: "It helps to know the target hospital, though you can call us while your family confirms the NICU bed so we can get the vehicle ready.",
      },
      {
        q: "Can parents ride inside the NICU ambulance?",
        a: "Yes, there is comfortable seating for a parent or family member alongside the baby.",
      },
    ],
  },
  {
    slug: "ac-ambulance-service",
    shortLabel: "AC",
    title: "AC Ambulance",
    navLabel: "AC Ambulance",
    footerLabel: "AC ambulance in Dhaka",
    heroBadge: "Comfortable transport · 24/7",
    heroTitle: "AC ambulance service in Dhaka, 24/7",
    heroLead:
      "Comfortable, clean air-conditioned ambulance transport for stable patients who do not need advanced life-support equipment on the way. Fare confirmed first.",
    description:
      "Comfortable transport for stable patients who do not need advanced equipment on the way.",
    bullets: [
      "Home to hospital",
      "After surgery",
      "Routine hospital visits",
      "Long-distance transfers",
    ],
    image: "/images/ac-ambulance.jpg",
    imageAlt: "AC Ambulance service in Dhaka",
    blobClass: "blob-c",
    checklistTitle: "Book an AC ambulance in 3 steps",
    checklist: [
      "Share pickup address or nearby landmark and destination",
      "Let us know if you need a stretcher, wheelchair or basic oxygen",
      "Hear the exact fare and ETA before we send the vehicle",
    ],
    detailsIntro:
      "Ideal for hospital admissions, post-surgery discharges, dialysis or chemotherapy visits, and comfortable journeys across Dhaka or to your home district.",
    equipmentList: [
      "Dual-zone air conditioning for Dhaka heat and traffic",
      "Clean folding stretcher and padded patient bed",
      "Basic oxygen cylinder available on request",
      "Seating for family attendants inside the cabin",
    ],
    fareNote:
      "AC ambulance fares inside Dhaka and to districts are fixed upfront before dispatch, including any agreed waiting time or extra stop.",
    faqs: [
      {
        q: "Can I book an AC ambulance ahead of hospital discharge?",
        a: "Yes. Call 01793-249305 or leave a callback request with your discharge time and destination, and we will confirm the fare and schedule the vehicle.",
      },
      {
        q: "Is oxygen available in an AC ambulance?",
        a: "Basic oxygen can be carried on request. Just tell the dispatcher when you call.",
      },
    ],
  },
  {
    slug: "freezer-ambulance-service",
    shortLabel: "Freezer Van",
    title: "Freezer Van",
    navLabel: "Freezer Van",
    footerLabel: "Freezer van (লাশবাহী ফ্রিজিং গাড়ি)",
    heroBadge: "Dignified care · 24/7",
    heroTitle: "Freezer van service in Dhaka, to any district",
    heroLead:
      "Taking your loved one home with respect — within Dhaka or from Dhaka to any district in Bangladesh. The fare, including waiting time, is confirmed before we leave.",
    description:
      "Taking your loved one home with respect — fare confirmed first.",
    bullets: [
      "Hospital to home",
      "To the funeral",
      "Long trips to the home district",
    ],
    image: "/images/freezer-van-01793.jpg",
    imageAlt: "Freezer Van (লাশবাহী ফ্রিজিং গাড়ি) in Dhaka",
    blobClass: "blob-d",
    checklistTitle: "How we help during a difficult time",
    checklist: [
      "Tell us the hospital or home address and final destination",
      "Mention if you need waiting time at home or for janaza",
      "We confirm the total fare upfront with zero surprise charges",
    ],
    detailsIntro:
      "We are sorry for your loss. Our freezing vans (লাশবাহী ফ্রিজিং গাড়ি) keep the chamber reliably cooled for short city trips, overnight waiting, or long journeys to any of Bangladesh's 64 districts.",
    equipmentList: [
      "Dedicated temperature-controlled freezing chamber",
      "Clean stainless-steel carrier tray handled with dignity",
      "Backup power / continuous cooling during long journeys",
      "Experienced, respectful drivers familiar with all district routes",
    ],
    fareNote:
      "We always state the complete freezer van fare — including any home waiting hours or return stops — before the van leaves our Maghbazar base.",
    faqs: [
      {
        q: "Can the freezer van wait at our home overnight before the funeral?",
        a: "Yes. Let the dispatcher know how many hours of waiting you need so we include it transparently in your upfront quote.",
      },
      {
        q: "Do you send freezer vans from Dhaka to distant districts?",
        a: "Yes, we operate from Dhaka to all 64 districts across Bangladesh, day or night.",
      },
    ],
    banglaLink: "/bn/freezer-ambulance-service",
  },
  {
    slug: "inter-district-ambulance-service",
    shortLabel: "Inter-District",
    title: "Inter-District Ambulance",
    navLabel: "Inter-District Ambulance",
    footerLabel: "Dhaka to district ambulance",
    heroBadge: "All 64 districts · 24/7",
    heroTitle: "Ambulance from Dhaka to any district, 24/7",
    heroLead:
      "Dhaka to any district and back, in AC, ICU, NICU or Freezer Van. Tell us the pickup point and destination — we confirm the complete fare before we dispatch.",
    description:
      "Dhaka to any district and back, in AC, ICU or Freezer Van. We tell you the fare before we dispatch.",
    bullets: [
      "Dhaka to Chattogram, Sylhet, Khulna, Rajshahi & Barisal",
      "Choice of AC, ICU, NICU or Freezer Van",
      "Highway-experienced drivers, day or night",
      "Complete fare agreed before departure",
    ],
    image: "/images/inter-district.jpg",
    imageAlt: "Inter-District Ambulance for Dhaka to district trips",
    blobClass: "blob-e",
    checklistTitle: "Planning a district transfer",
    checklist: [
      "Share your Dhaka pickup point and destination district/upazila",
      "Tell us the patient's condition so we choose AC, ICU or Freezer Van",
      "Confirm tolls, waiting time and exact total fare before we move",
    ],
    detailsIntro:
      "Whether transferring a patient from a district hospital into Dhaka for specialist treatment, returning home after discharge, or taking a loved one to their village home, our inter-district fleet runs 24 hours a day.",
    equipmentList: [
      "AC, ICU, NICU and Freezer Van options for long highway trips",
      "Verified spare oxygen supply for long-distance patient journeys",
      "Highway-tested Toyota HiAce and dedicated freezing vehicles",
      "Direct driver phone contact once dispatched",
    ],
    fareNote:
      "Inter-district fares are quoted as a single clear total before departure, covering highway distance and any agreed waiting time.",
    faqs: [
      {
        q: "Can you pick up a patient from another district and bring them to Dhaka?",
        a: "Yes. We handle both Dhaka-to-district and district-to-Dhaka transfers across all 64 districts.",
      },
      {
        q: "Can I get an inter-district fare quote before booking?",
        a: "Yes. Call 01793-249305 with your pickup point, destination district, and ambulance type and our dispatcher will confirm the exact fare before dispatch.",
      },
    ],
  },
];

export const EMERGENCY_CONDITIONS = [
  { title: "Heart attack or cardiac arrest", icon: "heart" },
  { title: "Stroke", icon: "activity" },
  { title: "Road accidents", icon: "truck" },
  { title: "Pregnancy complications", icon: "baby" },
  { title: "A newborn in distress", icon: "smile" },
  { title: "Severe breathing difficulty", icon: "wind" },
] as const;

export const HOW_IT_WORKS_STEPS = [
  {
    num: "01",
    eyebrow: "You call",
    title: "Call 01793-249305",
    desc: "A dispatcher answers, day or night.",
  },
  {
    num: "02",
    eyebrow: "Where you are",
    title: "Tell us the pickup point",
    desc: "An address or a landmark is enough: Gulshan Circle, Mirpur 10, Farmgate, Shahbagh.",
  },
  {
    num: "03",
    eyebrow: "The right vehicle",
    title: "We match the ambulance",
    desc: "Tell us how the patient is. We pick the vehicle and tell you the ETA and the fare.",
  },
  {
    num: "04",
    eyebrow: "On the way",
    title: "The nearest ambulance leaves",
    desc: "The nearest available ambulance sets off. The fare does not change after the trip.",
  },
] as const;

export interface AreaItem {
  name: string;
  detail?: string;
  slug?: string;
  tinted?: boolean;
  eta?: string;
  landmarks?: string[];
}

export const DHAKA_AREAS: AreaItem[] = [
  {
    name: "Maghbazar",
    detail: "our base, by the flyover",
    slug: "ambulance-service-maghbazar",
    tinted: false,
    eta: "5–10 minutes",
    landmarks: ["Maghbazar Flyover", "Maghbazar Mor", "Wireless Gate", "Eskaton & Malibagh"],
  },
  {
    name: "Gulshan",
    detail: "Gulshan 1 and 2 circles",
    slug: "ambulance-service-gulshan",
    tinted: true,
    eta: "8–12 minutes",
    landmarks: ["Gulshan 1 Circle", "Gulshan 2 Circle", "United Hospital Road", "Niketan"],
  },
  {
    name: "Banani",
    detail: "Banani and Kemal Ataturk Avenue",
    tinted: false,
  },
  {
    name: "Mirpur",
    detail: "Mirpur 10 and around",
    slug: "ambulance-service-mirpur",
    tinted: true,
    eta: "15–20 minutes",
    landmarks: ["Mirpur 10 Roundabout", "Mirpur 1 & 2", "Pallabi & Mirpur 11/12", "Kazipara & Shewrapara"],
  },
  {
    name: "Uttara",
    detail: "sectors along Airport Road",
    slug: "ambulance-service-uttara",
    tinted: false,
    eta: "15–25 minutes",
    landmarks: ["Uttara Sectors 1–14", "House Building & Azampur", "Jashimuddin Road", "Airport Road"],
  },
  {
    name: "Dhanmondi",
    detail: "Road 27 to Satmasjid Road",
    tinted: true,
  },
  {
    name: "Mohammadpur",
    detail: "Asad Gate to Town Hall",
    tinted: false,
  },
  {
    name: "Badda",
    detail: "Pragati Sarani and Merul Badda",
    tinted: true,
  },
  {
    name: "Bashundhara R/A",
    tinted: false,
  },
  {
    name: "Tejgaon",
    detail: "Farmgate and Tejgaon",
    tinted: true,
  },
  {
    name: "Rampura",
    detail: "Rampura Bridge and Banasree",
    tinted: false,
  },
  {
    name: "Old Dhaka",
    detail: "Sadarghat to Lalbagh",
    tinted: true,
  },
  {
    name: "Keraniganj",
    slug: "ambulance-service-keraniganj",
    tinted: false,
    eta: "20–30 minutes",
    landmarks: ["Zinjira", "Kadamtali", "Hasnabad", "Postogola Bridge approach"],
  },
];

export interface DistrictRoute {
  label: string;
  district: string;
  slug: string;
  distanceNote: string;
}

export const DISTRICT_ROUTES: DistrictRoute[] = [
  {
    label: "Dhaka to Chittagong ambulance",
    district: "Chittagong (Chattogram)",
    slug: "ambulance-service-in-chittagong",
    distanceNote: "Via Dhaka–Chattogram Highway · AC, ICU, NICU & Freezer Van",
  },
  {
    label: "Dhaka to Khulna ambulance",
    district: "Khulna",
    slug: "ambulance-service-khulna",
    distanceNote: "Via Padma Bridge · Fast direct transfers day or night",
  },
  {
    label: "Dhaka to Barisal ambulance",
    district: "Barisal",
    slug: "ambulance-service-barisal",
    distanceNote: "Via Padma Bridge · AC, ICU & Freezer Van transfers",
  },
  {
    label: "Dhaka to Rajshahi ambulance",
    district: "Rajshahi",
    slug: "ambulance-service-rajshahi",
    distanceNote: "Via Jamuna Bridge · Comfortable long-distance medical transport",
  },
  {
    label: "Dhaka to Jessore ambulance",
    district: "Jessore (Jashore)",
    slug: "ambulance-service-jessore",
    distanceNote: "Via Padma Bridge · Direct hospital & home transfers",
  },
  {
    label: "Dhaka to Kushtia ambulance",
    district: "Kushtia",
    slug: "ambulance-service-kushtia",
    distanceNote: "24/7 dispatch from Maghbazar to Kushtia and nearby upazilas",
  },
  {
    label: "Dhaka to Noakhali ambulance",
    district: "Noakhali",
    slug: "ambulance-service-noakhali",
    distanceNote: "Direct AC, ICU & Freezer Van trips to Maijdee, Feni & Noakhali",
  },
  {
    label: "Dhaka to Benapole ambulance",
    district: "Benapole Border",
    slug: "ambulance-service-benapole",
    distanceNote: "Cross-border patient drop-off & pickup at Benapole land port",
  },
  {
    label: "Dhaka to Gopalganj ambulance",
    district: "Gopalganj",
    slug: "ambulance-service-gopalganj",
    distanceNote: "Quick Padma Bridge route for planned & emergency transfers",
  },
];

export const HOSPITALS = [
  { name: "Evercare Hospital Dhaka", area: "Bashundhara" },
  { name: "United Hospital", area: "Gulshan" },
  { name: "Square Hospital", area: "Panthapath" },
  { name: "Labaid Specialized Hospital", area: "Dhanmondi" },
  { name: "Dhaka Medical College Hospital (DMCH)", area: "Shahbagh" },
  { name: "Ibn Sina Specialized Hospital", area: "Dhanmondi" },
] as const;

export const WHY_CALL_US = [
  {
    title: "24/7 dispatch",
    desc: "Day or night, a dispatcher answers and sends help.",
    icon: "clock",
  },
  {
    title: "Nearest ambulance",
    desc: "We send the closest available vehicle to cut the wait.",
    icon: "send",
  },
  {
    title: "Fare told first",
    desc: "We tell you the fare before we dispatch. No confusion in an emergency.",
    icon: "receipt",
  },
  {
    title: "Drivers who know the way",
    desc: "Our drivers know Dhaka's hospital routes and emergency entrances.",
    icon: "route",
  },
] as const;

export const HOMEPAGE_FAQS = [
  {
    q: "What is the ambulance number in Dhaka?",
    a: "Call 01793-249305. A dispatcher answers 24 hours a day, 7 days a week.",
  },
  {
    q: "How fast can an ambulance reach me?",
    a: "Around 10 minutes in central Dhaka, depending on traffic. The dispatcher tells you the expected arrival time on the call.",
  },
  {
    q: "How much does an ambulance cost in Dhaka?",
    a: "The fare depends on the ambulance type, the distance and any waiting time. We tell you the fare before we dispatch, including waiting and extra stops, and it does not change after the trip.",
  },
  {
    q: "Which ambulance do I need?",
    a: "Tell the dispatcher the patient's condition and whether they need oxygen, a stretcher or a wheelchair. If a doctor has advised an ICU or NICU transfer, say so. We match the right vehicle.",
  },
  {
    q: "What should I tell the dispatcher?",
    a: "Your area and a nearby landmark, the patient's condition, where they need to go, and a phone number we can reach.",
  },
  {
    q: "What types of ambulances do you provide?",
    a: "ICU, NICU, AC, Freezer Van and Inter-District ambulances, across Dhaka and from Dhaka to any of the 64 districts. Not sure which one? Describe the patient and the dispatcher matches the vehicle.",
  },
  {
    q: "Do your ambulances carry oxygen and medical equipment?",
    a: "It depends on the vehicle. Tell the dispatcher what the patient needs, such as oxygen, a stretcher or a wheelchair, and ask what the ambulance carries before it is sent.",
  },
  {
    q: "Can I book an ambulance for another district?",
    a: "Yes. We run ambulances from Dhaka to any district, any time. Tell us the pickup point and destination, and we tell you the fare before we dispatch.",
  },
  {
    q: "Do you have a freezer van?",
    a: "Yes. We provide freezer vans to take a loved one home with respect, within Dhaka or to any district. The fare is told before we leave.",
  },
  {
    q: "Is Ambulance Service BD 24 the same as 999?",
    a: "No. 999 is Bangladesh's national emergency number. Ambulance Service BD 24 is a separate ambulance service with its own 24/7 hotline, 01793-249305.",
  },
] as const;

export interface ReviewItem {
  id: string;
  author_name: string;
  area: string;
  service_used: string;
  rating: number;
  body: string;
  date_label: string;
}

export const FALLBACK_REVIEWS: ReviewItem[] = [
  {
    id: "rev-1",
    author_name: "Mahmudul Hasan",
    area: "Gulshan, Dhaka",
    service_used: "ICU Ambulance",
    rating: 5,
    body: "Called at 2 AM for my father. They told us the exact fare before sending the ICU ambulance, reached Gulshan in under 15 minutes, and the driver knew the Evercare emergency entrance.",
    date_label: "Google Review",
  },
  {
    id: "rev-2",
    author_name: "Nusrat Jahan",
    area: "Dhanmondi, Dhaka",
    service_used: "AC Ambulance",
    rating: 5,
    body: "Very calm, polite dispatcher and clean AC ambulance for my mother's discharge from Square Hospital. No hidden charges after the trip—what they quoted on the phone was what we paid.",
    date_label: "Google Review",
  },
  {
    id: "rev-3",
    author_name: "Kamrul Islam",
    area: "Maghbazar to Chattogram",
    service_used: "Freezer Van",
    rating: 5,
    body: "They helped us take our grandfather home to Chattogram with complete respect. Transparent fare including waiting time, and the driver was patient throughout the night journey.",
    date_label: "Google Review",
  },
];

export interface BlogGuide {
  slug: string;
  title: string;
  lang: "en" | "bn";
  category: string;
  readTime: string;
  excerpt: string;
  sections: { heading: string; body: string }[];
}

export const BLOG_GUIDES: BlogGuide[] = [
  {
    slug: "dhaka-ambulance-fare-guide",
    title: "Ambulance fare in Dhaka: how pricing works and what to ask first",
    lang: "en",
    category: "Fare & Booking",
    readTime: "4 min read",
    excerpt:
      "What determines an ambulance fare in Dhaka—vehicle type, distance, waiting hours, and equipment—and how to avoid surprise charges at the end of a trip.",
    sections: [
      {
        heading: "Why fares vary between ambulances",
        body: "An AC ambulance for a stable hospital discharge costs less than an ICU or NICU ambulance carrying life-support monitors, ventilators, or transport incubators. Distance inside Dhaka versus highway trips to districts also changes fuel and toll costs.",
      },
      {
        heading: "Three questions to ask before confirming",
        body: "Always ask the dispatcher: (1) What is the total fare for my pickup and destination? (2) Does the quote include waiting time at the hospital or home? (3) Are oxygen or stretcher assistance included?",
      },
      {
        heading: "Our upfront fare promise",
        body: "At Ambulance Service BD 24, we quote the full amount on the phone before the vehicle moves from our Maghbazar base. What we agree is what you pay.",
      },
    ],
  },
  {
    slug: "icu-vs-ac-ambulance-guide",
    title: "ICU vs AC ambulance: how to choose the right vehicle in an emergency",
    lang: "en",
    category: "Medical Transfer",
    readTime: "3 min read",
    excerpt:
      "Not sure whether your patient needs a standard AC ambulance or a full ICU life-support vehicle? Here is what our dispatchers ask.",
    sections: [
      {
        heading: "When an AC ambulance is right",
        body: "If the patient is stable, breathing comfortably on their own, and going for a scheduled admission, routine checkup, or post-surgery discharge home, an AC ambulance with a stretcher is usually the right fit.",
      },
      {
        heading: "When to request an ICU ambulance",
        body: "If a doctor advised an ICU/CCU transfer, or the patient has severe chest pain, stroke symptoms, dangerously low oxygen, or requires continuous monitoring or ventilator support, request an ICU ambulance immediately.",
      },
    ],
  },
  {
    slug: "dhaka-freezer-van-guide-bn",
    title: "ঢাকায় লাশবাহী ফ্রিজিং গাড়ি বুক করার আগে যা জানা জরুরি",
    lang: "bn",
    category: "বাংলায় গাইড",
    readTime: "৩ মিনিট",
    excerpt:
      "হাসপাতাল থেকে বাড়ি বা ঢাকা থেকে দেশের যেকোনো জেলায় প্রিয়জনকে সম্মানের সাথে পৌঁছে দিতে ফ্রিজিং গাড়ি বুকিং ও ভাড়ার নিয়ম।",
    sections: [
      {
        heading: "রওনা দেওয়ার আগেই সম্পূর্ণ ভাড়া জেনে নিন",
        body: "শোকের মুহূর্তে যেন কোনো ভুল বোঝাবুঝি না হয়, তাই আমরা রওনা দেওয়ার আগেই গন্তব্য, অপেক্ষার সময় ও জানাজা পর্যন্ত অবস্থানসহ সম্পূর্ণ ভাড়া পরিষ্কারভাবে জানিয়ে দিই।",
      },
      {
        heading: "কখন কল করবেন",
        body: "হাসপাতালের ছাড়পত্র প্রস্তুত হওয়ার আগেই 01793-249305 নম্বরে কল করলে আমরা মগবাজার বেস থেকে সবচেয়ে কাছের ফ্রিজিং গাড়ি প্রস্তুত রাখতে পারি।",
      },
    ],
  },
];
