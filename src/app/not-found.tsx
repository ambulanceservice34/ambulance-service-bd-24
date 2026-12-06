import Link from "next/link";
import { CallCtaButton } from "@/components/ActionButtons";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-[680px] flex-col items-center px-5 py-24 text-center">
      <span className="eyebrow-warm">404</span>
      <h1 className="mt-3 text-4xl font-semibold text-[var(--ink)] sm:text-5xl">
        Page not found
      </h1>
      <p className="mt-4 text-base text-[var(--body)]">
        If you need an ambulance right now, call our 24/7 hotline directly. Or
        return to our homepage to see all ambulance services.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <CallCtaButton />
        <Link
          href="/"
          className="rounded-full border border-[var(--line)] bg-white px-6 py-3.5 text-sm font-semibold text-[var(--ink)] hover:bg-[var(--tint)]"
        >
          Back to homepage
        </Link>
      </div>
    </div>
  );
}
