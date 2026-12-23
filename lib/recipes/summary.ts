import { DETAIL_ONLY, type Recipe, type RecipeSummary } from '@/lib/types';

/** Longer than any card shows: they clamp the introduction to a few lines. */
const BLURB = 260;

/** Cut at a word, so the card's own clamp is nearly always the one that shows. */
export function blurb(text: string): string {
  if (text.length <= BLURB) return text;
  return `${text.slice(0, text.lastIndexOf(' ', BLURB)).replace(/[\s,.;:]+$/, '')}…`;
}

/** What the lists, search and the atlas need of a recipe, and no more. */
export function toSummary(recipe: Recipe): RecipeSummary {
  const summary: Partial<Recipe> = { ...recipe };
  for (const key of DETAIL_ONLY) delete summary[key];
  if (summary.description) summary.description = blurb(summary.description);
  return summary as RecipeSummary;
}
