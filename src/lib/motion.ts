import type { Transition } from "motion/react";

/** Matches the --ease-out-soft token in globals.css. */
export const EASE_OUT_SOFT: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const motionDurations = {
  micro: 0.18,
  base: 0.35,
  reveal: 0.55,
  image: 0.65,
  mask: 0.9,
} as const;

function tween(duration: number, delay: number): Transition {
  return { duration, delay, ease: EASE_OUT_SOFT };
}

/** Editorial text reveal: a short, single-axis settle. */
export function buildReveal(delay = 0) {
  return {
    hidden: { opacity: 0, y: 12 },
    visible: { opacity: 1, y: 0, transition: tween(motionDurations.reveal, delay) },
  };
}

/** Media reveal: same language, a touch lighter so large images do not shift. */
export function buildImageReveal(delay = 0) {
  return {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0, transition: tween(motionDurations.image, delay) },
  };
}

/**
 * Aperture reveal for large photographs: the frame starts slightly inset and
 * settles to full bleed. Transform-free, so big images never shift layout.
 */
export function buildImageMaskReveal(delay = 0) {
  return {
    hidden: { opacity: 0, clipPath: "inset(7% 4% 7% 4%)" },
    visible: {
      opacity: 1,
      clipPath: "inset(0% 0% 0% 0%)",
      transition: tween(motionDurations.mask, delay),
    },
  };
}

/** Trigger slightly early so content is already settling as it enters the viewport. */
export const revealViewport = { once: true, amount: 0.15 } as const;
