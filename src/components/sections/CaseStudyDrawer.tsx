"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { CaseStudy } from "@/data/schema";
import { loadGsap } from "@/lib/gsap";
import { useReducedMotion } from "@/lib/use-reduced-motion";

interface CaseStudyDrawerProps {
  project: CaseStudy | null;
  sourceRect: DOMRect | null;
  onClose: () => void;
  onSelectProject: (direction: "prev" | "next") => void;
}

export function CaseStudyDrawer({
  project,
  sourceRect,
  onClose,
  onSelectProject,
}: CaseStudyDrawerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (!project) {
      if (dialog.open) dialog.close();
      return;
    }

    if (!dialog.open) {
      dialog.showModal();
    }
    dialog.scrollTop = 0;

    if (reducedMotion) return;

    let cancelled = false;
    void loadGsap().then(({ gsap }) => {
      if (cancelled || !dialog.open) return;
      if (sourceRect) {
        const targetRect = dialog.getBoundingClientRect();
        const dx = sourceRect.left - targetRect.left;
        const dy = sourceRect.top - targetRect.top;
        const sx = Math.max(0.28, sourceRect.width / Math.max(1, targetRect.width));
        const sy = Math.max(0.2, sourceRect.height / Math.max(1, targetRect.height));

        gsap.killTweensOf(dialog);
        gsap.fromTo(
          dialog,
          {
            x: dx,
            y: dy,
            scaleX: sx,
            scaleY: sy,
            opacity: 0.72,
            transformOrigin: "top left",
          },
          {
            x: 0,
            y: 0,
            scaleX: 1,
            scaleY: 1,
            opacity: 1,
            duration: 0.42,
            ease: "power3.out",
            clearProps: "transform,opacity",
          },
        );
      } else {
        gsap.fromTo(
          dialog,
          { x: 36, opacity: 0.85 },
          { x: 0, opacity: 1, duration: 0.28, ease: "power2.out", clearProps: "transform,opacity" },
        );
      }
    });

    return () => {
      cancelled = true;
    };
  }, [project, sourceRect, reducedMotion]);

  // Fallback light-dismiss for Safari (no <dialog closedby="any"> support yet)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      onClose();
    };

    const handleBackdropClick = (event: MouseEvent) => {
      if ("closedBy" in HTMLDialogElement.prototype) return;
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const inside =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!inside) {
        dialog.close();
      }
    };

    dialog.addEventListener("close", handleClose);
    dialog.addEventListener("click", handleBackdropClick);
    return () => {
      dialog.removeEventListener("close", handleClose);
      dialog.removeEventListener("click", handleBackdropClick);
    };
  }, [onClose]);

  const requestClose = () => {
    dialogRef.current?.close();
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="case-drawer-title"
      {...({ closedby: "any" } as React.DialogHTMLAttributes<HTMLDialogElement>)}
      className="case-drawer"
    >
      <div className="flex min-h-full flex-col">
        {project && (
          <>
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-[var(--line)] bg-[var(--surface-elevated)] px-6 py-5 sm:px-8">
              <div>
                <p className="text-sm font-semibold text-[var(--accent)]">
                  {project.domain}
                </p>
                <h2
                  id="case-drawer-title"
                  className="mt-1 font-display text-2xl font-bold leading-tight text-[var(--fg)] sm:text-3xl"
                >
                  {project.title}
                </h2>
                <p className="mt-1 text-sm text-[var(--muted)]">
                  {project.clientContext} · {project.period}
                </p>
              </div>
              <button
                type="button"
                onClick={requestClose}
                className="btn-ghost pressable inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center"
              >
                <span className="visually-hidden">Close case study drawer</span>
                <svg
                  aria-hidden="true"
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <line x1="3" y1="3" x2="15" y2="15" />
                  <line x1="15" y1="3" x2="3" y2="15" />
                </svg>
              </button>
            </div>

            <div className="flex-1 space-y-8 px-6 py-6 sm:px-8">
              <div className="overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--bg)]">
                <Image
                  src={project.previewImage}
                  alt={project.previewAlt}
                  width={640}
                  height={400}
                  className="block h-auto w-full"
                />
              </div>

              <dl className="grid gap-3 sm:grid-cols-3">
                {project.metrics.map((metric) => (
                  <div key={metric.label} className="soft-card flex flex-col p-4">
                    <dt className="text-xs font-semibold text-[var(--muted)]">
                      {metric.label}
                    </dt>
                    <dd className="order-first font-display text-2xl font-bold text-[var(--fg)]">
                      {metric.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <section className="space-y-2">
                <h3 className="font-display text-xl font-semibold text-[var(--fg)]">
                  Outcome
                </h3>
                <p className="max-w-[65ch] text-base leading-relaxed text-[var(--fg)] sm:text-lg">
                  {project.outcome}
                </p>
              </section>

              <section className="space-y-2 border-t border-[var(--line)] pt-6">
                <h3 className="font-display text-xl font-semibold text-[var(--fg)]">
                  Context
                </h3>
                <p className="max-w-[65ch] text-base leading-relaxed text-[var(--fg)]">
                  {project.context}
                </p>
              </section>

              <section className="space-y-4 border-t border-[var(--line)] pt-6">
                <h3 className="font-display text-xl font-semibold text-[var(--fg)]">
                  Architecture Decisions
                </h3>
                <ol className="space-y-3" role="list">
                  {project.architectureDecisions.map((decision, index) => (
                    <li key={decision.title} className="soft-card flex gap-3 p-4">
                      <span
                        aria-hidden="true"
                        className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--accent)] text-xs font-bold text-[var(--accent-ink)]"
                      >
                        {index + 1}
                      </span>
                      <div>
                        <p className="font-display text-base font-semibold text-[var(--fg)]">
                          {decision.title}
                        </p>
                        <p className="mt-1 text-sm leading-relaxed text-[var(--muted)]">
                          {decision.detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </section>

              <div className="space-y-3 border-t border-[var(--line)] pt-5">
                <p className="text-sm font-semibold text-[var(--fg)]">Stack</p>
                <ul className="flex flex-wrap gap-2" role="list">
                  {project.stack.map((item) => (
                    <li
                      key={item}
                      className="soft-card rounded-full px-3 py-1 text-xs font-medium text-[var(--fg)]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
                {project.dataNote && (
                  <p className="soft-card flex items-start gap-2 px-3.5 py-3 text-xs leading-relaxed text-[var(--muted)]">
                    <span
                      aria-hidden="true"
                      className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[var(--status)]"
                    />
                    <span>Note: {project.dataNote}</span>
                  </p>
                )}
              </div>
            </div>

            <div className="card-footer flex items-center justify-between gap-3 px-6 py-4 sm:px-8">
              <button
                type="button"
                onClick={() => onSelectProject("prev")}
                className="btn-ghost pressable inline-flex min-h-[44px] items-center px-5 text-sm font-semibold"
              >
                Previous project
              </button>
              <button
                type="button"
                onClick={() => onSelectProject("next")}
                className="btn-primary pressable inline-flex min-h-[44px] items-center px-5 text-sm font-semibold"
              >
                Next project
              </button>
            </div>
          </>
        )}
      </div>
    </dialog>
  );
}
