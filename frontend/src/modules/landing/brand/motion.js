/**
 * Motion tokens for JS animation (gsap), mirroring brand.css. Durations are in
 * seconds, as gsap takes them.
 */

export const EASE_GO = 'cubic-bezier(0.2, 0.8, 0.2, 1)';
export const EASE_SWING = 'cubic-bezier(0.65, 0, 0.35, 1)';

export const DUR = {
  tap: 0.16,
  move: 0.28,
  enter: 0.48,
  intro: 0.9,
};

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/** The same curves as named gsap eases, for timelines. */
export const GSAP_EASE = {
  go: 'power3.out',
  swing: 'power2.inOut',
};
