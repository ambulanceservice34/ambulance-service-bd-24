import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { getAdminSession } from "@/lib/admin-auth";
import { getSupabaseServerClient } from "@/lib/supabase";

const ALLOWED_TABLES = new Set([
  "ambulance_services",
  "faqs",
  "hospitals",
  "blog_posts",
  "reviews",
  "callback_requests",
]);

function bustSiteCache() {
  revalidateTag("cms", "max");
  revalidatePath("/", "layout");
}

export async function GET(
  _req: Request,
  context: { params: Promise<{ table: string }> }
) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { table } = await context.params;
  if (!ALLOWED_TABLES.has(table)) {
    return NextResponse.json({ error: "Invalid resource" }, { status: 400 });
  }

  const supabase = getSupabaseServerClient();
  if (!supabase) return NextResponse.json({ error: "Supabase unavailable" }, { status: 500 });

  const orderCol = ["ambulance_services", "faqs", "hospitals"].includes(table)
    ? "sort_order"
    : "created_at";
  const ascending = orderCol === "sort_order";

  const { data, error } = await supabase
    .from(table)
    .select("*")
    .order(orderCol, { ascending });

  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ data });
}

export async function POST(
  request: Request,
  context: { params: Promise<{ table: string }> }
) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { table } = await context.params;
  if (!ALLOWED_TABLES.has(table)) {
    return NextResponse.json({ error: "Invalid resource" }, { status: 400 });
  }

  const supabase = getSupabaseServerClient();
  if (!supabase) return NextResponse.json({ error: "Supabase unavailable" }, { status: 500 });

  try {
    const body = (await request.json()) as Record<string, unknown>;
    delete body.id;
    delete body.created_at;

    const { data, error } = await supabase
      .from(table)
      .insert(body)
      .select("*")
      .single();

    if (error) return NextResponse.json({ error: error.message }, { status: 400 });
    bustSiteCache();
    return NextResponse.json({ ok: true, data });
  } catch (err) {
    console.error("Create error:", err);
    return NextResponse.json({ error: "Failed to create record" }, { status: 500 });
  }
}

export async function PUT(
  request: Request,
  context: { params: Promise<{ table: string }> }
) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { table } = await context.params;
  if (!ALLOWED_TABLES.has(table)) {
    return NextResponse.json({ error: "Invalid resource" }, { status: 400 });
  }

  const supabase = getSupabaseServerClient();
  if (!supabase) return NextResponse.json({ error: "Supabase unavailable" }, { status: 500 });

  try {
    const body = (await request.json()) as Record<string, unknown>;
    const id = body.id;
    if (!id) return NextResponse.json({ error: "Missing record id" }, { status: 400 });

    const updates = { ...body };
    delete updates.id;
    delete updates.created_at;
    if (["ambulance_services", "blog_posts"].includes(table)) {
      updates.updated_at = new Date().toISOString();
    }

    const { data, error } = await supabase
      .from(table)
      .update(updates)
      .eq("id", id)
      .select("*")
      .single();

    if (error) return NextResponse.json({ error: error.message }, { status: 400 });
    bustSiteCache();
    return NextResponse.json({ ok: true, data });
  } catch (err) {
    console.error("Update error:", err);
    return NextResponse.json({ error: "Failed to update record" }, { status: 500 });
  }
}

export async function DELETE(
  request: Request,
  context: { params: Promise<{ table: string }> }
) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { table } = await context.params;
  if (!ALLOWED_TABLES.has(table)) {
    return NextResponse.json({ error: "Invalid resource" }, { status: 400 });
  }

  const supabase = getSupabaseServerClient();
  if (!supabase) return NextResponse.json({ error: "Supabase unavailable" }, { status: 500 });

  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id query param" }, { status: 400 });

  const { error } = await supabase.from(table).delete().eq("id", id);
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });

  bustSiteCache();
  return NextResponse.json({ ok: true });
}
