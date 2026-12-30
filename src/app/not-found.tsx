import type { Metadata } from "next";
import Link from "next/link";
import { portfolioData } from "@/data/portfolio";

export const metadata: Metadata = {
  title: `Page not found | ${portfolioData.profile.name}`,
  description: "This URL doesn't match a page on Marcello Ryan's portfolio.",
};

export default function NotFound() {
  const { profile } = portfolioData;

  return (
    <main className="relative flex min-h-svh items-center px-5 py-16">
      <div className="card-surface spot-card mx-auto w-full max-w-2xl rounded-3xl p-6 sm:p-10">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center gap-2.5 text-[var(--fg)] no-underline"
        >
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--accent)] to-[var(--accent-strong)] font-display text-sm font-bold tracking-tight text-[var(--accent-ink)]">
            {profile.initials}
          </span>
          <span className="font-display text-base font-semibold tracking-tight">
            {profile.name}
          </span>
        </Link>

        <p className="mt-10 text-sm font-semibold text-[var(--accent)]">404</p>
        <h1
          id="main-heading"
          tabIndex={-1}
          className="hero-title mt-2 font-display text-4xl font-bold leading-tight sm:text-5xl"
        >
          Page not found
        </h1>
        <p className="mt-3 text-lg leading-relaxed text-[var(--muted)]">
          This URL doesn&apos;t match a page on the site.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/"
            className="pressable btn-primary inline-flex min-h-[48px] items-center px-6 text-base font-semibold"
          >
            Back to home
          </Link>
          <Link
            href="/#work"
            className="pressable btn-ghost inline-flex min-h-[48px] items-center px-6 text-base font-semibold"
          >
            See selected work
          </Link>
        </div>
      </div>
    </main>
  );
}
