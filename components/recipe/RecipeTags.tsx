'use client';

import Link from 'next/link';
import { ALL_TAGS, tagLabel } from '@/lib/filters';

/** Where a tag leads: the recipes that share it. "Vegetarian" goes through the
    diet filter, which reads the recipe's own flag rather than the tag. A tag
    the filters do not know has nowhere to go, so it stays plain text. */
function tagHref(tag: string): string | null {
  if (tag === 'vegetarian') return '/recipes?diet=vegetarian';
  return ALL_TAGS.includes(tag) ? `/recipes?tags=${encodeURIComponent(tag)}` : null;
}

const pill = 'inline-flex min-h-8 items-center rounded-full px-3 text-[13px] font-medium ring-1 ring-line text-brown-medium';

/**
 * The recipe's tags as quiet pills under the lede, each one opening the
 * recipes that share it (audit 2026-12 N7). Nutrition and the dietary line
 * moved up into the header (ServingFacts), and the flavour compass was retired
 * (spec 2026-09-25 §8), so this is all that is left of the old info block.
 */
export default function RecipeTags({ tags }: { tags: string[] }) {
  if (tags.length === 0) return null;
  return (
    <ul aria-label="Tags" className="mb-10 flex flex-wrap gap-2 print:hidden">
      {tags.map((tag) => {
        const href = tagHref(tag);
        return (
          <li key={tag}>
            {href ? (
              <Link
                href={href}
                className={`${pill} transition-colors hover:text-teal hover:ring-teal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal`}
              >
                {tagLabel(tag)}
              </Link>
            ) : (
              <span className={pill}>{tagLabel(tag)}</span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
