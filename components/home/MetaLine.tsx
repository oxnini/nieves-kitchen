import { Fragment } from 'react';
import type { RecipeSummary } from '@/lib/types';
import { formatMinutes } from '@/lib/recipes/format';

/** Place, time and difficulty with the terracotta dots RecipeCard uses, for
    the home sections that are not cards. */
export default function MetaLine({ recipe, className = '' }: { recipe: RecipeSummary; className?: string }) {
  const place = recipe.country ?? recipe.region;
  const items = [place, formatMinutes(recipe.time.total), recipe.difficulty].filter(Boolean);
  return (
    <p className={`nums-tabular flex flex-wrap items-center gap-x-2.5 gap-y-1 font-body text-brown-medium ${className}`}>
      {items.map((item, i) => (
        <Fragment key={item}>
          {i > 0 && <span aria-hidden="true" className="inline-block h-1 w-1 shrink-0 rotate-45 bg-terracotta" />}
          <span>{item}</span>
        </Fragment>
      ))}
    </p>
  );
}
