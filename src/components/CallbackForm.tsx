"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { BN_HOME } from "@/data/translations-bn";
import { useLanguage } from "@/context/LanguageContext";

interface CallbackFormProps {
  source?: string;
}

export function CallbackForm({ source = "homepage" }: CallbackFormProps) {
  const { isBn } = useLanguage();
  const cb = BN_HOME.callback;

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [pickup, setPickup] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/callback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, pickup, source }),
      });
      const json = (await res.json()) as { message?: string; error?: string };

      if (!res.ok) {
        setStatus("error");
        setFeedback(
          json.error || "Could not submit your request. Please call 01793-249305."
        );
        return;
      }

      setStatus("success");
      setFeedback(
        isBn
          ? cb.successFallback
          : json.message || "Request received. A dispatcher will call you back shortly."
      );
      setName("");
      setPhone("");
      setPickup("");
    } catch {
      setStatus("error");
      setFeedback("Network error. For an emergency, call 01793-249305 directly.");
    }
  }

  return (
    <div id="callback" className="pebble p-7 sm:p-10">
      <h3 className="serif text-2xl font-semibold text-[var(--ink)] sm:text-[1.75rem]">
        {isBn ? cb.title : "Planning a discharge or district trip?"}
      </h3>
      <p className="mt-2 text-sm text-[var(--body)] sm:text-base">
        {isBn
          ? cb.sub
          : "Planning ahead? Leave your number and a dispatcher will call you back."}
      </p>

      {status === "success" ? (
        <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50/80 p-5 text-emerald-900">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
            <div>
              <p className="font-semibold">
                {isBn ? cb.successTitle : "Callback request sent"}
              </p>
              <p className="mt-1 text-sm text-emerald-800">{feedback}</p>
              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="mt-3 text-xs font-semibold text-emerald-700 underline underline-offset-4"
              >
                {isBn ? cb.sendAnother : "Send another request"}
              </button>
            </div>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          <input type="hidden" name="source" value={source} />
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor={`cb-name-${source}`}
                className="mb-1.5 block text-sm font-medium text-[var(--ink)]"
              >
                {isBn ? cb.name : "Name"}
              </label>
              <input
                id={`cb-name-${source}`}
                name="name"
                type="text"
                required
                maxLength={80}
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="h-12 w-full rounded-2xl border border-[var(--line)] bg-white px-4 text-base text-[var(--ink)] outline-none transition focus:border-[var(--blue)] focus:ring-4 focus:ring-[var(--blue-soft)]"
              />
            </div>

            <div>
              <label
                htmlFor={`cb-phone-${source}`}
                className="mb-1.5 block text-sm font-medium text-[var(--ink)]"
              >
                {isBn ? cb.phone : "Phone"}
              </label>
              <input
                id={`cb-phone-${source}`}
                name="phone"
                type="tel"
                required
                minLength={6}
                maxLength={20}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="h-12 w-full rounded-2xl border border-[var(--line)] bg-white px-4 text-base text-[var(--ink)] outline-none transition focus:border-[var(--blue)] focus:ring-4 focus:ring-[var(--blue-soft)]"
              />
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor={`cb-pickup-${source}`}
                className="mb-1.5 block text-sm font-medium text-[var(--ink)]"
              >
                {isBn ? cb.pickup : "Pickup location"}
              </label>
              <input
                id={`cb-pickup-${source}`}
                name="pickup"
                type="text"
                required
                maxLength={160}
                value={pickup}
                onChange={(e) => setPickup(e.target.value)}
                className="h-12 w-full rounded-2xl border border-[var(--line)] bg-white px-4 text-base text-[var(--ink)] outline-none transition focus:border-[var(--blue)] focus:ring-4 focus:ring-[var(--blue-soft)]"
              />
            </div>
          </div>

          {status === "error" && (
            <p className="rounded-xl bg-red-50 px-4 py-2.5 text-sm text-red-700">
              {feedback}
            </p>
          )}

          <div>
            <button
              type="submit"
              disabled={status === "submitting"}
              className="inline-flex items-center gap-2.5 rounded-full bg-[var(--ink)] px-7 py-3.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-black disabled:opacity-60"
            >
              <span>
                {status === "submitting"
                  ? isBn
                    ? cb.submitting
                    : "Sending..."
                  : isBn
                    ? cb.submit
                    : "Request a call back"}
              </span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <p className="text-xs italic text-[var(--body)]">
            {isBn ? cb.emergencyNote : "For an emergency, call. It's faster."}
          </p>
        </form>
      )}
    </div>
  );
}
