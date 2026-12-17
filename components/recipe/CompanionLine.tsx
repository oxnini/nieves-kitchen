'use client';

import Link from 'next/link';
import { RECIPE_COMPANIONS } from '@/lib/recipe-companions';

/**
 * One line under the introduction pointing to this dish's sister recipe
 * (lib/recipe-companions.ts). In the overlay it is a client navigation that
 * replaces the history entry, so Back still closes the overlay; on the full
 * page it is a plain <a>, since a client navigation to /recipes/<slug> would be
 * caught by the @modal intercept (same rule as RecipeNav).
 */
export default function CompanionLine({ slug, inModal = false }: { slug: string; inModal?: boolean }) {
  const c = RECIPE_COMPANIONS[slug];
  if (!c) return null;
  const href = `/recipes/${c.slug}`;
  const linkClass =
    'text-teal underline decoration-1 underline-offset-[3px] hover:decoration-2 rounded-[2px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal';

  return (
    <p className="-mt-4 mb-8 font-heading italic text-lg leading-snug text-brown-medium">
      {c.lead}{' '}
      {inModal ? (
        <Link href={href} replace className={linkClass}>{c.title}</Link>
      ) : (
        <a href={href} className={linkClass}>{c.title}</a>
      )}
      {c.tail}
    </p>
  );
}
