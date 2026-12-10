"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowLeft, Lock, LogIn } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";

export function AdminLogin({
  onSuccess,
}: {
  onSuccess: (user: { id: string; username: string; display_name: string }) => void;
}) {
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        user?: { id: string; username: string; display_name: string };
      };
      if (!res.ok || !data.user) {
        setError(data.error || "Invalid credentials.");
        setLoading(false);
        return;
      }
      onSuccess(data.user);
    } catch {
      setError("Network error while logging in.");
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#f0f0f1] px-4 py-12 font-sans">
      <div className="w-full max-w-[400px]">
        <div className="mb-6 flex justify-center">
          <BrandLogo variant="light" className="h-14 w-auto" />
        </div>

        <div className="rounded-lg border border-[#c3c4c7] bg-white p-7 shadow-sm">
          <div className="mb-5 flex items-center gap-2 text-sm font-semibold text-[#1d2327]">
            <Lock className="h-4 w-4 text-[#2271b1]" />
            <span>Admin Dashboard Login</span>
          </div>

          {error && (
            <div className="mb-4 border-l-4 border-[#d63638] bg-[#fcf0f1] px-3.5 py-2.5 text-sm text-[#1d2327]">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="wp-user"
                className="mb-1.5 block text-sm font-medium text-[#1d2327]"
              >
                Username
              </label>
              <input
                id="wp-user"
                type="text"
                required
                autoComplete="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="h-11 w-full rounded border border-[#8c8f94] bg-white px-3 text-base text-[#1d2327] outline-none focus:border-[#2271b1] focus:ring-2 focus:ring-[#2271b1]/25"
              />
            </div>

            <div>
              <label
                htmlFor="wp-pass"
                className="mb-1.5 block text-sm font-medium text-[#1d2327]"
              >
                Password
              </label>
              <input
                id="wp-pass"
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-11 w-full rounded border border-[#8c8f94] bg-white px-3 text-base text-[#1d2327] outline-none focus:border-[#2271b1] focus:ring-2 focus:ring-[#2271b1]/25"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded bg-[#2271b1] px-4 text-sm font-semibold text-white transition hover:bg-[#135e96] disabled:opacity-60"
            >
              <LogIn className="h-4 w-4" />
              <span>{loading ? "Signing in..." : "Log In"}</span>
            </button>
          </form>
        </div>

        <div className="mt-5 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#50575e] hover:text-[#2271b1]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Go to Ambulance Service BD 24</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
