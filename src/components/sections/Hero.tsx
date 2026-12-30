import { SystemLandscape } from "@/components/sections/SystemLandscape";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { portfolioData } from "@/data/portfolio";

export function Hero() {
  const { profile, heroMetrics } = portfolioData;

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[var(--line)]"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="hero-aura" />
        <div className="hero-layer absolute -right-[18%] -top-[44%] h-[min(880px,125vw)] w-[min(880px,125vw)] opacity-70 sm:-top-[40%] lg:-right-[8%] lg:-top-[58%]">
          <svg
            className="hero-rings"
            viewBox="0 0 800 800"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient
                id="hero-ring-stroke"
                x1="0"
                y1="0"
                x2="1"
                y2="1"
              >
                <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.55" />
                <stop offset="55%" stopColor="var(--accent)" stopOpacity="0.14" />
                <stop offset="100%" stopColor="var(--status)" stopOpacity="0.32" />
              </linearGradient>
              <radialGradient id="hero-ring-core" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.16" />
                <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
              </radialGradient>
            </defs>
            <circle cx="400" cy="400" r="380" fill="url(#hero-ring-core)" />
            <circle
              cx="400"
              cy="400"
              r="150"
              stroke="url(#hero-ring-stroke)"
              strokeWidth="1.4"
            />
            <circle
              cx="400"
              cy="400"
              r="240"
              stroke="url(#hero-ring-stroke)"
              strokeWidth="1.2"
              strokeDasharray="2 10"
            />
            <circle
              cx="400"
              cy="400"
              r="340"
              stroke="url(#hero-ring-stroke)"
              strokeWidth="1"
            />
            <circle
              cx="400"
              cy="400"
              r="450"
              stroke="url(#hero-ring-stroke)"
              strokeWidth="0.75"
              strokeOpacity="0.6"
            />
            <path
              d="M 400 60 A 340 340 0 0 1 740 400"
              stroke="var(--accent)"
              strokeWidth="2.2"
              strokeLinecap="round"
              opacity="0.75"
            />
            <circle cx="740" cy="400" r="4.5" fill="var(--status)" />
            <circle cx="400" cy="60" r="3" fill="var(--accent)" />
          </svg>
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-24">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="hero-enter min-w-0 lg:col-span-7 lg:col-start-1 lg:row-start-1 xl:col-span-6 xl:row-span-2">
            <h1
              id="main-heading"
              tabIndex={-1}
              className="hero-title font-display text-[2.6rem] font-bold leading-[1.02] tracking-[-0.035em] sm:text-6xl lg:text-[4.35rem]"
            >
              {profile.name}
              <span className="hero-role mt-3 block text-xl font-semibold leading-snug tracking-tight sm:text-2xl lg:text-[1.7rem] xl:text-[1.5rem]">
                {profile.headline}
              </span>
            </h1>
            <p className="mt-3 text-base font-medium text-[var(--muted)]">
              {profile.location} · {profile.experienceSpan} in production delivery
            </p>

            <p className="mt-6 max-w-[58ch] text-lg leading-relaxed text-[var(--fg)] sm:text-xl">
              {profile.valueProposition}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <MagneticButton
                href="#work"
                className="btn-primary px-7 py-3.5 text-base font-semibold"
              >
                Case Studies
              </MagneticButton>
              <a
                href={profile.cvPath}
                download={profile.cvFilename}
                className="pressable btn-ghost inline-flex min-h-[48px] items-center justify-center px-6 py-3 text-base font-semibold"
              >
                Download CV
              </a>
            </div>

          </div>

          <dl className="hero-enter card-surface min-w-0 grid gap-6 p-6 sm:grid-cols-3 sm:gap-4 lg:col-span-7 lg:col-start-1 lg:row-start-2 xl:col-span-6 xl:col-start-7 xl:row-start-2">
            {heroMetrics.map((metric) => (
              <div
                key={metric.label}
                className="flex min-w-0 flex-col space-y-1 sm:border-l sm:border-[var(--line)] sm:pl-4 sm:first:border-l-0 sm:first:pl-0"
              >
                <dt className="text-sm font-semibold text-[var(--fg)]">
                  {metric.label}
                </dt>
                <dd className="stat-value order-first pb-1 font-display text-4xl font-bold leading-none tracking-tight sm:text-[1.85rem] lg:text-[2rem] xl:text-[1.7rem]">
                  {metric.value}
                </dd>
                <dd className="pt-0.5 text-sm leading-snug text-[var(--muted)]">
                  {metric.detail}
                </dd>
              </div>
            ))}
          </dl>

          <div
            className="hero-enter min-w-0 lg:col-span-5 lg:col-start-8 lg:row-start-1 xl:col-span-6 xl:col-start-7"
            style={{ animationDelay: "120ms" }}
          >
            <SystemLandscape />
          </div>
        </div>
      </div>
    </section>
  );
}
