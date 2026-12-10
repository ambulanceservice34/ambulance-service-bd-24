import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/admin-auth";
import { getSupabaseServerClient } from "@/lib/supabase";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const supabase = getSupabaseServerClient();
  if (!supabase) {
    return NextResponse.json({ error: "Supabase not configured" }, { status: 500 });
  }

  const [settingsRes, servicesRes, faqsRes, hospitalsRes, postsRes, reviewsRes, callbacksRes] =
    await Promise.all([
      supabase.from("site_settings").select("*").eq("id", "main").maybeSingle(),
      supabase.from("ambulance_services").select("*").order("sort_order", { ascending: true }),
      supabase.from("faqs").select("*").order("sort_order", { ascending: true }),
      supabase.from("hospitals").select("*").order("sort_order", { ascending: true }),
      supabase.from("blog_posts").select("*").order("created_at", { ascending: false }),
      supabase.from("reviews").select("*").order("created_at", { ascending: false }),
      supabase.from("callback_requests").select("*").order("created_at", { ascending: false }).limit(200),
    ]);

  return NextResponse.json({
    settings: settingsRes.data || null,
    services: servicesRes.data || [],
    faqs: faqsRes.data || [],
    hospitals: hospitalsRes.data || [],
    blog_posts: postsRes.data || [],
    reviews: reviewsRes.data || [],
    callbacks: callbacksRes.data || [],
  });
}
