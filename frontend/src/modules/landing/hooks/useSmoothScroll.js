/**
 * Programmatic scroll for route changes.
 *
 * This used to also install Lenis inertial scrolling. It was dropped in the
 * redesign: it took over the wheel, fought keyboard and find-in-page scrolling,
 * and the site does not need it. Native scrolling, smooth unless the visitor
 * asked for reduced motion.
 */
export function scrollToTop() {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
}
