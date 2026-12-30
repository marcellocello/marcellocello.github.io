"use client";

import type { gsap as GsapInstance } from "gsap";
import type { DrawSVGPlugin as DrawSVGPluginInstance } from "gsap/DrawSVGPlugin";
import type { MotionPathPlugin as MotionPathPluginInstance } from "gsap/MotionPathPlugin";
import type { ScrambleTextPlugin as ScrambleTextPluginInstance } from "gsap/ScrambleTextPlugin";
import type { ScrollTrigger as ScrollTriggerInstance } from "gsap/ScrollTrigger";

export interface GsapBundle {
  gsap: typeof GsapInstance;
  ScrollTrigger: typeof ScrollTriggerInstance;
  DrawSVGPlugin: typeof DrawSVGPluginInstance;
  MotionPathPlugin: typeof MotionPathPluginInstance;
  ScrambleTextPlugin: typeof ScrambleTextPluginInstance;
}

async function createBundle(): Promise<GsapBundle> {
  const [
    gsapModule,
    scrollTriggerModule,
    drawSvgModule,
    motionPathModule,
    scrambleTextModule,
  ] = await Promise.all([
    import("gsap"),
    import("gsap/ScrollTrigger"),
    import("gsap/DrawSVGPlugin"),
    import("gsap/MotionPathPlugin"),
    import("gsap/ScrambleTextPlugin"),
  ]);

  const gsap = gsapModule.gsap ?? gsapModule.default;
  const { ScrollTrigger } = scrollTriggerModule;
  const { DrawSVGPlugin } = drawSvgModule;
  const { MotionPathPlugin } = motionPathModule;
  const { ScrambleTextPlugin } = scrambleTextModule;

  gsap.registerPlugin(
    ScrollTrigger,
    DrawSVGPlugin,
    MotionPathPlugin,
    ScrambleTextPlugin,
  );

  return { gsap, ScrollTrigger, DrawSVGPlugin, MotionPathPlugin, ScrambleTextPlugin };
}

let bundlePromise: Promise<GsapBundle> | null = null;

export function loadGsap(): Promise<GsapBundle> {
  if (!bundlePromise) {
    bundlePromise = createBundle().catch((error) => {
      bundlePromise = null;
      throw error;
    });
  }
  return bundlePromise;
}
