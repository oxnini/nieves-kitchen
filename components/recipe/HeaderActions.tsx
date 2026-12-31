'use client';

import { ArrowDown, Check, Copy, Share } from 'lucide-react';
import type { Recipe } from '@/lib/types';
import { absoluteUrl } from '@/lib/site';
import { count } from '@/lib/count';
import { Button } from '@/components/courtyard';
import { Ribbon } from '@/components/NavIcons';
import CopyFallback from './CopyFallback';
import { useCopy } from './useCopy';

interface Props {
  recipe: Recipe;
  isSaved: boolean;
  onToggleSaved: () => void;
  onStart: () => void;
  onJumpIngredients: () => void;
  /** The whole recipe as plain text, at the servings and units now showing. */
  recipeText: () => string;
  inModal?: boolean;
}

/* 44px on phones, 36px from md. */
const quiet =
  'inline-flex h-11 min-w-11 items-center justify-center gap-2 rounded-sm text-[14px] font-semibold leading-none text-brown-dark shadow-[inset_0_0_0_1px_var(--color-brown-dark)] transition-colors hover:bg-brown-dark/[0.05] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal md:h-9 md:min-w-9';

/**
 * The header's actions: Start cooking, then Share, Copy recipe and Save on one
 * row at every width. Only Share keeps its word on phones, and Copy recipe
 * shows its own on the wide full page. What happened is said in the line
 * below, which on phones also holds the way down to the ingredients.
 */
export default function HeaderActions({
  recipe, isSaved, onToggleSaved, onStart, onJumpIngredients, recipeText, inModal = false,
}: Props) {
  const text = useCopy();
  const link = useCopy();

  async function share() {
    const url = absoluteUrl(`/recipes/${encodeURIComponent(recipe.id)}`);
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share({ title: recipe.name, url });
        count('share', recipe.id);
        return;
      } catch (e) {
        // Closing the share sheet is a choice, not a failure.
        if (e instanceof DOMException && e.name === 'AbortError') return;
      }
    }
    count('share', recipe.id);
    link.copy(url);
  }

  const blocked = link.blocked ? link : text.blocked ? text : null;

  return (
    <div className="mt-6 print:hidden">
      <div className="flex items-center gap-2">
        <Button variant="primary" onClick={onStart} className="mr-1 max-md:h-11">
          Start cooking
        </Button>
        <button type="button" onClick={share} aria-label="Share" className={`${quiet} min-[390px]:px-3.5`}>
          {link.copied ? <Check size={16} aria-hidden="true" /> : <Share size={16} aria-hidden="true" />}
          <span className="max-[389px]:hidden">Share</span>
        </button>
        <button
          type="button"
          onClick={() => { link.dismiss(); text.copy(recipeText()); }}
          aria-label="Copy recipe"
          className={`${quiet} ${inModal ? '' : 'lg:px-3.5'}`}
        >
          {text.copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
          {!inModal && <span className="hidden lg:inline">Copy recipe</span>}
        </button>
        <button
          type="button"
          onClick={onToggleSaved}
          aria-label={isSaved ? 'Remove from saved' : 'Save this recipe'}
          className={quiet}
        >
          <Ribbon
            size={16}
            strokeWidth={2}
            aria-hidden="true"
            className={isSaved ? 'text-terracotta fill-terracotta' : 'text-brown-dark'}
          />
        </button>
      </div>
      <div className="mt-1 flex min-h-11 items-center justify-between gap-4 text-[14px] md:min-h-6">
        <button
          type="button"
          onClick={onJumpIngredients}
          className="inline-flex min-h-11 items-center gap-1.5 rounded text-teal underline decoration-teal/40 underline-offset-4 hover:decoration-teal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal md:hidden"
        >
          <ArrowDown size={16} aria-hidden="true" />
          Ingredients
        </button>
        <span role="status" className="text-brown-dark">
          {link.copied ? 'Link copied' : text.copied ? 'Recipe copied' : ''}
        </span>
      </div>
      {blocked?.blocked && <CopyFallback text={blocked.blocked} onClose={blocked.dismiss} />}
    </div>
  );
}
