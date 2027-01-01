// data/questions.ts
//
// Questions people really type about a dish, answered at the foot of its
// recipe. Found and written with the `searchready` skill, in Nieves's words,
// and read by Nieves before they go live. Server-side only: it reaches the
// page through lib/recipes/page-data.ts, so it costs other pages nothing.
//
// The first sentence answers the question by itself. A fact that moves here
// from a tip or note leaves the tip or note.
export interface RecipeQuestion {
  /** As people ask it, ending in a question mark. */
  q: string;
  /** Plain text, or [a link](/recipes/slug) to another dish. */
  a: string;
}

export const QUESTIONS: Record<string, RecipeQuestion[]> = {};
