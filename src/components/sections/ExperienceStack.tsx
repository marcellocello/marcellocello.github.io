"use client";

import { useEffect, useRef } from "react";
import { portfolioData } from "@/data/portfolio";
import { loadGsap } from "@/lib/gsap";
import { useReducedMotion } from "@/lib/use-reduced-motion";

type Role = (typeof portfolioData.experience.roles)[number];

export function ExperienceStack() {
  const { roles, stackGroups, compliance, education, certifications, mobileApps } =
    portfolioData.experience;
  const timelineRef = useRef<HTMLDivElement>(null);
  const progressRailRef = useRef<HTMLSpanElement>(null);
  const reducedMotion = useReducedMotion();

  const [currentRole, ...earlierRoles] = roles;

  useEffect(() => {
    const container = timelineRef.current;
    const rail = progressRailRef.current;
    if (!container || !rail) return;

    if (reducedMotion) {
      rail.style.transform = "scaleY(1)";
      return;
    }

    let cancelled = false;
    let cleanup: (() => void) | undefined;

    void loadGsap().then(({ gsap, ScrollTrigger }) => {
      if (cancelled) return;
      const ctx = gsap.context(() => {
        gsap.fromTo(
          rail,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            transformOrigin: "top center",
            scrollTrigger: {
              trigger: container,
              start: "top 75%",
              end: "bottom 65%",
              scrub: 0.4,
            },
          },
        );
      }, container);

      cleanup = () => {
        ctx.revert();
        ScrollTrigger.refresh();
      };
    });

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, [reducedMotion]);

  useEffect(() => {
    const handleToggle = () => {
      void loadGsap().then(({ ScrollTrigger }) => ScrollTrigger.refresh());
    };
    document.addEventListener("toggle", handleToggle, true);
    return () => document.removeEventListener("toggle", handleToggle, true);
  }, []);

  const renderRole = (entry: Role, isCurrent: boolean) => (
    <li
      key={entry.id}
      className={`relative ${isCurrent ? "card-surface p-5 sm:p-6" : "soft-card p-5 sm:p-6"}`}
    >
      <span
        aria-hidden="true"
        className={`absolute -left-8 top-6 h-4 w-4 rounded-full border-2 ${
          isCurrent
            ? "border-[var(--accent)] bg-[var(--status)]"
            : "border-[var(--accent)] bg-[var(--bg)]"
        }`}
      />
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h4 className="font-display text-xl font-bold text-[var(--fg)]">
          {entry.role}
        </h4>
        <span className="text-sm font-semibold text-[var(--accent)]">
          {entry.period}
        </span>
      </div>
      <p className="mt-0.5 text-sm font-medium text-[var(--muted)]">
        {entry.company}
        {entry.concurrentNote ? ` · ${entry.concurrentNote}` : ""}
      </p>
      <ul className="mt-3 list-disc space-y-1.5 pl-4 text-sm leading-relaxed text-[var(--fg)]">
        {entry.highlights.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
    </li>
  );

  return (
    <section id="experience" className="relative border-b border-[var(--line)]">
      <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <div className="reveal max-w-2xl">
          <h2 className="font-display text-4xl font-bold leading-[1.08] text-[var(--fg)] sm:text-5xl">
            Experience &amp; stack
          </h2>
          <p className="mt-3 text-lg leading-relaxed text-[var(--muted)]">
            Career progression from frontend and Flutter delivery to technical leadership and
            ISO-audited system delivery.
          </p>
        </div>

        <div className="mt-12 grid items-start gap-12 lg:grid-cols-12">
          {/* Scroll-linked timeline column */}
          <div className="min-w-0 lg:col-span-7">
            <h3 className="font-display text-xl font-bold text-[var(--fg)]">
              Work timeline
            </h3>
            <div ref={timelineRef} className="relative mt-6 pl-8">
              {/* Static track rail */}
              <span
                aria-hidden="true"
                className="absolute bottom-2 left-[7px] top-2 w-[2px] bg-[var(--line-strong)]"
              />
              {/* ScrollTrigger scrub fill rail */}
              <span
                ref={progressRailRef}
                aria-hidden="true"
                className="absolute bottom-2 left-[7px] top-2 w-[2px] origin-top bg-[var(--accent)]"
                style={{ transform: "scaleY(0)" }}
              />

              <ol className="space-y-8" role="list">
                {currentRole && renderRole(currentRole, true)}
              </ol>

              {earlierRoles.length > 0 && (
                <details className="group mt-8">
                  <summary className="soft-card pressable flex min-h-[48px] cursor-pointer list-none items-center gap-2 rounded-xl px-4 text-sm font-semibold text-[var(--fg)] hover:border-[var(--accent)] [&::-webkit-details-marker]:hidden">
                    <span
                      aria-hidden="true"
                      className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-[var(--line-strong)] leading-none text-[var(--accent)] group-open:hidden"
                    >
                      +
                    </span>
                    <span
                      aria-hidden="true"
                      className="hidden h-5 w-5 items-center justify-center rounded-full border border-[var(--line-strong)] leading-none text-[var(--accent)] group-open:inline-flex"
                    >
                      −
                    </span>
                    Earlier roles ({earlierRoles.length})
                  </summary>
                  <ol className="mt-5 space-y-4" role="list">
                    {earlierRoles.map((entry) => renderRole(entry, false))}
                  </ol>
                </details>
              )}
            </div>
          </div>

          {/* Right column: ISO compliance, grouped stack, education, certifications */}
          <div className="min-w-0 space-y-5 lg:col-span-5">
            <div className="card-surface spot-card rounded-3xl p-6">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-xl font-bold text-[var(--fg)]">
                  ISO 9001 &amp; 27001
                </h3>
                <span className="rounded-full bg-[var(--status)] px-2.5 py-1 text-xs font-bold text-[var(--status-ink)]">
                  100% compliant
                </span>
              </div>
              <dl className="mt-4 space-y-4">
                {compliance.map((item) => (
                  <div
                    key={item.standard}
                    className="border-t border-[var(--line)] pt-3"
                  >
                    <dt className="flex items-baseline justify-between gap-2 font-display text-base font-bold text-[var(--fg)]">
                      <span>{item.standard}</span>
                      <span className="text-xs font-semibold text-[var(--accent)]">
                        {item.auditor}
                      </span>
                    </dt>
                    <dd className="mt-1 text-sm leading-relaxed text-[var(--muted)]">
                      {item.scope}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <details className="group">
              <summary className="soft-card pressable flex min-h-[48px] cursor-pointer list-none items-center justify-between gap-2 rounded-xl px-4 [&::-webkit-details-marker]:hidden">
                <span className="font-display text-xl font-bold text-[var(--fg)]">
                  Stack by group
                </span>
                <span
                  aria-hidden="true"
                  className="text-lg leading-none text-[var(--accent)] group-open:hidden"
                >
                  +
                </span>
                <span
                  aria-hidden="true"
                  className="hidden text-lg leading-none text-[var(--accent)] group-open:inline"
                >
                  −
                </span>
              </summary>
              <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                {stackGroups.map((group) => (
                  <div
                    key={group.group}
                    className="soft-card p-4"
                  >
                    <h4 className="text-sm font-bold text-[var(--fg)]">
                      {group.group}
                    </h4>
                    <p className="mt-1 text-sm leading-relaxed text-[var(--muted)]">
                      {group.items.join(" · ")}
                    </p>
                  </div>
                ))}
              </div>
            </details>

            <details className="group">
              <summary className="soft-card pressable flex min-h-[48px] cursor-pointer list-none items-center justify-between gap-2 rounded-xl px-4 [&::-webkit-details-marker]:hidden">
                <span className="font-display text-lg font-bold text-[var(--fg)]">
                  Shipped mobile apps
                </span>
                <span
                  aria-hidden="true"
                  className="text-lg leading-none text-[var(--accent)] group-open:hidden"
                >
                  +
                </span>
                <span
                  aria-hidden="true"
                  className="hidden text-lg leading-none text-[var(--accent)] group-open:inline"
                >
                  −
                </span>
              </summary>
              <p className="mt-3 text-xs leading-relaxed text-[var(--muted)]">
                Store links cover public releases and apps in store review. Additional client apps are private/internal and not listed on Google Play or the App Store.
              </p>
              <div className="soft-card mt-2 px-4 text-sm text-[var(--fg)]">
                <ul className="divide-y divide-[var(--line)]" role="list">
                  {mobileApps.map((app) => (
                    <li
                      key={app.name}
                      className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 py-2.5"
                    >
                      <span className="min-w-0">
                        <span className="block font-medium">{app.name}</span>
                        <span className="block text-xs text-[var(--muted)]">
                          {app.platforms}
                          {app.context ? ` · ${app.context}` : ""}
                        </span>
                      </span>
                      <span className="flex flex-wrap items-center gap-2">
                        {app.links?.map((link) => {
                          const label = link.store === "play" ? "Google Play" : "App Store";
                          return (
                            <a
                              key={link.store}
                              href={link.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${app.name} on ${label}`}
                              className="pressable inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[var(--line)] px-3 text-xs font-semibold text-[var(--accent)] hover:border-[var(--accent)]"
                            >
                              {label}
                              <svg
                                aria-hidden="true"
                                width="12"
                                height="12"
                                viewBox="0 0 12 12"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              >
                                <path d="M4.5 2.5h5v5M9.5 2.5 3 9" />
                              </svg>
                            </a>
                          );
                        })}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </details>

            <div className="card-surface rounded-2xl p-5">
              <h3 className="font-display text-lg font-bold text-[var(--fg)]">
                Education
              </h3>
              <p className="mt-2 text-sm font-semibold text-[var(--fg)]">
                {education.degree}
              </p>
              <p className="text-sm text-[var(--muted)]">
                {education.institution} · {education.period} · {education.gpa}
              </p>
            </div>

            <div className="card-surface rounded-2xl p-5">
              <h3 className="font-display text-lg font-bold text-[var(--fg)]">
                Certifications
              </h3>
              <ul className="mt-2 space-y-2 text-sm text-[var(--fg)]" role="list">
                {certifications.map((cert) => (
                  <li key={cert.name} className="leading-snug">
                    <span className="font-medium">{cert.name}</span>
                    <span className="block text-xs text-[var(--muted)]">
                      {cert.issuer}
                      {cert.date ? ` · ${cert.date}` : ""}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
