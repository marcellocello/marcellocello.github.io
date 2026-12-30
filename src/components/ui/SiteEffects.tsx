"use client";

import { useEffect, useRef } from "react";

export function SiteEffects() {
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bar = progressRef.current;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const heroRoot = document.getElementById("top");

    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      if (!bar) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      bar.style.transform = `scaleX(${progress})`;
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    let pointerRaf = 0;
    let pointerX = 0;
    let pointerY = 0;
    let pointerTarget: EventTarget | null = null;

    const applyPointer = () => {
      pointerRaf = 0;
      const target =
        pointerTarget instanceof Element
          ? pointerTarget.closest<HTMLElement>(".spot-card")
          : null;
      if (target) {
        const rect = target.getBoundingClientRect();
        target.style.setProperty("--spot-x", `${pointerX - rect.left}px`);
        target.style.setProperty("--spot-y", `${pointerY - rect.top}px`);
      }

      if (reducedMotion || !heroRoot) return;
      const rect = heroRoot.getBoundingClientRect();
      if (pointerY < rect.top || pointerY > rect.bottom) return;
      const px = (pointerX / window.innerWidth - 0.5).toFixed(3);
      const py = ((pointerY - rect.top) / Math.max(1, rect.height) - 0.5).toFixed(3);
      heroRoot.style.setProperty("--px", px);
      heroRoot.style.setProperty("--py", py);
    };

    const onPointerMove = (event: PointerEvent) => {
      pointerX = event.clientX;
      pointerY = event.clientY;
      pointerTarget = event.target;
      if (!pointerRaf) pointerRaf = requestAnimationFrame(applyPointer);
    };

    const resetHeroParallax = () => {
      if (!heroRoot) return;
      heroRoot.style.setProperty("--px", "0");
      heroRoot.style.setProperty("--py", "0");
    };

    if (finePointer) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
    }
    document.documentElement.addEventListener("pointerleave", resetHeroParallax);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      if (pointerRaf) cancelAnimationFrame(pointerRaf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("pointerleave", resetHeroParallax);
    };
  }, []);

  return <div ref={progressRef} className="scroll-progress" aria-hidden="true" />;
}
