'use client';

import { useEffect, useState, type RefObject } from 'react';
import { useHideOnScroll } from '@/hooks/useHideOnScroll';
import { useModalScrollRef } from './ModalScrollContext';

export interface JumpTarget {
  label: string;
  ref: RefObject<HTMLElement | null>;
}

interface Props {
  /** The bar appears once this has scrolled off the top. */
  titleRef: RefObject<HTMLElement | null>;
  targets: JumpTarget[];
  onJump: (el: HTMLElement | null) => void;
  inModal?: boolean;
}

/* A little past the sections' scroll-margins (RecipeDetail), so a section
   counts as in view as soon as a jump lands on it. */
const READING_LINE = { page: 160, modal: 100 };

/**
 * Phones, read mode: Ingredients / Method / Notes, stuck to the top once the
 * title has gone (audit 2026-12 N6). It takes no room in the page (a
 * zero-height sticky line with the bar hung from it), so nothing shifts when
 * it appears. On the full page it rides under the navbar and moves with it as
 * that hides and returns; in the overlay it leaves room for the sheet's
 * grabber above and its two round buttons at the right, which stay on top.
 */
export default function JumpBar({ titleRef, targets, onJump, inModal = false }: Props) {
  const modalScroll = useModalScrollRef();
  const navHidden = useHideOnScroll();
  const [shown, setShown] = useState(false);
  const [current, setCurrent] = useState<string | null>(null);

  useEffect(() => {
    const box = inModal ? modalScroll?.current ?? null : null;
    const source: HTMLElement | Window = box ?? window;
    let frame = 0;

    const measure = () => {
      frame = 0;
      const top = box ? box.getBoundingClientRect().top : 0;
      const title = titleRef.current?.getBoundingClientRect();
      setShown(!!title && title.bottom < top + (box ? 0 : 64));
      const line = top + (box ? READING_LINE.modal : READING_LINE.page);
      const here = targets.find(({ ref }) => {
        const r = ref.current?.getBoundingClientRect();
        return !!r && r.top <= line && r.bottom > line;
      });
      setCurrent(here?.label ?? null);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(measure); };

    measure();
    source.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      source.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [inModal, modalScroll, targets, titleRef]);

  const place = inModal
    ? 'pt-4 pr-24'
    : navHidden
      ? 'translate-y-0'
      : 'translate-y-16 sm:translate-y-20';

  return (
    <div className={`sticky top-0 h-0 md:hidden print:hidden ${inModal ? 'z-10' : 'z-30'}`}>
      <nav
        aria-label="On this page"
        data-jump-bar={shown ? 'shown' : undefined}
        className={`absolute -inset-x-4 top-0 flex gap-1 border-b border-line bg-surface px-2.5 sm:-inset-x-6 sm:px-4 transition-[transform,opacity,visibility] duration-300 ease-out motion-reduce:transition-none ${place} ${
          shown ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        {targets.map(({ label, ref }) => {
          const here = current === label;
          return (
            <button
              key={label}
              type="button"
              aria-current={here ? 'true' : undefined}
              onClick={() => onJump(ref.current)}
              className={`h-11 rounded-sm px-2 text-[15px] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-teal ${
                here
                  ? 'font-semibold text-terracotta shadow-[inset_0_-2px_0_var(--color-terracotta)]'
                  : 'text-brown-dark'
              }`}
            >
              {label}
            </button>
          );
        })}
      </nav>
    </div>
  );
}
