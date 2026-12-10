import { NextResponse } from "next/server";
import { getSupabaseServerClient } from "@/lib/supabase";
import {
  ADMIN_COOKIE_NAME,
  getAdminSession,
  hashPassword,
  signSession,
  verifyPassword,
} from "@/lib/admin-auth";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ authenticated: false, user: null });
  }
  return NextResponse.json({
    authenticated: true,
    user: {
      id: session.id,
      username: session.username,
      display_name: session.display_name,
    },
  });
}

export async function POST(request: Request) {
  try {
    const { username, password } = (await request.json()) as {
      username?: string;
      password?: string;
    };

    const cleanUser = (username || "").trim().toLowerCase();
    const cleanPass = password || "";

    if (!cleanUser || !cleanPass) {
      return NextResponse.json(
        { error: "Username and password are required." },
        { status: 400 }
      );
    }

    const supabase = getSupabaseServerClient();
    if (!supabase) {
      return NextResponse.json(
        { error: "Supabase is not configured on this server." },
        { status: 500 }
      );
    }

    const { data: admin, error } = await supabase
      .from("admin_users")
      .select("id, username, display_name, password_hash")
      .eq("username", cleanUser)
      .maybeSingle();

    if (error || !admin || !verifyPassword(cleanPass, admin.password_hash)) {
      return NextResponse.json(
        { error: "Invalid username or password." },
        { status: 401 }
      );
    }

    const token = signSession({
      id: admin.id,
      username: admin.username,
      display_name: admin.display_name,
    });

    const res = NextResponse.json({
      ok: true,
      user: {
        id: admin.id,
        username: admin.username,
        display_name: admin.display_name,
      },
    });

    res.cookies.set(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 7 * 24 * 60 * 60,
    });

    return res;
  } catch (err) {
    console.error("Admin login error:", err);
    return NextResponse.json({ error: "Login failed." }, { status: 500 });
  }
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set(ADMIN_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
  return res;
}

export async function PATCH(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as {
      currentPassword?: string;
      newUsername?: string;
      displayName?: string;
      newPassword?: string;
    };

    const supabase = getSupabaseServerClient();
    if (!supabase) {
      return NextResponse.json({ error: "Supabase unavailable" }, { status: 500 });
    }

    const { data: existing } = await supabase
      .from("admin_users")
      .select("id, username, display_name, password_hash")
      .eq("id", session.id)
      .single();

    if (!existing) {
      return NextResponse.json({ error: "Admin account not found" }, { status: 404 });
    }

    if (!body.currentPassword || !verifyPassword(body.currentPassword, existing.password_hash)) {
      return NextResponse.json(
        { error: "Current password is incorrect." },
        { status: 400 }
      );
    }

    const updates: Record<string, string> = {
      updated_at: new Date().toISOString(),
    };
    const nextUsername = (body.newUsername || existing.username).trim().toLowerCase();
    const nextDisplay = (body.displayName || existing.display_name).trim();
    if (nextUsername.length < 3) {
      return NextResponse.json({ error: "Username must be at least 3 characters." }, { status: 400 });
    }
    updates.username = nextUsername;
    updates.display_name = nextDisplay || "Site Administrator";

    if (body.newPassword && body.newPassword.trim().length > 0) {
      if (body.newPassword.length < 6) {
        return NextResponse.json({ error: "New password must be at least 6 characters." }, { status: 400 });
      }
      updates.password_hash = hashPassword(body.newPassword);
    }

    const { error } = await supabase
      .from("admin_users")
      .update(updates)
      .eq("id", existing.id);

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    const token = signSession({
      id: existing.id,
      username: updates.username,
      display_name: updates.display_name,
    });

    const res = NextResponse.json({
      ok: true,
      user: {
        id: existing.id,
        username: updates.username,
        display_name: updates.display_name,
      },
    });
    res.cookies.set(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 7 * 24 * 60 * 60,
    });
    return res;
  } catch (err) {
    console.error("Admin profile update error:", err);
    return NextResponse.json({ error: "Update failed" }, { status: 500 });
  }
}
