import fs from "node:fs";
import { createClient } from "@supabase/supabase-js";
import { DISTRICTS_64_BN } from "./data-districts-bn.mjs";
import { DHAKA_AREAS_36_BN } from "./data-dhaka-areas-bn.mjs";

const HOTLINE = "01793-249305";

function buildDistrictPostBn(d, idx) {
  const isDhaka = Boolean(d.isDhakaDistrict);
  const title = isDhaka
    ? "ঢাকা জেলা অ্যাম্বুলেন্স সার্ভিস: ২৪/৭ ICU, NICU, AC ও ফ্রিজিং ভ্যান গাইড"
    : `ঢাকা থেকে ${d.bnName} অ্যাম্বুলেন্স সার্ভিস: ICU, NICU, AC ও ফ্রিজিং ভ্যান গাইড`;

  const excerpt = isDhaka
    ? `ঢাকা জেলা (সাভার, আশুলিয়া, ধামরাই, কেরানীগঞ্জ, দোহার ও নবাবগঞ্জসহ) জুড়ে ২৪/৭ ICU, NICU, AC ও লাশবাহী ফ্রিজিং ভ্যান সার্ভিস। রওনা দেওয়ার আগেই ফোনে সম্পূর্ণ ভাড়া নিশ্চিত করতে কল করুন ${HOTLINE}।`
    : `ঢাকা থেকে ${d.bnName} (${d.divisionBn}) এবং ${d.bnName} থেকে ঢাকায় ২৪/৭ জরুরি ICU, NICU, AC ও লাশবাহী ফ্রিজিং ভ্যান সার্ভিস। রওনা দেওয়ার আগেই অপেক্ষার সময়সহ ভাড়া জানতে কল করুন ${HOTLINE}।`;

  const introTemplates = [
    `জরুরি চিকিৎসা বা হাসপাতাল থেকে ডিসচার্জের পর ঢাকা ও ${d.bnName} (${d.divisionBn})-এর মধ্যে নিরাপদে রোগী স্থানান্তরের জন্য নির্ভরযোগ্য অ্যাম্বুলেন্স ও স্বচ্ছ ভাড়া অত্যন্ত জরুরি। মগবাজার, ঢাকা ১২১৭-এর নিজস্ব ডিসপ্যাচ বেস থেকে অ্যাম্বুলেন্স সার্ভিস বিডি ২৪ দিনরাত ২৪ ঘণ্টা উভয়মুখী (ঢাকা থেকে ${d.bnName} এবং ${d.bnName} থেকে ঢাকায়) ICU, NICU, AC ও লাশবাহী ফ্রিজিং গাড়ি পরিচালনা করে।`,
    `${d.divisionBn}-এর ${d.bnName} থেকে উন্নত চিকিৎসার জন্য ঢাকার বিশেষায়িত হাসপাতালে রোগী আনা হোক কিংবা চিকিৎসা শেষে নিরাপদে বাড়ি ফেরা হোক, রোগীর অবস্থার সাথে মানানসই সঠিক গাড়ি বেছে নেওয়া সবচেয়ে জরুরি। অ্যাম্বুলেন্স সার্ভিস বিডি ২৪ মগবাজার, ঢাকা ১২১৭ থেকে ২৪/৭ সম্পূর্ণ পরীক্ষিত ICU, NICU, AC ও ফ্রিজিং ভ্যান পাঠায়।`,
    `আকস্মিক অসুস্থতা কিংবা প্রিয়জনের মৃত্যুশোকের কঠিন সময়ে ঢাকা-${d.bnName} (${d.divisionBn}) রুটে অ্যাম্বুলেন্স বুক করা যেন বাড়তি দুশ্চিন্তার কারণ না হয়, সেজন্য আমাদের মগবাজার ডিসপ্যাচ ডেস্ক সার্বক্ষণিক কাজ করছে। রওনা দেওয়ার আগেই ফোনে সম্পূর্ণ ভাড়া জেনে নিশ্চিত হতে কল করুন ${HOTLINE}।`,
  ];

  const introBody = isDhaka
    ? `ঢাকা মহানগরীর পাশাপাশি সাভার, আশুলিয়া, ধামরাই, কেরানীগঞ্জ, দোহার ও নবাবগঞ্জসহ পুরো ঢাকা জেলায় মগবাজার, ঢাকা ১২১৭ থেকে অ্যাম্বুলেন্স সার্ভিস বিডি ২৪ দিনরাত ২৪ ঘণ্টা ICU, NICU, AC ও লাশবাহী ফ্রিজিং ভ্যান পরিচালনা করে।\n\nপ্রধান সড়কসমূহ: ${d.routeBn}।\n\n${d.routeNotesBn} ${d.specialCareBn}`
    : `${introTemplates[idx % introTemplates.length]}\n\nপ্রধান রুট ও মহাসড়ক: ${d.routeBn}।\n\n${d.routeNotesBn} ${d.specialCareBn}`;

  const vehiclesBody = [
    `${d.bnName} রুটে রোগীর শারীরিক অবস্থা অনুযায়ী আমাদের চার ধরনের বিশেষায়িত গাড়ি ২৪ ঘণ্টা প্রস্তুত থাকে:`,
    `- ICU অ্যাম্বুলেন্স: হৃদরোগ, স্ট্রোক, শ্বাসকষ্ট, গুরুতর দুর্ঘটনা বা ভেন্টিলেটর-নির্ভর রোগীদের জন্য কার্ডিয়াক মনিটর, অক্সিজেন সিলিন্ডার, সাকশন মেশিন ও লাইফ-সাপোর্ট সুবিধাসহ।`,
    `- NICU অ্যাম্বুলেন্স: অপরিণত বা অসুস্থ নবজাতকের নিরাপদ পরিবহনের জন্য বেবি ইনকিউবেটর, তাপমাত্রা নিয়ন্ত্রণ ও নবজাতকের অক্সিজেন সাপোর্টসহ।`,
    `- AC অ্যাম্বুলেন্স: স্থিতিশীল রোগী, অপারেশন-পরবর্তী ডিসচার্জ, ডায়ালাইসিস বা বিশেষজ্ঞ চিকিৎসকের কাছে যাওয়ার জন্য শীতাতপ নিয়ন্ত্রিত আরামদায়ক স্ট্রেচার ও মেডিকেল অক্সিজেনসহ।`,
    `- লাশবাহী ফ্রিজিং ভ্যান: ঢাকা হাসপাতাল বা বিমানবন্দর কার্গো ভিলেজ থেকে প্রিয়জনের মরদেহ পূর্ণ সম্মানের সাথে ${d.bnName}-এর যেকোনো উপজেলায় পৌঁছে দিতে তাপমাত্রা-নিয়ন্ত্রিত ফ্রিজিং গাড়ি।`,
  ].join("\n\n");

  const hospBullets = d.hospitalsBn.map((h) => `- ${h}`).join("\n");
  const pickupBullets = d.pickupPointsBn.map((p) => `- ${p}`).join("\n");

  const hospitalsBody = isDhaka
    ? `ঢাকা জেলায় রোগী আনা-নেওয়ার ক্ষেত্রে সাধারণত যেসব পরিচিত হাসপাতালে বেশি যাতায়াত হয় (সাধারণ গন্তব্য ও পিকআপ উদাহরণ হিসেবে):\n\n${hospBullets}\n\nঢাকা জেলার সাধারণ পিকআপ ও সংযোগ পয়েন্টসমূহ:\n\n${pickupBullets}`
    : `${d.bnName}-এর পরিচিত হাসপাতাল ও মেডিকেল কলেজসমূহ যেখান থেকে বা যেখানে নিয়মিত রোগী স্থানান্তর করা হয় (সাধারণ গন্তব্য উদাহরণ হিসেবে):\n\n${hospBullets}\n\nঢাকায় স্থানান্তরের ক্ষেত্রে সাধারণত ${d.dhakaDestinationsBn.join(", ")} প্রভৃতি হাসপাতালে রোগী নেওয়া হয়। ${d.bnName}-এর সাধারণ পিকআপ ও ড্রপ-অফ এলাকা:\n\n${pickupBullets}`;

  const fareChecklistBody = [
    `অনেক পরিবার দূরপাল্লার অ্যাম্বুলেন্স ভাড়া নিয়ে দুশ্চিন্তায় থাকেন। অ্যাম্বুলেন্স সার্ভিস বিডি ২৪-এ গাড়ি রওনা দেওয়ার আগেই ফোনে আমাদের ডিসপ্যাচার সম্পূর্ণ ভাড়া পরিষ্কারভাবে জানিয়ে দেন, যার মধ্যে অপেক্ষার সময় (ওয়েটিং চার্জ), সেতু বা মহাসড়ক টোলের নিয়ম এবং অতিরিক্ত কোনো স্টপের শর্ত আগেই উল্লেখ থাকে। মহাসড়কের যানজট, আবহাওয়া ও সুনির্দিষ্ট উপজেলার দূরত্ব ভেদে যাত্রার সময় পরিবর্তিত হয় বলে আমরা অনুমাননির্ভর কোনো নির্দিষ্ট ভাড়া বা সময়ের গ্যারান্টি না দিয়ে ফোনে তাৎক্ষণিক বাস্তব তথ্য দিই।`,
    `${HOTLINE} নম্বরে কল করার সময় নিচের তথ্যগুলো জানালে ডিসপ্যাচার দ্রুত সঠিক গাড়ি ও ভাড়া নিশ্চিত করতে পারবেন:`,
    `- পিকআপের সঠিক ঠিকানা (হাসপাতালের নাম, ওয়ার্ড/গেট অথবা বাসার ঠিকানা ও ${d.bnName}-এর উপজেলা/ইউনিয়ন)`,
    `- গন্তব্য হাসপাতাল বা এলাকার নাম`,
    `- রোগীর বর্তমান অবস্থা (সচেতন কিনা, অক্সিজেন বা ভেন্টিলেটর লাগবে কিনা, নবজাতক/NICU নাকি ফ্রিজিং ভ্যান)`,
    `- হাসপাতাল ডিসচার্জের কাগজপত্রের জন্য কোনো অপেক্ষার সময় বা অতিরিক্ত স্টপ লাগবে কিনা`,
    `- পিকআপ পয়েন্টে ড্রাইভারের সাথে যোগাযোগের জন্য স্বজনের সচল মোবাইল নম্বর`,
  ].join("\n\n");

  const faq1 = isDhaka
    ? `প্রশ্ন: গভীর রাতেও কি সাভার, আশুলিয়া, ধামরাই, দোহার বা নবাবগঞ্জ থেকে অ্যাম্বুলেন্স পাওয়া যাবে?\nউত্তর: হ্যাঁ, আমাদের মগবাজার ডিসপ্যাচ ডেস্ক সপ্তাহে ৭ দিন ২৪ ঘণ্টা খোলা থাকে। রাতের যেকোনো সময় ${HOTLINE} নম্বরে কল করলেই নিকটতম গাড়ি ও ভাড়া জানিয়ে দেওয়া হয়।`
    : `প্রশ্ন: ${d.bnName} থেকে কি সরাসরি রোগী পিকআপ করে ঢাকার হাসপাতালে আনা যাবে?\nউত্তর: হ্যাঁ, আমরা ঢাকা থেকে ${d.bnName} এবং ${d.bnName} থেকে ঢাকা, উভয়মুখী ICU, NICU, AC ও ফ্রিজিং ভ্যান সার্ভিস দিই। আপনার উপজেলা ও রোগীর অবস্থা জানিয়ে ${HOTLINE} নম্বরে কল করুন।`;

  const faq2 = `প্রশ্ন: রওনা দেওয়ার আগেই কি ওয়েটিং চার্জসহ সম্পূর্ণ ভাড়া নিশ্চিত করা হয়?\nউত্তর: হ্যাঁ, গাড়ি ছাড়ার আগেই ফোনে অপেক্ষার সময় এবং কোনো অতিরিক্ত স্টপ থাকলে সব মিলিয়ে মোট ভাড়া স্পষ্টভাবে জানিয়ে দেওয়া হয়। যাত্রা শেষে কোনো বাড়তি চার্জ যোগ করা হয় না।`;

  const faq3 = `প্রশ্ন: ${d.bnName} রুটে AC অ্যাম্বুলেন্স নাকি ICU অ্যাম্বুলেন্স নেব তা কীভাবে বুঝব?\nউত্তর: রোগী স্থিতিশীল হলে এবং শুধু আরামদায়ক শোয়া ও সাধারণ অক্সিজেন দরকার হলে AC অ্যাম্বুলেন্স যথেষ্ট। আর রোগী ICU/CCU থেকে স্থানান্তর হলে বা ভেন্টিলেটর ও মনিটরিং দরকার হলে ICU অ্যাম্বুলেন্স নিতে হবে। নিশ্চিত না হলে ডাক্তারের রেফারেল নোট দেখে ${HOTLINE} নম্বরে আমাদের ডিসপ্যাচারকে বলুন।`;

  const faqCtaBody = [
    faq1,
    faq2,
    faq3,
    `জরুরি অ্যাম্বুলেন্স বা ভাড়া জানতে এখনই কল করুন ${HOTLINE}। মগবাজার, ঢাকা ১২১৭ থেকে ২৪/৭ নির্ভরযোগ্য সেবা।`,
  ].join("\n\n");

  return {
    slug: d.slug,
    title,
    lang: "bn",
    category: "জেলা অ্যাম্বুলেন্স গাইড",
    read_time: "৫ মিনিট পাঠ",
    excerpt,
    published: true,
    sections: [
      {
        heading: isDhaka
          ? "ঢাকা জেলায় ২৪/৭ অ্যাম্বুলেন্স কাভারেজ ও প্রধান সড়ক"
          : `ঢাকা থেকে ${d.bnName} অ্যাম্বুলেন্স রুট ও সার্ভিস পরিচিতি`,
        body: introBody,
      },
      {
        heading: `${d.bnName} রুটে উপলব্ধ অ্যাম্বুলেন্স (ICU, NICU, AC ও ফ্রিজিং ভ্যান)`,
        body: vehiclesBody,
      },
      {
        heading: `${d.bnName}-এর পরিচিত হাসপাতাল ও পিকআপ এলাকা`,
        body: hospitalsBody,
      },
      {
        heading: "আগেই ভাড়া নিশ্চিতকরণ ও ডিসপ্যাচারকে যে তথ্য দেবেন",
        body: fareChecklistBody,
      },
      {
        heading: `${d.bnName} অ্যাম্বুলেন্স সার্ভিস নিয়ে সাধারণ প্রশ্নোত্তর`,
        body: faqCtaBody,
      },
    ],
  };
}

function buildDhakaAreaPostBn(a, idx) {
  const title = `${a.bnName}, ঢাকায় অ্যাম্বুলেন্স সার্ভিস: ২৪/৭ ICU, NICU, AC ও ফ্রিজিং ভ্যান`;
  const excerpt = `${a.bnName}, ঢাকা (${a.zoneBn}) এলাকায় ২৪/৭ জরুরি ICU, NICU, AC ও লাশবাহী ফ্রিজিং ভ্যান সার্ভিস। মগবাজার বেস থেকে দ্রুত ডিসপ্যাচ ও আগেই ভাড়া জানতে কল করুন ${HOTLINE}।`;

  const introTemplates = [
    `${a.bnName}, ঢাকায় হঠাৎ কোনো চিকিৎসা জরুরি পরিস্থিতি তৈরি হলে নির্ভরযোগ্য অ্যাম্বুলেন্স দ্রুত খুঁজে পাওয়া সবচেয়ে গুরুত্বপূর্ণ। মগবাজার, ঢাকা ১২১৭-এর নিজস্ব ডিসপ্যাচ বেস থেকে অ্যাম্বুলেন্স সার্ভিস বিডি ২৪ দিনরাত ২৪ ঘণ্টা ${a.zoneBn} জুড়ে ICU, NICU, AC ও লাশবাহী ফ্রিজিং গাড়ি পরিচালনা করে।`,
    `${a.bnName} এলাকার বাসিন্দা, অফিস এবং হাসপাতালে অবস্থানরত স্বজনদের জন্য স্বচ্ছ ভাড়া ও শান্ত, দ্রুত ডিসপ্যাচ নিশ্চিত করে অ্যাম্বুলেন্স সার্ভিস বিডি ২৪। ${a.zoneBn} থেকে ঢাকার যেকোনো হাসপাতাল কিংবা দেশের ৬৪ জেলায় ২৪/৭ অ্যাম্বুলেন্স পাঠাতে কল করুন ${HOTLINE}।`,
    `${a.bnName} থেকে জরুরি হাসপাতালে ভর্তি, এক হাসপাতাল থেকে আরেক হাসপাতালে ICU স্থানান্তর কিংবা ডিসচার্জের পর নিরাপদে বাসায় ফেরা, সব ক্ষেত্রেই মগবাজার, ঢাকা ১২১৭ থেকে আমাদের টিম ২৪ ঘণ্টা প্রস্তুত। রওনা দেওয়ার আগেই ফোনে সম্পূর্ণ ভাড়া জেনে নিশ্চিত হয়ে নিন।`,
  ];

  const introBody = `${introTemplates[idx % introTemplates.length]}\n\nপ্রধান সড়ক ও সংযোগ পথ: ${a.majorRoadsBn}।\n\n${a.trafficNoteBn}`;

  const vehiclesBody = [
    `${a.bnName} এলাকায় রোগীর প্রয়োজন অনুযায়ী নিচের যেকোনো অ্যাম্বুলেন্স বেছে নিতে পারেন (সঠিক গাড়ি নির্বাচনে সহায়তা পেতে ${HOTLINE} নম্বরে কল করুন):`,
    `- ICU অ্যাম্বুলেন্স: জরুরি বা জটিল রোগীদের জন্য কার্ডিয়াক মনিটর, মেডিকেল অক্সিজেন, সাকশন এবং প্রয়োজনে ভেন্টিলেটর সাপোর্টসহ।`,
    `- NICU অ্যাম্বুলেন্স: প্রসূতি ক্লিনিক বা বাসা থেকে নবজাতককে নিওনেটাল ICU-তে নিরাপদে নেওয়ার জন্য বেবি ইনকিউবেটর ও অক্সিজেনসহ।`,
    `- AC অ্যাম্বুলেন্স: হাসপাতাল ভর্তি, ডায়াগনস্টিক টেস্ট, ডায়ালাইসিস এবং অপারেশন-পরবর্তী ডিসচার্জের জন্য পরিচ্ছন্ন শীতাতপ নিয়ন্ত্রিত স্ট্রেচার ও অক্সিজেনসহ।`,
    `- লাশবাহী ফ্রিজিং ভ্যান: ঢাকা শহরের ভেতরে কিংবা ${a.bnName} থেকে বাংলাদেশের ৬৪ জেলার যেকোনো গ্রামে প্রিয়জনের মরদেহ সম্মানের সাথে পৌঁছে দিতে ফ্রিজিং গাড়ি।`,
  ].join("\n\n");

  const hospBullets = a.nearbyHospitalsBn.map((h) => `- ${h}`).join("\n");
  const localBody = [
    `${a.bnName} এলাকার কাছাকাছি যেসব পরিচিত হাসপাতালে রোগীরা নিয়মিত আসা-যাওয়া করেন (সাধারণ গন্তব্য উদাহরণ হিসেবে):`,
    hospBullets,
    `${a.bnName} এলাকায় সাধারণত যেসব স্থানান্তর বেশি প্রয়োজন হয়: ${a.transferScenariosBn}`,
    `${a.bnName}-এ পিকআপের জন্য কার্যকর টিপস: ${a.pickupTipsBn}`,
  ].join("\n\n");

  const fareChecklistBody = [
    `${a.bnName} এলাকায় গাড়ি পাঠানোর আগেই ফোনে সম্পূর্ণ ভাড়া জানিয়ে দেওয়া হয়। ডিসচার্জের কাগজপত্রের অপেক্ষার সময় (ওয়েটিং চার্জ) বা ডায়াগনস্টিক সেন্টারে অতিরিক্ত কোনো স্টপ থাকলে তা আগেই ভাড়ার মধ্যে পরিষ্কারভাবে উল্লেখ থাকে। ঢাকার যানজট সময়ভেদে বদলায় বলে আমরা অবাস্তব কোনো সময়ের প্রতিশ্রুতি না দিয়ে কল করার মুহূর্তে বাস্তবসম্মত পৌঁছানোর সময় জানিয়ে দিই।`,
    `${a.bnName} থেকে ${HOTLINE} নম্বরে কল করার সময় নিচের তথ্যগুলো দিন:`,
    `- ${a.bnName}-এর সঠিক রোড, লেন, সেক্টর বা ব্লক, বাসা নম্বর এবং কাছের পরিচিত ল্যান্ডমার্ক`,
    `- ভবনের তলা, লিফট সুবিধা আছে কিনা এবং গলি সরু কিনা`,
    `- রোগীর অবস্থা ও কোন গাড়ি প্রয়োজন (ICU, NICU, AC নাকি ফ্রিজিং ভ্যান)`,
    `- গন্তব্য হাসপাতালের নাম (অথবা ঢাকার বাইরে গেলে জেলা ও উপজেলার নাম)`,
    `- গাড়ি পৌঁছালে গেট খোলার ও সমন্বয়ের জন্য স্বজনের মোবাইল নম্বর`,
  ].join("\n\n");

  const faq1 = `প্রশ্ন: ${a.bnName}, ঢাকায় অ্যাম্বুলেন্স পৌঁছাতে কত সময় লাগে?\nউত্তর: পৌঁছানোর সময় সেই মুহূর্তের ঢাকার যানজট ও গাড়ির অবস্থানের ওপর নির্ভর করে। কল করলে আমাদের মগবাজার ডিসপ্যাচার নিকটতম খালি গাড়ি দেখে বাস্তবসম্মত সময় আগেই জানিয়ে দেন।`;

  const faq2 = `প্রশ্ন: ${a.bnName} থেকে কি সরাসরি ঢাকার বাইরের কোনো জেলায় রোগী বা মরদেহ নেওয়া যাবে?\nউত্তর: হ্যাঁ, ${a.bnName}-এর বাসা বা হাসপাতাল থেকে সরাসরি বাংলাদেশের ৬৪ জেলার যেকোনো প্রান্তে ICU, NICU, AC ও ফ্রিজিং ভ্যান পাঠানো হয় এবং রওনা দেওয়ার আগেই ভাড়া নিশ্চিত করা হয়।`;

  const faq3 = `প্রশ্ন: গাড়ি রওনা দেওয়ার আগেই কি সম্পূর্ণ ভাড়া ও ওয়েটিং চার্জ জানানো হয়?\nউত্তর: হ্যাঁ, ${HOTLINE} নম্বরে কল করলে গাড়ি ছাড়ার আগেই অপেক্ষার সময়সহ সম্পূর্ণ ভাড়া পরিষ্কারভাবে জানিয়ে দেওয়া হয়।`;

  const faqCtaBody = [
    faq1,
    faq2,
    faq3,
    `${a.bnName} এলাকায় ২৪/৭ জরুরি অ্যাম্বুলেন্স বা ভাড়া জানতে এখনই সরাসরি কল করুন ${HOTLINE}।`,
  ].join("\n\n");

  return {
    slug: a.slug,
    title,
    lang: "bn",
    category: "ঢাকা সিটি অ্যাম্বুলেন্স গাইড",
    read_time: "৪ মিনিট পাঠ",
    excerpt,
    published: true,
    sections: [
      {
        heading: `${a.bnName}, ঢাকায় ২৪/৭ জরুরি অ্যাম্বুলেন্স ও সড়ক সংযোগ`,
        body: introBody,
      },
      {
        heading: `${a.bnName} এলাকায় উপলব্ধ গাড়ি (ICU, NICU, AC ও ফ্রিজিং ভ্যান)`,
        body: vehiclesBody,
      },
      {
        heading: `${a.bnName}-এর কাছাকাছি হাসপাতাল ও পিকআপ নির্দেশিকা`,
        body: localBody,
      },
      {
        heading: "আগেই ভাড়া নিশ্চিতকরণ ও ডিসপ্যাচার চেকলিস্ট",
        body: fareChecklistBody,
      },
      {
        heading: `${a.bnName} অ্যাম্বুলেন্স সার্ভিস নিয়ে সাধারণ প্রশ্নোত্তর`,
        body: faqCtaBody,
      },
    ],
  };
}

async function main() {
  if (DISTRICTS_64_BN.length !== 64) {
    throw new Error(`Expected 64 districts, got ${DISTRICTS_64_BN.length}`);
  }
  if (DHAKA_AREAS_36_BN.length !== 36) {
    throw new Error(`Expected 36 Dhaka areas, got ${DHAKA_AREAS_36_BN.length}`);
  }

  const districtPosts = DISTRICTS_64_BN.map(buildDistrictPostBn);
  const areaPosts = DHAKA_AREAS_36_BN.map(buildDhakaAreaPostBn);
  const all100 = [...districtPosts, ...areaPosts];

  // Validate 100 unique slugs
  const slugSet = new Set(all100.map((p) => p.slug));
  if (slugSet.size !== 100) {
    throw new Error(`Expected 100 unique slugs, got ${slugSet.size}`);
  }

  // Quality checks: Bangla script present in title/excerpt/every heading/body, no WhatsApp/Air Ambulance
  const bnRegex = /[\u0980-\u09FF]/;
  for (const post of all100) {
    if (!bnRegex.test(post.title) || !bnRegex.test(post.excerpt) || !bnRegex.test(post.category)) {
      throw new Error(`Missing Bangla script in metadata of ${post.slug}`);
    }
    for (const sec of post.sections) {
      if (!bnRegex.test(sec.heading) || !bnRegex.test(sec.body)) {
        throw new Error(`Missing Bangla script in section of ${post.slug}`);
      }
    }
    const serialized = JSON.stringify(post);
    if (serialized.includes("\u2014") || serialized.includes("\u2013")) {
      throw new Error(`Forbidden em-dash (U+2014) or en-dash (U+2013) found in ${post.slug}`);
    }
    const lower = serialized.toLowerCase();
    if (lower.includes("whatsapp") || lower.includes("air ambulance")) {
      throw new Error(`Forbidden service/channel found in ${post.slug}`);
    }
  }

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

  const { data: beforeRows, error: beforeErr } = await supabase
    .from("blog_posts")
    .select("slug");
  if (beforeErr) throw beforeErr;

  const existingSlugs = new Set((beforeRows || []).map((r) => r.slug));
  const preservedOriginal = [...existingSlugs].filter((s) => !slugSet.has(s));
  const toInsert = all100.filter((p) => !existingSlugs.has(p.slug));
  const toUpdate = all100.filter((p) => existingSlugs.has(p.slug));

  console.log("BEFORE_TOTAL:", existingSlugs.size);
  console.log("PRESERVED_ORIGINAL_SLUGS:", preservedOriginal);
  console.log("NEW_TO_INSERT:", toInsert.length);
  console.log("EXISTING_SEED_TO_UPDATE_IN_PLACE:", toUpdate.length);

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
    if (error) throw new Error(`Upsert error at ${i}: ${error.message}`);
    upserted += chunk.length;
  }

  const { data: afterRows, error: afterErr } = await supabase
    .from("blog_posts")
    .select("slug, lang, category, published");
  if (afterErr) throw afterErr;

  const total = afterRows.length;
  const published = afterRows.filter((r) => r.published).length;
  const districtBn = afterRows.filter((r) => r.category === "জেলা অ্যাম্বুলেন্স গাইড").length;
  const dhakaBn = afterRows.filter((r) => r.category === "ঢাকা সিটি অ্যাম্বুলেন্স গাইড").length;
  const originalOther = total - districtBn - dhakaBn;

  console.log("=== BANGLA UPDATE COMPLETE ===");
  console.log("UPSERTED_SAME_SLUGS:", upserted);
  console.log("TOTAL_POSTS_IN_DB:", total);
  console.log("TOTAL_PUBLISHED_IN_DB:", published);
  console.log("DISTRICT_BN_POSTS:", districtBn);
  console.log("DHAKA_CITY_BN_POSTS:", dhakaBn);
  console.log("PRESERVED_ORIGINAL_POSTS:", originalOther);
}

main().catch((err) => {
  console.error("SEED_ERROR:", err);
  process.exit(1);
});
