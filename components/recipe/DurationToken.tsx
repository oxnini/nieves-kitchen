'use client';

import { Fragment, type ReactNode } from 'react';
import { detectDurations } from '@/lib/recipes/duration-detect';
import GlossaryTerm from './GlossaryTerm';
import type { TermMatch } from './glossary-match';

interface Props {
  text: string;
  onTap: (ms: number) => void;
  cookMode: boolean;
  /** Read mode: the cooking words in `text` to explain (findTerms). */
  terms?: TermMatch[];
}

/**
 * Returns the step prose with its tappable words. In cook mode any matched
 * duration ("for 25 minutes", "20–30 mins") is a button with a quiet dotted
 * underline; tap starts the page timer at the lower bound of the range. In
 * read mode there are no timers, and the first use of a cooking word is a
 * button that explains it instead.
 *
 * Render is plain text + buttons, no chip backgrounds. The token should
 * read as text that happens to be underlined.
 */
export default function DurationToken({ text, onTap, cookMode, terms = [] }: Props) {
  const tokens: { start: number; end: number; node: (segment: string) => ReactNode }[] = cookMode
    ? detectDurations(text).map((m) => ({
        start: m.start,
        end: m.end,
        node: (segment) => (
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onTap(m.lowerBoundMs);
            }}
            className="duration-token"
            aria-label={`Start timer for ${segment}`}
          >
            {segment}
          </button>
        ),
      }))
    : terms.map((t) => ({
        start: t.start,
        end: t.end,
        node: (segment) => <GlossaryTerm entry={t.entry}>{segment}</GlossaryTerm>,
      }));
  if (tokens.length === 0) return <>{text}</>;

  const parts: ReactNode[] = [];
  let cursor = 0;
  tokens.forEach((t) => {
    if (t.start > cursor) parts.push(text.slice(cursor, t.start));
    parts.push(t.node(text.slice(t.start, t.end)));
    cursor = t.end;
  });
  if (cursor < text.length) parts.push(text.slice(cursor));

  return (
    <>
      {parts.map((part, i) => (
        <Fragment key={i}>{part}</Fragment>
      ))}
    </>
  );
}
