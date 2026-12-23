import { shownAverage, type RecipeRatings } from '@/lib/ratings';
import Stars from './Stars';

/** The average, once three cooks have rated the dish. */
export function RatingLine({ ratings }: { ratings?: RecipeRatings | null }) {
  const shown = shownAverage(ratings);
  if (!shown) return null;
  return (
    <p className="mt-4 flex items-center gap-2.5 font-body text-[14px] text-brown-dark">
      <Stars value={Number(shown.average)} />
      <span>{`${shown.average} out of 5, from ${shown.count} cooks`}</span>
    </p>
  );
}

const day = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

/** Approved comments. Nothing at all until there is one. */
export default function CookComments({ ratings }: { ratings?: RecipeRatings | null }) {
  if (!ratings?.comments.length) return null;
  return (
    <section aria-labelledby="cooks-said" className="mt-10 print:hidden">
      <h2 id="cooks-said" className="border-b border-brown-dark pb-2.5 font-heading text-[25px] font-normal text-brown-dark">
        From people who cooked it
      </h2>
      <ul className="md:columns-2 md:gap-12">
        {ratings.comments.map((c, i) => (
          <li key={`${c.date}-${i}`} className="break-inside-avoid border-b border-line py-4 font-body">
            <Stars value={c.stars} size={14} />
            <span className="sr-only">{`${c.stars} out of 5`}</span>
            <p className="mt-1.5 whitespace-pre-line break-words text-[15px] leading-relaxed text-brown-dark">{c.comment}</p>
            <p className="mt-1.5 text-[13px] text-brown-medium">{[c.name, day(c.date)].filter(Boolean).join(', ')}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
