'use client';

import Image from 'next/image';
import Link from 'next/link';
import OpeningSheet from '@/components/recipe/OpeningSheet';
import PhotoPending from '@/components/recipe/PhotoPending';
import type { RecipeSummary } from '@/lib/types';
import MetaLine from './MetaLine';

/** One dish in a ruled contents list, with the reason it is there. Shared by
    "First time cooking?" and the Ramadan page. */
export default function DishRow({ recipe, why }: { recipe: RecipeSummary; why: string }) {
  return (
    <li className="border-b border-line">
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
  );
}
