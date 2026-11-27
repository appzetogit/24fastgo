import { useEffect } from 'react';
import { prefersReducedMotion } from '../brand/motion';

/**
 * Marks elements under `rootRef` that carry `data-reveal` as "pending" only if
 * they start below the fold, then flips each to "in" as it scrolls into view.
 * CSS (ui.css) animates the change with transform and opacity.
 *
 * Content is visible by default: nothing is hidden unless this runs, and
 * nothing already on screen is hidden at all. Reduced motion skips it.
 */
export default function useReveal(rootRef, deps = []) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
      return undefined;
    }

    const items = [...root.querySelectorAll('[data-reveal]')].filter(
      (el) => el.dataset.reveal !== 'in' && el.getBoundingClientRect().top > window.innerHeight,
    );
    items.forEach((el) => {
      el.dataset.reveal = 'pending';
    });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.dataset.reveal = 'in';
          io.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px -12% 0px' },
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
