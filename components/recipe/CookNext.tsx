'use client';

import { useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { cookNext } from '@/lib/cook-next';
import type { Related } from '@/lib/recipes/related';
import { formatMinutes } from '@/lib/recipes/format';
import { useRecipes } from '@/hooks/useRecipes';
import PhotoPending from './PhotoPending';

/**
 * Up to three dishes to cook after this one, each saying why (audit 2026-12
 * N7, lib/cook-next.ts). RecipeCard's look, not the component: it renders a
 * Link, and on the full page a client navigation to a recipe would be caught
 * by the @modal intercept (see RecipeNav), so there it is a plain <a>. Phones
 * get ruled rows, from md three cards.
 *
 * `related` comes from the server with the page. Without it (the labs, or a
 * failed read) the picks are worked out here once the catalogue is in.
 */
export default function CookNext({ id, related, inModal = false }: { id: string; related?: Related; inModal?: boolean }) {
  const { data: recipes } = useRecipes();
  const picks = useMemo(() => related?.cookNext ?? (recipes ? cookNext(recipes, id) : []), [related, recipes, id]);
  if (picks.length === 0) return null;

  const Tag = inModal ? Link : 'a';
  return (
    <section aria-labelledby="cook-next" className="mt-10 print:hidden">
      <h2 id="cook-next" className="border-b border-brown-dark pb-2.5 font-heading text-[25px] font-normal text-brown-dark">
        Cook next
      </h2>
      <ul className="md:mt-5 md:grid md:grid-cols-3 md:gap-6">
        {picks.map(({ recipe: r, reason }) => (
          <li key={r.id} className="border-b border-line md:border-0">
            <Tag
              href={`/recipes/${encodeURIComponent(r.id)}`}
              replace={inModal || undefined}
              className="group flex items-start gap-3.5 rounded-[3px] py-3.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal md:block md:py-0"
            >
              <div className="relative aspect-square w-[120px] shrink-0 overflow-hidden bg-parchment-dark md:aspect-[3/2] md:w-auto">
                {r.image ? (
                  <Image
                    src={r.image}
                    alt=""
                    fill
                    sizes="(max-width: 767px) 120px, 300px"
                    className="object-cover transition-transform duration-[600ms] ease-out group-hover:scale-[1.03]"
                  />
                ) : (
                  <PhotoPending />
                )}
              </div>
              <div className="min-w-0 flex-1 md:mt-3">
                <span className="block text-[14px] font-medium leading-snug text-teal">{reason}</span>
                <span className="mt-1 block font-heading text-[20px] leading-[1.2] text-brown-dark transition-colors group-hover:text-teal">
                  {r.name}
                </span>
                <span className="mt-1 block text-[13px] text-brown-medium">
                  {[r.country ?? r.region, formatMinutes(r.time.total), r.difficulty].filter(Boolean).join(' · ')}
                </span>
              </div>
            </Tag>
          </li>
        ))}
      </ul>
    </section>
  );
}
