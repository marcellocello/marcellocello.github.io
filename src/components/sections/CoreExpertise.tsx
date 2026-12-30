"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { portfolioData } from "@/data/portfolio";
import { loadGsap } from "@/lib/gsap";
import { useReducedMotion } from "@/lib/use-reduced-motion";

export function CoreExpertise() {
  const items = portfolioData.coreExpertise;
  const [activeId, setActiveId] = useState(items[0].id);
  const reducedMotion = useReducedMotion();
  const svgRef = useRef<SVGSVGElement>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const paths = svg.querySelectorAll<SVGElement>("[data-draw-line]");
    const nodes = svg.querySelectorAll<SVGElement>("[data-draw-node]");

    if (reducedMotion) {
      paths.forEach((p) => {
        p.style.strokeDashoffset = "0";
      });
      return;
    }

    let cancelled = false;
    let stopTweens: (() => void) | undefined;

    void loadGsap().then(({ gsap }) => {
      if (cancelled) return;
      gsap.killTweensOf(paths);
      gsap.killTweensOf(nodes);

      gsap.fromTo(
        paths,
        { drawSVG: "0%" },
        {
          drawSVG: "100%",
          duration: 0.55,
          stagger: 0.08,
          ease: "power2.out",
        },
      );

      gsap.fromTo(
        nodes,
        { y: 4 },
        {
          y: 0,
          duration: 0.3,
          stagger: 0.05,
          ease: "power2.out",
          clearProps: "transform",
        },
      );

      stopTweens = () => {
        gsap.killTweensOf(paths);
        gsap.killTweensOf(nodes);
      };
    });

    return () => {
      cancelled = true;
      stopTweens?.();
    };
  }, [activeId, reducedMotion]);

  const nodeCoords = [
    { x: 24, y: 36 },
    { x: 296, y: 36 },
    { x: 296, y: 166 },
    { x: 24, y: 166 },
  ];

  const selectTab = (index: number) => {
    const next = items[(index + items.length) % items.length];
    setActiveId(next.id);
    tabRefs.current[next.id]?.focus();
  };

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    switch (event.key) {
      case "ArrowDown":
      case "ArrowRight":
        event.preventDefault();
        selectTab(index + 1);
        break;
      case "ArrowUp":
      case "ArrowLeft":
        event.preventDefault();
        selectTab(index - 1);
        break;
      case "Home":
        event.preventDefault();
        selectTab(0);
        break;
      case "End":
        event.preventDefault();
        selectTab(items.length - 1);
        break;
    }
  };

  return (
    <section id="expertise" className="relative border-b border-[var(--line)]">
      <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <div className="reveal max-w-2xl">
          <h2 className="font-display text-4xl font-bold leading-[1.08] text-[var(--fg)] sm:text-5xl">
            Core expertise
          </h2>
          <p className="mt-3 text-lg leading-relaxed text-[var(--muted)]">
            Four working disciplines across the delivery lifecycle. Hover, focus, or tap a row
            to trace how its blueprint connects.
          </p>
        </div>

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-12">
          <div
            className="min-w-0 space-y-2 lg:col-span-5"
            role="tablist"
            aria-label="Expertise areas"
            aria-orientation="vertical"
          >
            {items.map((item, index) => {
              const isActive = item.id === activeId;
              return (
                <button
                  key={item.id}
                  ref={(node) => {
                    tabRefs.current[item.id] = node;
                  }}
                  id={`expertise-tab-${item.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`expertise-panel-${item.id}`}
                  tabIndex={isActive ? 0 : -1}
                  onMouseEnter={() => setActiveId(item.id)}
                  onFocus={() => setActiveId(item.id)}
                  onClick={() => setActiveId(item.id)}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                  className={`pressable flex w-full flex-col items-start rounded-2xl border px-4 py-4 text-left transition-all ${
                    isActive
                      ? "card-surface text-[var(--fg)]"
                      : "border-transparent bg-transparent text-[var(--muted)] hover:bg-[var(--soft-bg)] hover:text-[var(--fg)]"
                  }`}
                >
                  <span className="flex w-full items-center justify-between gap-3">
                    <span className="font-display text-xl font-bold leading-snug">
                      {item.title}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`h-2.5 w-2.5 shrink-0 rounded-full transition-colors ${
                        isActive
                          ? "bg-[var(--status)]"
                          : "border border-[var(--line-strong)]"
                      }`}
                    />
                  </span>
                  <span className="mt-1.5 text-sm leading-relaxed text-[var(--muted)]">
                    {item.summary}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="reveal min-w-0 lg:col-span-7">
            {items.map((item) => {
              const isActive = item.id === activeId;
              return (
                <div
                  key={item.id}
                  id={`expertise-panel-${item.id}`}
                  role="tabpanel"
                  aria-labelledby={`expertise-tab-${item.id}`}
                  hidden={!isActive}
                  className="card-surface spot-card min-w-0 rounded-3xl p-5 sm:p-8"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--line)] pb-4">
                    <h3 className="font-display text-2xl font-bold text-[var(--fg)] sm:text-3xl">
                      {item.title}
                    </h3>
                    <span className="rounded-full border border-[var(--card-border)] bg-[var(--soft-bg)] px-3 py-1 text-xs font-semibold text-[var(--accent)]">
                      Active blueprint
                    </span>
                  </div>

                  <div className="mt-6">
                    <svg
                      ref={isActive ? svgRef : undefined}
                      viewBox="0 0 540 264"
                      className="h-auto w-full"
                      role="img"
                      aria-label={`Blueprint flow for ${item.title}: ${item.nodes.map((n) => n.label).join(" to ")}`}
                    >
                      <defs>
                        <linearGradient
                          id={`flow-accent-${item.id}`}
                          gradientUnits="userSpaceOnUse"
                          x1="0"
                          y1="0"
                          x2="540"
                          y2="264"
                        >
                          <stop offset="0%" stopColor="var(--accent)" />
                          <stop offset="100%" stopColor="var(--accent-strong)" />
                        </linearGradient>
                      </defs>

                      {/* Connecting flow lines drawn via GSAP DrawSVG */}
                      <path
                        data-draw-line
                        d="M 244 72 L 296 72"
                        fill="none"
                        stroke={`url(#flow-accent-${item.id})`}
                        strokeWidth="2.4"
                        strokeLinecap="round"
                      />
                      <path
                        data-draw-line
                        d="M 406 108 L 406 166"
                        fill="none"
                        stroke={`url(#flow-accent-${item.id})`}
                        strokeWidth="2.4"
                        strokeLinecap="round"
                      />
                      <path
                        data-draw-line
                        d="M 296 202 L 244 202"
                        fill="none"
                        stroke={`url(#flow-accent-${item.id})`}
                        strokeWidth="2.4"
                        strokeLinecap="round"
                      />
                      <path
                        data-draw-line
                        d="M 134 166 L 134 108"
                        fill="none"
                        stroke="var(--status)"
                        strokeWidth="1.6"
                        strokeDasharray="5 4"
                        strokeLinecap="round"
                      />

                      {/* Arrowheads */}
                      <polygon points="296,72 287,67 287,77" fill="var(--accent)" />
                      <polygon points="406,166 401,157 411,157" fill="var(--accent)" />
                      <polygon points="244,202 253,197 253,207" fill="var(--accent)" />

                      {item.nodes.map((node, idx) => {
                        const pos = nodeCoords[idx];
                        const isTerminal = idx === 3;
                        return (
                          <g key={node.id} transform={`translate(${pos.x}, ${pos.y})`}>
                            <g data-draw-node>
                              <rect
                                width="220"
                                height="72"
                                rx="14"
                                fill="var(--surface-elevated)"
                                stroke={isTerminal ? "var(--status)" : "var(--accent)"}
                                strokeOpacity={isTerminal ? "0.9" : "0.45"}
                                strokeWidth={isTerminal ? "1.8" : "1.2"}
                              />
                              <circle
                                cx="200"
                                cy="18"
                                r="3.5"
                                fill={isTerminal ? "var(--status)" : "var(--accent)"}
                              />
                              <text
                                x="20"
                                y="34"
                                fill="var(--fg)"
                                fontFamily="var(--font-sans), sans-serif"
                                fontSize="15"
                                fontWeight="700"
                              >
                                {node.label}
                              </text>
                              <text
                                x="20"
                                y="55"
                                fill="var(--muted)"
                                fontFamily="var(--font-sans), sans-serif"
                                fontSize="12"
                              >
                                {node.sublabel}
                              </text>
                            </g>
                          </g>
                        );
                      })}
                    </svg>
                  </div>

                  <div className="mt-6 space-y-3 border-t border-[var(--line)] pt-5">
                    <p className="text-sm leading-relaxed text-[var(--fg)]">
                      <strong>Layer note:</strong> {item.layerNote}
                    </p>
                    <p className="text-sm leading-relaxed text-[var(--muted)]">
                      <strong className="text-[var(--fg)]">Evidence from CV:</strong> {item.proof}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* All four blueprints summarized cleanly if JS is disabled */}
        <noscript>
          <div className="mt-8 grid gap-4 border-t border-[var(--line-strong)] pt-6 md:grid-cols-2">
            {items.map((item) => (
              <div key={item.id} className="soft-card p-5">
                <h3 className="font-display text-lg font-bold">{item.title}</h3>
                <p className="mt-1 text-sm text-[var(--muted)]">{item.layerNote}</p>
                <p className="mt-2 text-xs font-medium text-[var(--fg)]">
                  Flow: {item.nodes.map((n) => n.label).join(" -> ")}
                </p>
              </div>
            ))}
          </div>
        </noscript>
      </div>
    </section>
  );
}
