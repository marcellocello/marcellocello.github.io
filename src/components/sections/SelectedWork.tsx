"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { CaseStudyDrawer } from "@/components/sections/CaseStudyDrawer";
import { portfolioData } from "@/data/portfolio";
import type { CaseStudy } from "@/data/schema";
import { loadGsap } from "@/lib/gsap";
import { useReducedMotion } from "@/lib/use-reduced-motion";

const CASE_HASH_PREFIX = "#case-";

function setCaseHash(projectId: string | null) {
  const { pathname, search, hash } = window.location;
  if (projectId === null && !hash.startsWith(CASE_HASH_PREFIX)) return;
  const nextUrl = projectId
    ? `${pathname}${search}${CASE_HASH_PREFIX}${projectId}`
    : `${pathname}${search}`;
  if (`${pathname}${search}${hash}` !== nextUrl) {
    window.history.replaceState(null, "", nextUrl);
  }
}

export function SelectedWork() {
  const projects = portfolioData.selectedWork;
  const reducedMotion = useReducedMotion();

  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [sourceRect, setSourceRect] = useState<DOMRect | null>(null);
  const [hoveredProject, setHoveredProject] = useState<CaseStudy | null>(null);
  const [activeCardId, setActiveCardId] = useState<string | null>(null);
  const [canHover, setCanHover] = useState(false);

  const previewRef = useRef<HTMLDivElement>(null);
  const triggerRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const lastTriggerIdRef = useRef<string | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setCanHover(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const syncFromHash = () => {
      const { hash } = window.location;
      const slug = hash.startsWith(CASE_HASH_PREFIX)
        ? hash.slice(CASE_HASH_PREFIX.length)
        : null;
      const index = slug
        ? projects.findIndex((project) => project.id === slug)
        : -1;
      if (index >= 0) {
        lastTriggerIdRef.current = projects[index].id;
        setHoveredProject(null);
        setSourceRect(null);
        setActiveIndex(index);
      } else {
        setActiveIndex(null);
      }
    };

    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, [projects]);

  const handleOpen = (index: number, buttonEl: HTMLButtonElement | null) => {
    const project = projects[index];
    lastTriggerIdRef.current = project.id;
    setSourceRect(buttonEl ? buttonEl.getBoundingClientRect() : null);
    setHoveredProject(null);
    setActiveCardId(null);
    setActiveIndex(index);
    setCaseHash(project.id);
  };

  const handleClose = useCallback(() => {
    setActiveIndex(null);
    setSourceRect(null);
    setCaseHash(null);
    const triggerId = lastTriggerIdRef.current;
    if (triggerId) {
      requestAnimationFrame(() => {
        triggerRefs.current[triggerId]?.focus();
      });
    }
  }, []);

  const movePreview = (event: React.PointerEvent<HTMLElement>) => {
    if (!canHover || reducedMotion || !previewRef.current) return;
    const x = Math.min(window.innerWidth - 340, event.clientX + 24);
    const y = Math.min(window.innerHeight - 230, Math.max(24, event.clientY - 100));
    void loadGsap().then(({ gsap }) => {
      if (!previewRef.current) return;
      gsap.to(previewRef.current, {
        x,
        y,
        duration: 0.24,
        ease: "power3.out",
        overwrite: "auto",
      });
    });
  };

  return (
    <section id="work" className="relative border-b border-[var(--line)]">
      <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <div className="reveal max-w-2xl">
          <h2 className="font-display text-4xl font-bold leading-[1.08] text-[var(--fg)] sm:text-5xl">
            Work Projects
          </h2>
          <p className="mt-3 text-lg leading-relaxed text-[var(--muted)]">
            A system that I have launched for a local government, enterprise clients,
            manufacturing company, and more.
          </p>
        </div>

        <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-3">
          {projects.map((project, index) => {
            return (
              <article
                key={project.id}
                onPointerEnter={(event) => {
                  if (canHover && event.pointerType === "mouse") {
                    setHoveredProject(project);
                    setActiveCardId(project.id);
                    movePreview(event);
                  }
                }}
                onPointerMove={(event) => {
                  if (canHover && event.pointerType === "mouse") {
                    movePreview(event);
                  }
                }}
                onPointerLeave={() => {
                  setHoveredProject((current) =>
                    current?.id === project.id ? null : current,
                  );
                  setActiveCardId((current) =>
                    current === project.id ? null : current,
                  );
                }}
                onFocus={() => setActiveCardId(project.id)}
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                    setActiveCardId((current) =>
                      current === project.id ? null : current,
                    );
                  }
                }}
                data-dimmed={
                  activeCardId && activeCardId !== project.id ? "true" : undefined
                }
                className="card-surface spot-card group flex h-full flex-col justify-between"
              >
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-semibold text-[var(--accent)]">
                    {project.domain}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-bold leading-tight text-[var(--fg)]">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-snug text-[var(--muted)]">
                    {project.clientContext}
                  </p>

                  <dl className="mt-5 space-y-2 border-y border-[var(--line)] py-4">
                    <div className="flex items-baseline justify-between gap-4">
                      <dt className="text-xs font-semibold text-[var(--muted)]">
                        {project.metrics[0].label}
                      </dt>
                      <dd className="shrink-0 text-right font-display text-2xl font-bold leading-none text-[var(--fg)]">
                        {project.metrics[0].value}
                      </dd>
                    </div>
                    {project.metrics.slice(1).map((metric) => (
                      <div
                        key={metric.label}
                        className="flex items-baseline justify-between gap-4"
                      >
                        <dt className="text-sm text-[var(--muted)]">{metric.label}</dt>
                        <dd className="shrink-0 text-right text-sm font-semibold text-[var(--fg)]">
                          {metric.value}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <div className="mt-4 max-w-[60ch] space-y-2 text-base leading-relaxed text-[var(--fg)]">
                    {project.summary.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </div>

                <div className="card-footer flex items-center justify-end px-6 py-4">
                  <button
                    ref={(node) => {
                      triggerRefs.current[project.id] = node;
                    }}
                    type="button"
                    onClick={(event) => handleOpen(index, event.currentTarget)}
                    className="btn-ghost pressable inline-flex min-h-[44px] items-center gap-2 px-4 text-sm font-semibold"
                  >
                    <span>Open case study</span>
                    <svg
                      aria-hidden="true"
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transform-none motion-reduce:transition-none"
                    >
                      <path d="M2.5 8h11" />
                      <path d="M9 3.5 13.5 8 9 12.5" />
                    </svg>
                  </button>
                </div>

                {/* Readable fallback without JavaScript */}
                <noscript>
                  <div className="card-footer space-y-3 p-6 text-sm text-[var(--fg)]">
                    <div>
                      <strong>Context:</strong>
                      {project.context.map((paragraph) => (
                        <p key={paragraph} className="mt-1">
                          {paragraph}
                        </p>
                      ))}
                    </div>
                    <div>
                      <strong>Architecture decisions:</strong>
                      <ul className="mt-1 list-disc space-y-1 pl-5">
                        {project.architectureDecisions.map((item) => (
                          <li key={item.title}>
                            <strong>{item.title}:</strong> {item.detail}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <strong>Outcome:</strong>
                      {project.outcome.map((paragraph) => (
                        <p key={paragraph} className="mt-1">
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </div>
                </noscript>
              </article>
            );
          })}
        </div>
      </div>

      {/* Desktop cursor-following hover preview */}
      {canHover && !reducedMotion && (
        <div
          ref={previewRef}
          aria-hidden="true"
          className={`pointer-events-none fixed left-0 top-0 z-30 w-[320px] overflow-hidden rounded-2xl border border-[var(--card-border)] bg-[var(--surface-elevated)] p-2.5 shadow-[0_30px_70px_-25px_rgba(0,0,0,0.55)] transition-opacity duration-150 ${
            hoveredProject && activeIndex === null ? "opacity-100" : "opacity-0"
          }`}
        >
          {hoveredProject && (
            <>
              <Image
                src={hoveredProject.previewImage}
                alt=""
                width={640}
                height={400}
                className="block h-auto w-full rounded-xl border border-[var(--line)]"
              />
              <p className="mt-2.5 px-1 pb-0.5 text-xs font-semibold text-[var(--fg)]">
                {hoveredProject.domain} — {hoveredProject.title}
              </p>
            </>
          )}
        </div>
      )}

      <CaseStudyDrawer
        project={activeIndex !== null ? projects[activeIndex] : null}
        sourceRect={sourceRect}
        onClose={handleClose}
      />
    </section>
  );
}
