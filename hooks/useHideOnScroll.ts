'use client';

import { useEffect, useState, type RefObject } from 'react';

/**
 * Tracks vertical scroll direction and reports whether a top-pinned element
 * should hide. Hides only while scrolling *down* past `threshold`; any upward
 * scroll (or returning near the top) reveals it. A change of direction counts
 * only after `TURN_PX`, so a wobbling thumb does not flicker the bar, and the
 * rubber-band bounce at either end of an iPhone page is ignored.
 *
 * By default it watches `window` scroll. Pass `target` to watch an inner
 * scroll container instead (e.g. the recipe modal's scroll surface), so the
 * hook works for content that scrolls inside an overlay rather than the page.
 *
 * Pages/containers that never scroll (e.g. the fixed-map `/` route) keep their
 * scroll offset at 0, so this hook never reports `true` there.
 */
const TURN_PX = 10;

export function useHideOnScroll(
  threshold = 64,
  target?: RefObject<HTMLElement | null> | null,
): boolean {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const el = target?.current ?? null;
    const source: HTMLElement | Window = el ?? window;
    const getY = () => {
      const [y, max] = el
        ? [el.scrollTop, el.scrollHeight - el.clientHeight]
        : [window.scrollY, document.documentElement.scrollHeight - window.innerHeight];
      return Math.max(0, Math.min(y, max));
    };

    // The furthest point reached in the current direction.
    let turn = getY();
    let down = false;
    let ticking = false;

    const update = () => {
      ticking = false;
      const y = getY();

      if (y < threshold) {
        turn = y;
        down = false;
        setHidden(false);
      } else if (down ? y > turn : y < turn) {
        turn = y;
      } else if (Math.abs(y - turn) > TURN_PX) {
        turn = y;
        down = !down;
        setHidden(down);
      }
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    source.addEventListener('scroll', onScroll, { passive: true });
    return () => source.removeEventListener('scroll', onScroll);
  }, [threshold, target]);

  return hidden;
}
