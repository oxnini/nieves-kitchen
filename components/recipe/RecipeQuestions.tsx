import type { RecipeQuestion } from '@/data/questions';
import { withLinks } from './SupplementarySections';

/** What people ask about the dish, each answered in its first sentence
    (data/questions.ts). Always open: nothing to tap, and the words are there
    for search engines as well as for the reader. */
export default function RecipeQuestions({ items }: { items: RecipeQuestion[] }) {
  if (!items.length) return null;
  return (
    <section className="mb-10 print:hidden">
      <h2 className="mb-1 border-b border-brown-dark pb-2.5 font-heading text-[25px] font-normal text-brown-dark">
        Questions people ask
      </h2>
      <div className="sm:columns-2 sm:gap-x-14">
        {items.map(({ q, a }) => (
          <div key={q} className="break-inside-avoid py-3.5">
            <h3 className="font-heading text-[18px] font-semibold leading-snug text-brown-dark">{q}</h3>
            <p className="mt-1 font-body text-[16px] leading-[1.7] text-brown-dark sm:text-[17px]">{withLinks(a)}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
