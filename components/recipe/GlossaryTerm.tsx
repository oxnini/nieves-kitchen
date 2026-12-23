'use client';

import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import type { GlossaryEntry } from '@/data/glossary';
import { useModalScrollRef } from './ModalScrollContext';

const WIDTH = 280;
const GAP = 6;

/**
 * A cooking word in a step, underlined with dots; a tap opens its meaning on a
 * small paper note. The note hangs from the step's paragraph (which must be
 * `relative`) rather than from the word, so it can never run off the side of a
 * phone, and goes above the word when there is no room below.
 *
 * It lives inside the step's <label>: a button there never ticks the box, and
 * the note swallows its own clicks for the same reason. Escape and a tap
 * elsewhere close the note only, never the overlay around it.
 */
export default function GlossaryTerm({ entry, children }: { entry: GlossaryEntry; children: string }) {
  const [open, setOpen] = useState(false);
  const [at, setAt] = useState<{ left: number; top: number; width: number } | null>(null);
  const button = useRef<HTMLButtonElement>(null);
  const note = useRef<HTMLSpanElement>(null);
  const modalScroll = useModalScrollRef();
  const id = useId();

  useLayoutEffect(() => {
    if (!open) return;
    const place = () => {
      const word = button.current?.getBoundingClientRect();
      const p = button.current?.closest('p')?.getBoundingClientRect();
      if (!word || !p || !note.current) return;
      const width = Math.min(WIDTH, p.width);
      note.current.style.width = `${width}px`;
      const height = note.current.offsetHeight;
      const floor = modalScroll?.current?.getBoundingClientRect().bottom ?? window.innerHeight;
      const above = word.bottom + GAP + height > floor;
      setAt({
        left: Math.max(0, Math.min(word.left - p.left, p.width - width)),
        top: above ? word.top - p.top - height - GAP : word.bottom - p.top + GAP,
        width,
      });
    };
    place();
    window.addEventListener('resize', place);
    return () => window.removeEventListener('resize', place);
  }, [open, modalScroll]);

  useEffect(() => {
    if (!open) return;
    const outside = (t: EventTarget | null) =>
      !(t instanceof Node) || !(button.current?.contains(t) || note.current?.contains(t));

    // Capture on window: runs before the overlay's own Escape listener.
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      e.preventDefault();
      e.stopPropagation();
      setOpen(false);
      button.current?.focus();
    };
    const onFocus = (e: FocusEvent) => { if (outside(e.target)) setOpen(false); };
    // A click outside closes the note. On the dimmed page round the overlay it
    // does only that; anywhere else it still does its own job.
    const onClick = (e: MouseEvent) => {
      if (!outside(e.target)) return;
      setOpen(false);
      const dialog = button.current?.closest('[role="dialog"]');
      if (dialog && e.target instanceof Node && !dialog.contains(e.target)) {
        e.preventDefault();
        e.stopPropagation();
      }
    };
    window.addEventListener('keydown', onKey, true);
    window.addEventListener('focusin', onFocus);
    window.addEventListener('click', onClick, true);
    return () => {
      window.removeEventListener('keydown', onKey, true);
      window.removeEventListener('focusin', onFocus);
      window.removeEventListener('click', onClick, true);
    };
  }, [open]);

  return (
    <>
      <button
        ref={button}
        type="button"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setAt(null);
          setOpen((o) => !o);
        }}
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        data-term={entry.id}
        className="glossary-term inline cursor-pointer rounded-[2px] underline decoration-teal decoration-dotted decoration-from-font underline-offset-[3px] hover:text-teal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
      >
        {children}
      </button>
      <span role="status">
        {open && (
          <span
            ref={note}
            id={id}
            data-glossary-note
            onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}
            style={at ?? { left: 0, top: 0, visibility: 'hidden' }}
            className="absolute z-[5] block cursor-default rounded-[3px] bg-surface px-3.5 py-3 text-left text-[15px] leading-snug text-brown-dark ring-1 ring-line shadow-[0_10px_30px_-14px_rgba(0,0,0,0.5)] print:hidden"
          >
            <span className="block font-heading text-[17px]">{entry.term}</span>
            {entry.meaning}
          </span>
        )}
      </span>
    </>
  );
}
