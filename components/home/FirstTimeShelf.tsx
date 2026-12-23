'use client';

import Image from 'next/image';
import Link from 'next/link';
import OpeningSheet from '@/components/recipe/OpeningSheet';
import PhotoPending from '@/components/recipe/PhotoPending';
import { useRecipes } from '@/hooks/useRecipes';
import { firstTimeRecipes } from '@/lib/first-time';
import MetaLine from './MetaLine';

/**
 * "First time cooking?" (audit N9): a handful of hand-picked dishes, each with
 * the reason it is a good first one. A ruled contents list rather than a third
 * row of cards.
 */
export default function FirstTimeShelf() {
  const { data: recipes = [] } = useRecipes();
  const dishes = firstTimeRecipes(recipes);
  if (dishes.length === 0) return null;

  return (
    <section className="mx-auto max-w-[1160px] px-4 sm:px-10 pt-6 pb-12 sm:pt-8 sm:pb-20" aria-labelledby="first-time-heading">
      <div className="md:grid md:grid-cols-12 md:gap-10">
        <div className="md:col-span-4">
          <h2
            id="first-time-heading"
            className="font-heading font-normal text-[clamp(2rem,3.4vw,2.8rem)] leading-tight text-brown-dark text-balance"
          >
            First time cooking?
          </h2>
          <p className="mt-2 max-w-[34ch] font-body text-[16px] leading-relaxed text-brown-medium">
            Start with any of these. They are kind to beginners, and good enough to make for years.
          </p>
        </div>
        <ul className="mt-6 border-t border-brown-dark md:col-span-8 md:mt-2">
          {dishes.map(({ recipe, why }) => (
            <li key={recipe.id} className="border-b border-line">
              <Link
                href={`/recipes/${encodeURIComponent(recipe.id)}`}
                className="group flex items-center gap-4 py-3.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal sm:gap-6"
              >
                <div className="relative aspect-square w-[76px] shrink-0 overflow-hidden bg-parchment-dark sm:aspect-[4/3] sm:w-[112px]">
                  {recipe.image
                    ? <Image src={recipe.image} alt="" fill sizes="(max-width: 639px) 76px, 112px" className="object-cover transition-transform duration-[600ms] ease-out group-hover:scale-[1.03]" />
                    : <PhotoPending size="thumb" />}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                    <h3 className="font-heading font-normal text-[20px] leading-snug text-brown-dark transition-colors group-hover:text-teal sm:text-[23px]">
                      {recipe.name}
                    </h3>
                    <MetaLine recipe={recipe} className="hidden text-[13px] sm:flex" />
                  </div>
                  <p className="mt-0.5 font-body text-[14.5px] leading-snug text-brown-medium sm:text-[15px]">{why}</p>
                </div>
                <OpeningSheet recipe={recipe} />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
