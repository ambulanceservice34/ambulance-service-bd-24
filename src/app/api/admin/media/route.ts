import { NextResponse } from "next/server";
import { promises as fs } from "node:fs";
import path from "node:path";
import { getAdminSession } from "@/lib/admin-auth";
import { getSupabaseServerClient } from "@/lib/supabase";

export async function GET() {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const items: Array<{ name: string; url: string; source: "supabase" | "local" }> = [];

  // 1. Uploaded files in Supabase Storage 'media' bucket
  const supabase = getSupabaseServerClient();
  if (supabase) {
    const { data } = await supabase.storage
      .from("media")
      .list("", { limit: 100, sortBy: { column: "created_at", order: "desc" } });
    if (data) {
      for (const f of data) {
        if (f.name === ".emptyFolderPlaceholder") continue;
        const { data: pub } = supabase.storage.from("media").getPublicUrl(f.name);
        items.push({ name: f.name, url: pub.publicUrl, source: "supabase" });
      }
    }
  }

  // 2. Built-in images in public/images/
  try {
    const imgDir = path.join(process.cwd(), "public", "images");
    const files = await fs.readdir(imgDir);
    for (const f of files) {
      if (/\.(jpg|jpeg|png|webp|svg)$/i.test(f)) {
        items.push({ name: f, url: `/images/${f}`, source: "local" });
      }
    }
  } catch {
    // ignore
  }

  return NextResponse.json({ items });
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const supabase = getSupabaseServerClient();
  if (!supabase) return NextResponse.json({ error: "Supabase unavailable" }, { status: 500 });

  try {
    const formData = await request.formData();
    const file = formData.get("file");
    if (!(file instanceof File)) {
      return NextResponse.json({ error: "Please select an image file." }, { status: 400 });
    }

    if (file.size > 5 * 1024 * 1024) {
      return NextResponse.json({ error: "Max image size is 5 MB." }, { status: 400 });
    }

    const safeExt = (file.name.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "");
    const safeBase = file.name
      .replace(/\.[^.]+$/, "")
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, "-")
      .slice(0, 40);
    const filename = `${Date.now()}-${safeBase || "image"}.${safeExt || "jpg"}`;

    const arrayBuffer = await file.arrayBuffer();
    const { error } = await supabase.storage
      .from("media")
      .upload(filename, Buffer.from(arrayBuffer), {
        contentType: file.type || "image/jpeg",
        upsert: false,
      });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    const { data: pub } = supabase.storage.from("media").getPublicUrl(filename);
    return NextResponse.json({
      ok: true,
      item: { name: filename, url: pub.publicUrl, source: "supabase" },
    });
  } catch (err) {
    console.error("Media upload error:", err);
    return NextResponse.json({ error: "Upload failed." }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const supabase = getSupabaseServerClient();
  if (!supabase) return NextResponse.json({ error: "Supabase unavailable" }, { status: 500 });

  const { searchParams } = new URL(request.url);
  const name = searchParams.get("name");
  if (!name) return NextResponse.json({ error: "Missing filename" }, { status: 400 });

  const { error } = await supabase.storage.from("media").remove([name]);
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ ok: true });
}
