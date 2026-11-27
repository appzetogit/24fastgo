import { useEffect, useRef } from 'react';
import BrandMark from './BrandMark';

/**
 * The mark with its road running on to the edge of the container. The road
 * draws out from the bend the first time the band scrolls into view; until
 * then, and wherever that cannot run, it is simply drawn.
 */
export default function RoadBand({ className = '', title }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    // Already on screen: leave it drawn rather than flash it away and back.
    if (el.getBoundingClientRect().top < window.innerHeight) return undefined;

    el.dataset.reveal = 'pending';
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.dataset.reveal = 'in';
        io.disconnect();
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={`fg-road-band ${className}`.trim()}>
      <BrandMark className="fg-road-band__mark" title={title} />
      <span className="fg-road-band__strip" aria-hidden="true" />
    </div>
  );
}
