'use client';

import { useId } from 'react';
import { NOTE_MAX, useRecipeNote } from '@/hooks/useRecipeNotes';

const STATUS = {
  idle: '',
  saved: 'Saved on this device',
  failed: 'Not saved. Your browser is blocking storage or is full, so copy this somewhere safe before you leave.',
} as const;

const heading = 'font-heading text-[20px] font-normal text-brown-dark';

/**
 * The cook's own notes, after the recipe's: less salt next time, a longer
 * bake, who liked it. Kept on this device only, and said so once it is true.
 * In cook mode (`readOnly`) and in print the words show as plain text, and
 * nothing shows when there are none.
 */
export default function MyNotes({ slug, readOnly = false }: { slug: string; readOnly?: boolean }) {
  const { text, status, setText, flush } = useRecipeNote(slug);
  const id = useId();
  const left = NOTE_MAX - text.length;

  return (
    <>
      {!readOnly && (
        <section className="print:hidden">
          <h2 className="mb-2">
            <label htmlFor={id} className={heading}>Your notes</label>
          </h2>
          <textarea
            id={id}
            value={text}
            onChange={(e) => setText(e.target.value)}
            onBlur={flush}
            maxLength={NOTE_MAX}
            rows={3}
            placeholder="What you changed, or would next time"
            aria-describedby={`${id}-status`}
            className="block min-h-24 w-full resize-y rounded-[3px] bg-surface px-3.5 py-3 text-[16px] leading-relaxed text-brown-dark ring-1 ring-line [field-sizing:content] placeholder:text-brown-medium focus-visible:outline-2 focus-visible:outline-teal"
          />
          <div className="mt-1.5 flex min-h-5 justify-between gap-4 text-[13px] text-brown-medium">
            <p id={`${id}-status`} role="status" className={status === 'failed' ? 'text-terracotta' : ''}>
              {STATUS[status]}
            </p>
            {left <= 200 && <p className="shrink-0 tabular-nums">{left} characters left</p>}
          </div>
        </section>
      )}
      {text.trim() && (
        <section className={readOnly ? '' : 'hidden print:block'}>
          <h2 className={`${heading} mb-2`}>Your notes</h2>
          <p className="whitespace-pre-wrap text-[16px] leading-relaxed text-brown-dark [overflow-wrap:anywhere]">{text}</p>
        </section>
      )}
    </>
  );
}
