'use client';

import { useId, useState } from 'react';
import { Star } from 'lucide-react';
import { useMyRating, useSaveRating, type MyRating } from '@/hooks/useMyRating';
import { COMMENT_MAX, NAME_MAX } from '@/lib/ratings';

/**
 * "How was it?", inside the cooked slip. The tap on a star is the rating; the
 * words are optional and come after. Hidden if ratings cannot be read, so the
 * slip never shows a question it cannot save the answer to.
 */
export default function RateDish({ slug, enabled }: { slug: string; enabled: boolean }) {
  const mine = useMyRating(slug, enabled);
  const save = useSaveRating(slug);
  // Not `isSuccess`: a later reload that fails must not close a half-written note.
  if (!enabled || mine.data === undefined) return null;
  return (
    <RateDishView
      rating={mine.data}
      saving={save.isPending}
      failed={save.isError}
      onSave={async (next) => {
        try {
          await save.mutateAsync(next);
          return true;
        } catch (err) {
          console.error('Failed to save rating:', err);
          return false;
        }
      }}
    />
  );
}

const WORDS = ['', 'Not for me', 'It was okay', 'Good', 'Very good', 'Loved it'];
const link =
  'text-teal underline-offset-4 hover:underline disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal outline-none';
const field =
  'w-full rounded-sm border border-line bg-parchment px-3 py-2 font-body text-base text-brown-dark placeholder:text-brown-medium focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-teal outline-none sm:text-[15px]';

export function RateDishView({
  rating,
  saving,
  failed,
  onSave,
}: {
  rating: MyRating | null;
  saving: boolean;
  failed: boolean;
  onSave: (next: { stars: number; name: string | null; comment: string | null }) => Promise<boolean>;
}) {
  const id = useId();
  const [picked, setPicked] = useState<number | null>(null);
  const [hover, setHover] = useState(0);
  const [writing, setWriting] = useState(false);
  const [name, setName] = useState('');
  const [comment, setComment] = useState('');

  const stars = picked ?? rating?.stars ?? 0;
  const lit = hover || stars;

  async function rate(n: number) {
    if (saving) return;
    // A tap on a phone leaves its hover behind, which would keep a star lit
    // that was never saved.
    setHover(0);
    setPicked(n);
    await onSave({ stars: n, name: rating?.name ?? null, comment: rating?.comment ?? null });
    setPicked(null);
  }

  function openForm() {
    setName(rating?.name ?? '');
    setComment(rating?.comment ?? '');
    setWriting(true);
  }

  async function send(e: React.FormEvent) {
    e.preventDefault();
    if (saving || !stars) return;
    if (await onSave({ stars, name: name.trim() || null, comment: comment.trim() || null })) setWriting(false);
  }

  return (
    <div className="mt-5 border-t border-line pt-4">
      {/* Not `disabled` while saving: that drops keyboard focus on every star. */}
      <fieldset aria-busy={saving} onMouseLeave={() => setHover(0)}>
        <legend className="font-heading text-[19px] leading-tight text-brown-dark">How was it?</legend>
        <div className="-ml-2 mt-1 flex flex-wrap items-center">
          {[1, 2, 3, 4, 5].map((n) => (
            <label
              key={n}
              onMouseEnter={() => setHover(n)}
              className="flex h-11 w-10 cursor-pointer items-center justify-center rounded-sm text-turmeric has-focus-visible:outline-2 has-focus-visible:outline-teal"
            >
              <input
                type="radio"
                name={`${id}-stars`}
                value={n}
                checked={stars === n}
                onChange={() => void rate(n)}
                className="sr-only"
              />
              <span className="sr-only">{`${n} out of 5, ${WORDS[n]}`}</span>
              <Star aria-hidden size={26} strokeWidth={1.5} fill={n <= lit ? 'currentColor' : 'none'} />
            </label>
          ))}
          {lit > 0 && <span aria-hidden className="ml-2 font-body text-[14px] text-brown-medium">{WORDS[lit]}</span>}
        </div>
      </fieldset>

      {writing ? (
        <form onSubmit={send} className="mt-2 flex flex-col gap-3 font-body text-[14px]">
          <label className="flex flex-col gap-1 text-brown-dark">
            What would you tell the next cook?
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              maxLength={COMMENT_MAX}
              rows={3}
              placeholder="What you changed, or what surprised you"
              className={field}
            />
          </label>
          <label className="flex flex-col gap-1 text-brown-dark">
            Your first name (optional)
            <input value={name} onChange={(e) => setName(e.target.value)} maxLength={NAME_MAX} autoComplete="given-name" className={field} />
          </label>
          <p className="text-brown-medium">Your note and name will show on this page once we have read them.</p>
          <div className="flex items-center gap-5">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex h-10 items-center rounded-sm bg-teal px-4 font-semibold text-cream hover:bg-cobalt-deep disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal outline-none"
            >
              {saving ? 'Sending…' : 'Send'}
            </button>
            <button type="button" onClick={() => setWriting(false)} className={link}>Cancel</button>
          </div>
        </form>
      ) : (
        rating && (
          <p className="flex flex-wrap items-center gap-x-4 gap-y-1 font-body text-[14px] text-brown-medium">
            {rating.comment && (
              <span>{rating.comment_status === 'approved' ? 'Your note is on this page.' : 'Thank you. We will read your note soon.'}</span>
            )}
            <button type="button" onClick={openForm} className={link}>
              {rating.comment ? 'Change your note' : 'Add a note for other cooks'}
            </button>
          </p>
        )
      )}

      {failed && (
        <p role="alert" className="mt-2 font-body text-[14px] text-paprika">
          We could not save that. Check your connection and try again.
        </p>
      )}
    </div>
  );
}
