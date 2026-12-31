"use client";

import {
  useEffect,
  useRef,
  useState,
  type FocusEvent,
  type KeyboardEvent,
  type TouchEvent,
} from "react";
import { portfolioData } from "@/data/portfolio";
import { useReducedMotion } from "@/lib/use-reduced-motion";

const AUTOPLAY_MS = 5000;
const SWIPE_THRESHOLD = 48;
const RECOMMENDATIONS = portfolioData.recommendations.filter(
  (item) => !item.isPlaceholder,
);
const COUNT = RECOMMENDATIONS.length;

export function Recommendations() {
  const [index, setIndex] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focusPaused, setFocusPaused] = useState(false);
  const [pageHidden, setPageHidden] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const reducedMotion = useReducedMotion();
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    const updateVisibility = () => setPageHidden(document.hidden);
    updateVisibility();
    document.addEventListener("visibilitychange", updateVisibility);
    return () => document.removeEventListener("visibilitychange", updateVisibility);
  }, []);

  useEffect(() => {
    if (reducedMotion || userPaused || hovered || focusPaused || pageHidden || COUNT < 2) {
      return;
    }
    const timer = window.setTimeout(() => {
      setIndex((current) => (current + 1) % COUNT);
    }, AUTOPLAY_MS);
    return () => window.clearTimeout(timer);
  }, [index, reducedMotion, userPaused, hovered, focusPaused, pageHidden]);

  if (COUNT === 0) return null;

  const goTo = (next: number) => {
    const normalized = ((next % COUNT) + COUNT) % COUNT;
    setIndex(normalized);
    setAnnouncement(
      `Recommendation ${normalized + 1} of ${COUNT}: ${RECOMMENDATIONS[normalized].author}`,
    );
  };

  const step = (delta: number) => goTo(index + delta);

  const togglePause = () => {
    const nextPaused = !userPaused;
    setUserPaused(nextPaused);
    if (!nextPaused) setFocusPaused(false);
  };

  const handleFocus = (event: FocusEvent<HTMLDivElement>) => {
    const target = event.target;
    if (target instanceof Element && target.matches(":focus-visible")) {
      setFocusPaused(true);
    }
  };

  const handleBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setFocusPaused(false);
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      step(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      step(1);
    }
  };

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    const startX = touchStartX.current;
    touchStartX.current = null;
    if (startX === null) return;
    const deltaX = (event.changedTouches[0]?.clientX ?? startX) - startX;
    if (Math.abs(deltaX) >= SWIPE_THRESHOLD) step(deltaX < 0 ? 1 : -1);
  };

  return (
    <section id="recommendations" className="relative border-b border-[var(--line)]">
      <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <div className="reveal max-w-2xl">
          <h2 className="font-display text-4xl font-bold leading-[1.08] text-[var(--fg)] sm:text-5xl">
            Recommendations
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[var(--muted)] sm:text-lg">
            Words from engineering leaders and collaborators who have worked with me.
          </p>
        </div>

        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Recommendations"
          className="mx-auto mt-10 max-w-3xl"
          onPointerEnter={() => setHovered(true)}
          onPointerLeave={() => setHovered(false)}
          onFocus={handleFocus}
          onBlur={handleBlur}
          onKeyDown={handleKeyDown}
        >
          <div
            className="grid grid-cols-1"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            {RECOMMENDATIONS.map((rec, slideIndex) => {
              const active = slideIndex === index;
              const initials = rec.author
                .split(" ")
                .filter(Boolean)
                .slice(0, 2)
                .map((part) => part[0])
                .join("")
                .toUpperCase();
              return (
                <div
                  key={rec.id}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${slideIndex + 1} of ${COUNT}`}
                  aria-hidden={active ? undefined : true}
                  className={`col-start-1 row-start-1 min-w-0 transition-opacity duration-300 ease-out motion-reduce:transition-none ${
                    active ? "opacity-100" : "pointer-events-none opacity-0"
                  }`}
                >
                  <figure className="card-surface spot-card flex h-full flex-col justify-between rounded-3xl p-6 sm:p-10">
                    <div>
                      <span
                        aria-hidden="true"
                        className="block font-display text-5xl leading-none text-[var(--accent)]"
                      >
                        &ldquo;
                      </span>
                      <blockquote className="-mt-2 max-w-[62ch] text-base leading-relaxed text-[var(--fg)] sm:text-lg lg:text-xl">
                        {rec.quote}
                      </blockquote>
                    </div>
                    <figcaption className="mt-7 flex items-center gap-3 border-t border-[var(--line)] pt-5 text-sm">
                      <span
                        aria-hidden="true"
                        className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[var(--accent)] to-[var(--accent-strong)] font-display text-sm font-bold text-[var(--accent-ink)]"
                      >
                        {initials}
                      </span>
                      <div className="min-w-0">
                        <p className="font-display text-base font-bold text-[var(--fg)]">
                          {rec.author}
                        </p>
                        <p className="text-[var(--muted)]">{rec.role}</p>
                        <p className="mt-0.5 text-xs text-[var(--muted)]">{rec.relationship}</p>
                      </div>
                    </figcaption>
                  </figure>
                </div>
              );
            })}
          </div>

          {COUNT > 1 && (
            <div className="mt-5 flex flex-wrap items-center justify-between gap-x-3 gap-y-3 sm:mt-6">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label="Previous recommendation"
                  className="btn-ghost pressable inline-flex h-11 w-11 items-center justify-center"
                >
                  <svg
                    aria-hidden="true"
                    width="18"
                    height="18"
                    viewBox="0 0 18 18"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M11 4 6 9l5 5" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label="Next recommendation"
                  className="btn-ghost pressable inline-flex h-11 w-11 items-center justify-center"
                >
                  <svg
                    aria-hidden="true"
                    width="18"
                    height="18"
                    viewBox="0 0 18 18"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M7 4l5 5-5 5" />
                  </svg>
                </button>
              </div>

              <div className="flex items-center gap-1">
                {RECOMMENDATIONS.map((rec, dotIndex) => (
                  <button
                    key={rec.id}
                    type="button"
                    onClick={() => goTo(dotIndex)}
                    aria-label={`Show recommendation ${dotIndex + 1} of ${COUNT}: ${rec.author}`}
                    aria-current={dotIndex === index ? "true" : undefined}
                    className="inline-flex h-11 w-11 items-center justify-center"
                  >
                    <span
                      aria-hidden="true"
                      className={`block h-2 rounded-full transition-[width,background-color] duration-300 motion-reduce:transition-none ${
                        dotIndex === index
                          ? "w-6 bg-[var(--accent)]"
                          : "w-2 bg-[var(--line-strong)]"
                      }`}
                    />
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="hidden text-sm tabular-nums text-[var(--muted)] sm:inline"
                >
                  {index + 1} / {COUNT}
                </span>
                {!reducedMotion && (
                  <button
                    type="button"
                    onClick={togglePause}
                    aria-label={userPaused ? "Resume autoplay" : "Pause autoplay"}
                    className="btn-ghost pressable inline-flex h-11 w-11 items-center justify-center"
                  >
                    {userPaused ? (
                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                        <path d="M4 2.5v11a.5.5 0 0 0 .78.42l8.5-5.5a.5.5 0 0 0 0-.84l-8.5-5.5A.5.5 0 0 0 4 2.5Z" />
                      </svg>
                    ) : (
                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                        <rect x="4" y="2.5" width="3" height="11" rx="1" />
                        <rect x="9" y="2.5" width="3" height="11" rx="1" />
                      </svg>
                    )}
                  </button>
                )}
              </div>
            </div>
          )}

          <p role="status" aria-live="polite" aria-atomic="true" className="visually-hidden">
            {announcement}
          </p>
        </div>
      </div>
    </section>
  );
}
