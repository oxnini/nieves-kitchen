'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { DropCap } from '@/components/courtyard';

/** Roughly what four phone lines hold, for the first paint; the real answer is
    measured as soon as the page is live. */
const FOUR_LINES_OF_TEXT = 170;

/**
 * The lede: the recipe's description, drop-cap-able. `dropcap` is opt-in per
 * recipe to keep the type discipline tight; when set, the lede opens with the
 * terracotta Newsreader drop cap. (The italic pull-quote now captions the hero
 * plate instead of sitting here.) Justified with hyphenation, so both margins
 * line up across the full column (user pick in /dev/recipe-header, 2026-10-09).
 *
 * Below md it folds to four lines with "Read more" (audit 2026-12 N6), so the
 * ingredients are not a screen and a half away. The fold is a height, not
 * line-clamp, which would turn the paragraph into a flex box and lose the drop
 * cap's float. The words are always all in the page.
 */
export default function DescriptionBlock({
  description,
  dropcap = false,
}: {
  description?: string;
  dropcap?: boolean;
}) {
  const trimmed = description?.trim() ?? '';
  const id = useId();
  const foldRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [tooLong, setTooLong] = useState(trimmed.length > FOUR_LINES_OF_TEXT);

  useEffect(() => {
    const el = foldRef.current;
    if (!el) return;
    const measure = () => {
      const text = el.firstElementChild;
      if (!text) return;
      const line = parseFloat(getComputedStyle(text).lineHeight);
      setTooLong(text.scrollHeight > line * 4 + 2);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [trimmed]);

  if (!trimmed) return <div className="mb-8" />;

  const folded = tooLong && !open;
  // Four lines of each paragraph style below: 1.7 and 1.75 line heights. The
  // last line fades, which says there is more better than a hard cut.
  const fold = dropcap ? 'max-md:max-h-[122px]' : 'max-md:max-h-[119px] max-md:sm:max-h-[126px]';

  return (
    <div className="mb-8 print:hidden">
      <div
        ref={foldRef}
        id={id}
        className={folded ? `max-md:overflow-hidden ${fold} max-md:[mask-image:linear-gradient(to_bottom,#000_70%,rgb(0_0_0/0.25))]` : ''}
      >
        {dropcap && trimmed.length > 1 ? (
          <DropCap className="text-justify hyphens-auto">{trimmed}</DropCap>
        ) : (
          <p className="font-body text-[17px] sm:text-[18px] text-brown-dark leading-[1.75] text-justify hyphens-auto">
            {trimmed}
          </p>
        )}
      </div>
      {tooLong && (
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls={id}
          className="-mb-3 inline-flex min-h-11 items-center rounded text-[15px] text-teal underline decoration-teal/40 underline-offset-4 hover:decoration-teal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal md:hidden"
        >
          {open ? 'Read less' : 'Read more'}
        </button>
      )}
    </div>
  );
}
