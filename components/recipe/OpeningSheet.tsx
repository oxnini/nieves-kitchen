'use client';

import { useEffect, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import { useLinkStatus } from 'next/link';
import { Eyebrow } from '@/components/courtyard';
import { useIsMobile } from '@/hooks/useIsMobile';
import type { RecipeSummary } from '@/lib/types';
import { factsOf } from '@/lib/recipes/header';
import PhotoPending from './PhotoPending';

/** Set on the stand-in, so RecipeModal can carry on from where it has got to. */
export const OPENING_ATTR = 'data-opening-sheet';

let warmed = false;
/** Fetch the recipe page's code once the list is idle, so a tap waits only for
    the recipe itself. */
function warmRecipePage() {
  if (warmed) return;
  warmed = true;
  const load = () => {
    void import('@/components/RecipeModal').catch(() => {});
    void import('@/components/RecipeDetail').catch(() => {});
  };
  if (typeof window.requestIdleCallback === 'function') window.requestIdleCallback(load, { timeout: 4000 });
  else window.setTimeout(load, 2000);
}

/**
 * Phones: put inside a `next/link` to a recipe, this raises the recipe sheet
 * the moment the link is tapped, with the name and photo the list already has.
 * Before, a tap showed nothing until the server had answered. It goes in the
 * same commit that mounts the real sheet, which takes over its position.
 */
export default function OpeningSheet({ recipe }: { recipe: RecipeSummary }) {
  const { pending } = useLinkStatus();
  const isMobile = useIsMobile();
  useEffect(warmRecipePage, []);
  if (!pending || !isMobile) return null;
  return createPortal(<Sheet recipe={recipe} />, document.body);
}

/** The small photo the list has already loaded, under the full one while that
    arrives, so the plate never starts as an empty box. */
export function CardPhoto({ src }: { src: string }) {
  return <Image src={src} alt="" fill sizes="(max-width: 639px) 120px, 1px" loading="eager" className="object-cover" />;
}

function Sheet({ recipe }: { recipe: RecipeSummary }): ReactNode {
  const eyebrow = [recipe.country, recipe.region, recipe.isFusion ? 'Fusion' : null].filter(Boolean).join(' · ');
  return (
    // A portal's events still reach the link it was rendered in.
    <div
      aria-hidden="true"
      onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}
      style={{ touchAction: 'none' }}
    >
      <div className="opening-backdrop fixed inset-0 z-[60] bg-brown-dark/55" />
      <div {...{ [OPENING_ATTR]: '' }} className="opening-sheet fixed inset-x-0 bottom-0 z-[70] h-[92dvh] overflow-hidden rounded-t-2xl border-t border-brown-light/20 bg-parchment px-4 pt-14">
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <p className={`mt-2 text-balance font-heading font-normal leading-[1.15] tracking-[-0.02em] text-brown-dark ${recipe.name.length > 22 ? 'text-[1.9rem]' : 'text-[2.2rem]'}`}>
          {recipe.name}
        </p>
        {/* The attribution's line: the list does not carry its words. */}
        <div className="mt-2.5 h-6" />
        <div className="mt-6 flex border-t border-b border-t-teal border-b-line py-3">
          {factsOf(recipe).map(({ label, value }) => (
            <div key={label} className="mr-4 flex flex-col-reverse border-r border-line pr-4 last:mr-0 last:border-r-0 last:pr-0">
              <span className="text-[13px] text-brown-medium">{label}</span>
              <span className="font-heading text-[20px] leading-snug text-brown-dark">{value}</span>
            </div>
          ))}
        </div>
        <div className="relative mt-6 aspect-[3/2] overflow-hidden rounded-[3px] bg-parchment-dark">
          {recipe.image ? (
            <>
              <CardPhoto src={recipe.image} />
              {/* The same size the recipe's own plate asks for, so it loads once. */}
              <Image src={recipe.image} alt="" fill sizes="(max-width: 767px) 100vw, 480px" loading="eager" className="object-cover" />
            </>
          ) : <PhotoPending size="hero" />}
        </div>
      </div>
    </div>
  );
}
