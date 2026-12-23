/** Star ratings (scripts/migrations/2026-12-23-recipe-ratings.sql). Safe for
    client code: no zod, no Supabase. */

export interface CookComment {
  stars: number;
  name: string | null;
  comment: string;
  /** YYYY-MM-DD */
  date: string;
}

export interface RecipeRatings {
  count: number;
  average: number | null;
  /** Approved by hand, newest first. */
  comments: CookComment[];
}

/** An average of one or two opinions says little, so it waits for the third. */
export const MIN_RATINGS = 3;
export const NAME_MAX = 40;
export const COMMENT_MAX = 1000;

/** The answer of `recipe_ratings_public`, checked. Null if it is not one. */
export function parseRatings(raw: unknown): RecipeRatings | null {
  const r = raw as Partial<RecipeRatings> | null;
  if (!r || typeof r.count !== 'number' || !Array.isArray(r.comments)) return null;
  return {
    count: r.count,
    average: typeof r.average === 'number' ? r.average : null,
    comments: r.comments.filter(
      (c) => typeof c?.comment === 'string' && typeof c.stars === 'number' && typeof c.date === 'string',
    ),
  };
}

/** The average as shown on the page and told to Google, or null while there
    are too few ratings. Both read this, so they can never disagree. */
export function shownAverage(r: RecipeRatings | null | undefined): { average: string; count: number } | null {
  if (!r || r.average === null || r.count < MIN_RATINGS) return null;
  return { average: r.average.toFixed(1), count: r.count };
}
