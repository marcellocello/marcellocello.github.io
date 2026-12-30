"use client";

import { useState } from "react";
import { portfolioData } from "@/data/portfolio";

export function SkillsMarquee() {
  const [paused, setPaused] = useState(false);
  const { skillsMarquee } = portfolioData;

  return (
    <section
      aria-label="Capabilities marquee"
      className="relative w-full overflow-x-clip border-y border-[var(--line)]"
    >
      <div className="mx-auto flex w-full min-w-0 max-w-6xl items-center gap-4 px-5 py-4 md:px-8">
        <button
          type="button"
          onClick={() => setPaused((prev) => !prev)}
          aria-pressed={paused}
          className="btn-ghost pressable inline-flex min-h-[44px] shrink-0 items-center gap-2 px-4 text-xs font-semibold"
        >
          {paused ? (
            <>
              <svg aria-hidden="true" width="10" height="10" viewBox="0 0 10 10" fill="currentColor">
                <polygon points="1,0 10,5 1,10" />
              </svg>
              <span>Play</span>
            </>
          ) : (
            <>
              <svg aria-hidden="true" width="10" height="10" viewBox="0 0 10 10" fill="currentColor">
                <rect x="1" y="0" width="3" height="10" />
                <rect x="6" y="0" width="3" height="10" />
              </svg>
              <span>Pause</span>
            </>
          )}
        </button>

        <div className="marquee-viewport min-w-0 flex-1 overflow-hidden py-1">
          <div className="marquee-track items-center gap-7" data-paused={paused}>
            <ul className="flex shrink-0 items-center gap-7 pr-7" role="list">
              {skillsMarquee.map((skill) => (
                <li
                  key={skill}
                  className="flex shrink-0 items-center gap-7 whitespace-nowrap text-sm font-semibold tracking-tight text-[var(--fg)]"
                >
                  <span>{skill}</span>
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
                  />
                </li>
              ))}
            </ul>
            <ul
              className="marquee-duplicate flex shrink-0 items-center gap-7 pr-7"
              aria-hidden="true"
            >
              {skillsMarquee.map((skill) => (
                <li
                  key={`dup-${skill}`}
                  className="flex shrink-0 items-center gap-7 whitespace-nowrap text-sm font-semibold tracking-tight text-[var(--fg)]"
                >
                  <span>{skill}</span>
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
