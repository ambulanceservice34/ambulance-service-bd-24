import { NextResponse } from "next/server";
import { promises as fs } from "node:fs";
import path from "node:path";
import { getSupabaseServerClient, isSupabaseConfigured } from "@/lib/supabase";

interface CallbackPayload {
  name?: string;
  phone?: string;
  pickup?: string;
  source?: string;
  ambulance_type?: string;
}

export async function POST(request: Request) {
  try {
    const contentType = request.headers.get("content-type") || "";
    let data: CallbackPayload = {};

    if (contentType.includes("application/json")) {
      data = (await request.json()) as CallbackPayload;
    } else {
      const formData = await request.formData();
      data = {
        name: String(formData.get("name") || ""),
        phone: String(formData.get("phone") || ""),
        pickup: String(formData.get("pickup") || ""),
        source: String(formData.get("source") || "homepage"),
        ambulance_type: String(formData.get("ambulance_type") || "unspecified"),
      };
    }

    const name = (data.name || "").trim();
    const phone = (data.phone || "").trim();
    const pickup = (data.pickup || "").trim();
    const source = (data.source || "homepage").trim().slice(0, 60);
    const ambulanceType = (data.ambulance_type || "unspecified").trim().slice(0, 60);

    if (!name || name.length > 80) {
      return NextResponse.json(
        { error: "Please enter your name (up to 80 characters)." },
        { status: 400 }
      );
    }

    if (!phone || phone.length < 6 || phone.length > 20) {
      return NextResponse.json(
        { error: "Please enter a valid phone number (6–20 characters)." },
        { status: 400 }
      );
    }

    if (!pickup || pickup.length > 160) {
      return NextResponse.json(
        { error: "Please enter your pickup location (up to 160 characters)." },
        { status: 400 }
      );
    }

    // Save to Supabase when configured (Vercel / Production)
    if (isSupabaseConfigured()) {
      const supabase = getSupabaseServerClient();
      if (supabase) {
        const { error } = await supabase.from("callback_requests").insert({
          name,
          phone,
          pickup,
          source,
          ambulance_type: ambulanceType,
        });

        if (error) {
          console.error("Supabase callback insert failed:", error);
          return NextResponse.json(
            { error: "Could not save your request right now. Please call 01793-249305 directly." },
            { status: 500 }
          );
        }

        return NextResponse.json({
          ok: true,
          storage: "supabase",
          message: "Request received. A dispatcher will call you back shortly.",
        });
      }
    }

    // Local development fallback: persist to data/callbacks.json
    const dataDir = path.join(process.cwd(), "data");
    const filePath = path.join(dataDir, "callbacks.json");
    await fs.mkdir(dataDir, { recursive: true });

    let existing: Array<Record<string, unknown>> = [];
    try {
      const raw = await fs.readFile(filePath, "utf-8");
      existing = JSON.parse(raw) as Array<Record<string, unknown>>;
    } catch {
      existing = [];
    }

    existing.unshift({
      id: crypto.randomUUID(),
      name,
      phone,
      pickup,
      source,
      ambulance_type: ambulanceType,
      status: "new",
      created_at: new Date().toISOString(),
    });

    await fs.writeFile(filePath, JSON.stringify(existing, null, 2), "utf-8");

    return NextResponse.json({
      ok: true,
      storage: "local",
      message: "Request received. A dispatcher will call you back shortly.",
    });
  } catch (err) {
    console.error("Callback API error:", err);
    return NextResponse.json(
      { error: "Something went wrong. For an emergency, call 01793-249305 directly." },
      { status: 500 }
    );
  }
}
