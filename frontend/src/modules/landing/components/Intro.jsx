import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import BrandMark from '../brand/BrandMark';
import { GSAP_EASE, prefersReducedMotion } from '../brand/motion';
import { introAlreadyPlayed, markIntroDone } from '../hooks/introGate';

/**
 * First-visit intro. It starts on the same frame as the boot screen in
 * index.html (navy, mark centred at 72px), gives the mark one "pull away" -
 * the bar surges forward and settles - then the mark travels into its place in
 * the header while the navy lifts off the page.
 *
 * About 0.9s. The page is rendered underneath the whole time; this only covers
 * it, and a hard timeout removes it whatever happens to the timeline. Skipped
 * on repeat visits within the session and under reduced motion.
 */

const HARD_TIMEOUT_MS = 2500;
const HEADER_MARK = '.navbar-header .fg-logo__mark';

export default function Intro() {
  const rootRef = useRef(null);
  const [gone, setGone] = useState(() => introAlreadyPlayed() || prefersReducedMotion());

  useEffect(() => {
    // The boot class has done its job once React is on screen.
    document.documentElement.classList.remove('fg-boot');

    if (gone) {
      markIntroDone();
      return undefined;
    }

    const root = rootRef.current;
    const mark = root.querySelector('.fg-intro__mark');
    const bar = mark.querySelector('.fg-mark__bar');
    const target = document.querySelector(HEADER_MARK);
    let finished = false;

    const finish = () => {
      if (finished) return;
      finished = true;
      if (target) target.style.opacity = '';
      setGone(true);
      markIntroDone();
    };

    const hardStop = setTimeout(finish, HARD_TIMEOUT_MS);
    // The header's own mark waits, hidden, for the travelling one to land.
    if (target) target.style.opacity = '0';

    let tl;
    const raf = requestAnimationFrame(() => {
      const from = mark.getBoundingClientRect();
      const to = target?.getBoundingClientRect();

      tl = gsap.timeline({ onComplete: finish, delay: 0.1 });
      tl.to(bar, { x: 18, duration: 0.16, ease: GSAP_EASE.go })
        .to(bar, { x: 0, duration: 0.22, ease: GSAP_EASE.swing });

      if (to && to.width) {
        tl.to(
          mark,
          {
            x: to.left - from.left,
            y: to.top - from.top,
            scale: to.width / from.width,
            transformOrigin: '0 0',
            duration: 0.45,
            ease: GSAP_EASE.swing,
          },
          '-=0.06',
        );
      }
      tl.to(root.querySelector('.fg-intro__veil'), { opacity: 0, duration: 0.35, ease: 'power1.out' }, '-=0.3');
    });

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(hardStop);
      tl?.kill();
      if (target) target.style.opacity = '';
    };
    // Runs once: the intro is a one-shot on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (gone) return null;

  return (
    <div className="fg-intro" ref={rootRef} aria-hidden="true">
      <div className="fg-intro__veil" />
      <div className="fg-intro__stage">
        <BrandMark className="fg-intro__mark" />
      </div>
    </div>
  );
}
