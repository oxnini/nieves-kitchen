import { tagLabel } from '@/lib/filters';
import type { RecipeSummary } from '@/lib/types';
import { ALIASES, CONCEPTS, DIET_CONCEPTS, LEFT_OUT, NATIONALITIES, NEAREST, NEVER_HERE, NOT_A_TYPO, type Concept } from './concepts';
import { distance, words } from './text';

export interface SearchHit {
  recipe: RecipeSummary;
  /** Why it matched, when the title does not already say so. User-facing. */
  why: string | null;
}

export interface SearchResult {
  hits: SearchHit[];
  /** The search as it was read after fixing a typo, or null. */
  corrected: string | null;
  /** Near misses, only when there are no hits. */
  closest: RecipeSummary[];
  /** Set when the search asked to leave out something no diet flag covers. Then
      there are no hits and no near misses: someone may have an allergy. */
  leftOut: string | null;
}

interface Doc {
  recipe: RecipeSummary;
  title: string[];
  place: string[];
  tags: string[];
  ingredients: { name: string; words: string[] }[];
}

const FILLER = new Set(['a', 'an', 'and', 'the', 'of', 'for', 'with', 'in', 'to', 'or', 'some', 'something', 'i', 'want', 'recipe', 'dish',
  'food', 'meal', 'under', 'than', 'less', 'max', 'about', 'my', 'me', 'cook', 'make', 'idea',
  // Every recipe here is, so it narrows nothing.
  'halal']);

const docs = new WeakMap<RecipeSummary, Doc>();
function docOf(r: RecipeSummary): Doc {
  let d = docs.get(r);
  if (!d) {
    d = {
      recipe: r,
      title: [...words(r.name), ...words(ALIASES[r.id] ?? '')],
      place: words([r.country, r.region, ...(r.influences ?? [])].filter(Boolean).join(' ')),
      tags: words(r.tags.map(tagLabel).join(' ')),
      ingredients: r.ingredients.flatMap((g) => g.items.map((i) => ({
        name: i.name,
        // "garlic cloves, finely minced" is not mince.
        words: words(i.name.replace(/,[^,(]*\bminced\b[^,(]*/gi, '')),
      }))),
    };
    docs.set(r, d);
  }
  return d;
}

/** One thing the cook asked for; `score` is 0 when the dish does not have it. */
interface Term {
  /** A limit on time, calories or ingredients: no word of it is a food. */
  measure?: boolean;
  /** Not in the kitchen yet: matches nothing, but these dishes are closest. */
  nearest?: string[];
  /** A diet: must hold, whatever else about the dish fits. */
  strict?: boolean;
  match: (d: Doc) => { score: number; why: string | null };
}

// Short words must match whole, so "ham" cannot find "hamburger".
const starts = (word: string, q: string) => word === q || (q.length >= 4 && word.startsWith(q) && OTHER_FOOD[word] !== q);
/** Words that begin with a different food. */
const OTHER_FOOD: Record<string, string> = {
  lemongrass: 'lemon', cornflour: 'corn', buttermilk: 'butter', butternut: 'butter', peppercorn: 'pepper', peppermint: 'pepper', breadcrumb: 'bread',
};

function textMatch(d: Doc, q: string): { score: number; why: string | null } {
  if (d.title.includes(q)) return { score: 100, why: null };
  if (d.title.some((w) => starts(w, q))) return { score: 80, why: null };
  if (d.place.some((w) => starts(w, q))) return { score: 60, why: d.recipe.country };
  if (d.tags.some((w) => starts(w, q))) return { score: 40, why: d.recipe.tags.map(tagLabel).find((t) => words(t).some((w) => starts(w, q))) ?? null };
  const exact = d.ingredients.find((i) => i.words.includes(q));
  const hit = exact ?? d.ingredients.find((i) => i.words.some((w) => starts(w, q)));
  return hit ? { score: exact ? 20 : 10, why: hasLine(hit.name, q) } : { score: 0, why: null };
}

/* Names the ingredient up to its first comma or bracket, plus the part that was
   searched for when that lies further on: "sugar (or honey)". Alternatives are
   written "or, for the air fryer: neutral oil", so the lead-in goes. */
function hasLine(ingredient: string, q: string): string {
  const [first, ...rest] = ingredient.replace(/^(?:or|and)\b(?:[^:]*:)?\s*/i, '').split(/[,()]/).map((c) => c.trim()).filter(Boolean);
  const holds = (c: string) => q.includes(' ') ? ` ${words(c).join(' ')} `.includes(` ${q} `) : words(c).some((w) => starts(w, q));
  const later = holds(first) ? undefined : rest.find(holds);
  return `Has ${first}${later ? ` (${later})` : ''}`;
}

/** The whole search as one run of words in the title or a single ingredient,
    so "sweet potato" is a potato and not a dessert with potato in it. */
function phraseMatch(d: Doc, phrase: string): { score: number; why: string | null } | null {
  const within = (ws: string[]) => ` ${ws.join(' ')} `.includes(` ${phrase} `);
  if (within(d.title)) return { score: 300, why: null };
  const hit = d.ingredients.find((i) => within(i.words));
  return hit ? { score: 150, why: hasLine(hit.name, phrase) } : null;
}

const textTerm = (q: string): Term => ({ match: (d) => textMatch(d, q) });

function conceptTerm(c: Concept, q: string): Term {
  return {
    strict: DIET_CONCEPTS.has(c),
    match: (d) => {
      // The word in the dish's own name counts only for loose concepts: a
      // "vegetarian" search must never trust a title over the diet flag.
      const text = c.orText ? textMatch(d, q) : { score: 0, why: null };
      if (!c.test(d.recipe)) return text;
      return text.score >= 80 ? text : { score: 50, why: c.label(d.recipe) };
    },
  };
}

function countryTerm(country: string, q: string): Term {
  return {
    match: (d) => {
      if (d.recipe.country === country) return { score: 90, why: country };
      if (d.title.includes(q)) return { score: 70, why: null };
      return d.recipe.influences?.includes(country) ? { score: 45, why: `Influenced by ${country}` } : { score: 0, why: null };
    },
  };
}

function timeTerm(minutes: number): Term {
  return { measure: true, match: ({ recipe: r }) => (r.time.total <= minutes ? { score: 50, why: `Ready in ${r.time.total} min` } : { score: 0, why: null }) };
}

function calorieTerm(most: number): Term {
  return { measure: true, match: ({ recipe: r }) => (r.nutrition.calories <= most ? { score: 50, why: `${r.nutrition.calories} kcal` } : { score: 0, why: null }) };
}

/** Oil, salt, pepper and water are in every kitchen, and optional is optional. */
const NOT_COUNTED = /\b(?:oil|salt|(?:black|white) pepper|water|optional)\b/i;
const mainIngredients = (r: RecipeSummary) => r.ingredients.flatMap((g) => g.items).filter((i) => !NOT_COUNTED.test(i.name)).length;

function ingredientsTerm(most: number): Term {
  return { measure: true, match: ({ recipe: r }) => {
    const n = mainIngredients(r);
    return n <= most ? { score: 50, why: `${n} ingredients, plus the basics` } : { score: 0, why: null };
  } };
}

const NEAREST_KEYS = new Map(Object.keys(NEAREST).map((k) => [words(k).join(' '), NEAREST[k]]));

const CONCEPT_KEYS = new Map<string, string>();
for (const key of [...Object.keys(CONCEPTS), ...Object.keys(NATIONALITIES)]) CONCEPT_KEYS.set(words(key).join(' '), key);

const NEGATION = new Set(['no', 'not', 'non', 'nothing', 'without', 'minus', 'except', 'excluding', 'exclude', 'avoid', 'avoiding', 'cant', 'cannot', 'dont', 'allergic', 'hate']);
const AFTER = new Set(['free', 'allergy', 'allergic', 'intolerant', 'intolerance']);
/** Between the "no" and the food: "can't have any", "allergic to". */
const LINK = new Set(['to', 'from', 'with', 'have', 'eat', 'like', 'any', 'a', 'an', 'the', 'of', 'too', 'much', 'added', 'want', 'cook', 'contain', 'containing', 'i']);
const LESS = /^(egg|nut|dairy|gluten|sugar|wheat|meat|milk|onion|garlic|flour)less$/;
const isNegation = (w: string) => NEGATION.has(w) || (w.length >= 5 && w.startsWith('wit') && distance(w, 'without') <= 2);

/**
 * Takes "no X", "X free", "allergic to X" out of the search. What a diet flag
 * covers becomes that diet; anything else is `leftOut`, and the search stops:
 * matching ingredient names would miss the egg in the noodles.
 */
function readNegations(tokens: string[]): { rest: string[]; leftOut: string | null; negated: boolean } {
  const rest: string[] = [];
  let leftOut: string | null = null;
  let negated = false;
  const exclude = (x: string) => {
    negated = true;
    if (NEVER_HERE.has(x)) return;
    if (x in LEFT_OUT) rest.push(...LEFT_OUT[x].split(' '));
    else leftOut ??= x;
  };
  /** From the first food after a "no", and on through "or Y", "and Z". */
  const excludeFrom = (start: number): number => {
    let i = start;
    while (LINK.has(tokens[i])) i++;
    if (i >= tokens.length) return i;
    exclude(tokens[i]);
    i++;
    while (/^(or|nor|and)$/.test(tokens[i] ?? '') && tokens[i + 1]) {
      const next = tokens[i + 1];
      // "no meat and quick": the second half asks for something.
      if (isNegation(next) || AFTER.has(tokens[i + 2]) || (CONCEPT_KEYS.has(next) && !/^(nut|fish|shellfish|seafood)$/.test(next))) break;
      exclude(next);
      i += 2;
    }
    return i;
  };

  for (let i = 0; i < tokens.length; ) {
    const [a, b] = [tokens[i], tokens[i + 1]];
    if (isNegation(a)) i = excludeFrom(i + 1);
    else if (a === 'free' && b === 'from') i = excludeFrom(i + 2);
    else if (LESS.test(a)) {
      exclude(LESS.exec(a)![1]);
      i++;
    } else if (AFTER.has(b) && !(b === 'free' && tokens[i + 2] === 'range')) {
      if (b === 'free' && tokens[i + 2] === 'from') {
        rest.push(a);
        i++;
      } else {
        exclude(a);
        i += 2;
      }
    } else {
      if (a !== 'free') rest.push(a);
      i++;
    }
  }
  return { rest, leftOut, negated };
}

function read(tokens: string[], vocabulary: Set<string>, named: (phrase: string) => boolean): { terms: Term[]; fixes: Map<string, string> } {
  const terms: Term[] = [];
  const fixes = new Map<string, string>();

  const lookup = (key: string | undefined, q: string): Term | null => {
    if (!key) return null;
    return key in CONCEPTS ? conceptTerm(CONCEPTS[key], q) : countryTerm(NATIONALITIES[key], q);
  };

  for (let i = 0; i < tokens.length; i++) {
    const [a, b] = [tokens[i], tokens[i + 1]];
    if (/^\d+$/.test(a)) {
      const hours = b && /^(h|hr|hour)$/.test(b);
      const mins = b && /^(m|min|minute)$/.test(b);
      if (hours || mins) {
        terms.push(timeTerm(Number(a) * (hours ? 60 : 1)));
        i++;
        continue;
      }
    }
    // "500 calories", "500 kcal" or "500kcal", per serving.
    const calories = /^(\d+)(?:k?cal|calorie)$/.exec(a) ?? (/^\d+$/.test(a) && b && /^(?:k?cal|calorie)$/.test(b) ? [a, a] : null);
    if (calories) {
      terms.push(calorieTerm(Number(calories[1])));
      if (a === calories[1]) i++;
      continue;
    }
    const glued = /^(\d+)(m|min|minute|h|hr|hour)$/.exec(a);
    if (glued) {
      terms.push(timeTerm(Number(glued[1]) * (glued[2].startsWith('h') ? 60 : 1)));
      continue;
    }
    if (/^\d+$/.test(a) && b === 'ingredient') {
      terms.push(ingredientsTerm(Number(a)));
      i++;
      continue;
    }
    const triple = lookup(CONCEPT_KEYS.get(tokens.slice(i, i + 3).join(' ')), tokens.slice(i, i + 3).join(' '));
    if (triple && i + 2 < tokens.length) {
      terms.push(triple);
      i += 2;
      continue;
    }
    // Two words before one, so "butter chicken" is a curry and not a roast
    // chicken with butter under its skin.
    const missing = [b ? `${a} ${b}` : '', a].find((k) => NEAREST_KEYS.has(k) && !named(k));
    if (missing) {
      terms.push({ nearest: NEAREST_KEYS.get(missing), match: () => ({ score: 0, why: null }) });
      if (missing !== a) i++;
      continue;
    }
    if (b) {
      const pair = lookup(CONCEPT_KEYS.get(`${a} ${b}`), `${a} ${b}`);
      if (pair) {
        terms.push(pair);
        i++;
        continue;
      }
    }
    const one = lookup(CONCEPT_KEYS.get(a), a);
    if (one) {
      terms.push(one);
      continue;
    }
    if (FILLER.has(a) || a.length < 2) continue;
    const known = vocabulary.has(a) || (a.length >= 3 && [...vocabulary].some((w) => w.startsWith(a)));
    const better = known ? null : nearest(a, vocabulary);
    if (better) {
      fixes.set(a, better);
    } else {
      terms.push(textTerm(a));
    }
  }
  return { terms, fixes };
}

function nearest(word: string, vocabulary: Set<string>): string | null {
  if (word.length < 4 || NOT_A_TYPO.has(word)) return null;
  const limit = word.length >= 8 ? 2 : 1;
  let best: string | null = null;
  let bestDistance = limit + 1;
  for (const v of vocabulary) {
    if (Math.abs(v.length - word.length) > limit || v[0] !== word[0]) continue;
    const d = distance(word, v);
    if (d < bestDistance || (d === bestDistance && best !== null && v < best)) [best, bestDistance] = [v, d];
  }
  return best;
}

export function searchRecipes(recipes: RecipeSummary[], query: string): SearchResult {
  // A comma lists things, which matters after a "no".
  const asked = words(query.replace(/,(?!\d)/g, ' or '));
  const { rest: tokens, leftOut, negated } = readNegations(asked);
  const everything = { hits: recipes.map((recipe) => ({ recipe, why: null })), corrected: null, closest: [], leftOut: null };
  if (leftOut) return { hits: [], corrected: null, closest: [], leftOut };
  if (tokens.length === 0) return query.trim() && !negated ? { hits: [], corrected: null, closest: [], leftOut: null } : everything;

  const all = recipes.map(docOf);
  const vocabulary = new Set<string>();
  for (const d of all) for (const w of [...d.title, ...d.place, ...d.tags, ...d.ingredients.flatMap((i) => words(i.name.split(/[,(]/)[0]))]) if (/^[a-z]{3,}$/.test(w)) vocabulary.add(w);
  for (const key of CONCEPT_KEYS.keys()) if (!key.includes(' ')) vocabulary.add(key);

  // In a title, or for a single word anywhere at all: then it is here after all.
  const named = (phrase: string) => all.some((d) => ` ${d.title.join(' ')} `.includes(` ${phrase} `) || (!phrase.includes(' ') && textMatch(d, phrase).score > 0));
  const { terms, fixes } = read(tokens, vocabulary, named);
  if (fixes.size > 0) {
    // Search again as if it had been spelled right the first time.
    const corrected = query.trim().split(/\s+/).map((w) => fixes.get(words(w)[0]) ?? w).join(' ');
    if (corrected !== query.trim()) return { ...searchRecipes(recipes, corrected), corrected };
  }
  if (terms.length === 0) return everything;

  const phrase = tokens.join(' ');
  // "air fryer" describes a dish; the words in "or, for the air fryer: oil" do not.
  const described = CONCEPT_KEYS.has(phrase) || terms.every((t) => t.measure) || terms.some((t) => t.nearest);
  const scored = all.map((d) => {
    const fits = terms.every((t) => !t.strict || t.match(d).score > 0);
    const whole = tokens.length > 1 && !negated && !described && fits ? phraseMatch(d, phrase) : null;
    const matches = terms.map((t) => t.match(d)).filter((m) => m.score > 0);
    return {
      recipe: d.recipe,
      fits,
      complete: whole !== null || matches.length === terms.length,
      matched: whole ? terms.length : matches.length,
      score: matches.reduce((n, m) => n + m.score, whole?.score ?? 0),
      why: whole ? whole.why : [...new Set(matches.map((m) => m.why).filter(Boolean))].slice(0, 2).join(' · ') || null,
    };
  });
  const near = terms.flatMap((t) => t.nearest ?? []);
  // Array.sort is stable, so ties keep the order the caller passed in.
  scored.sort((a, b) => b.matched - a.matched || b.score - a.score);
  const hits = scored.filter((s) => s.complete);
  return {
    hits: hits.map(({ recipe, why }) => ({ recipe, why })),
    corrected: null,
    closest: hits.length ? [] : [
      ...scored.filter((s) => s.fits && near.includes(s.recipe.id)).sort((a, b) => near.indexOf(a.recipe.id) - near.indexOf(b.recipe.id)),
      ...scored.filter((s) => s.fits && s.matched > 0 && !near.includes(s.recipe.id)),
    ].slice(0, 6).map((s) => s.recipe),
    leftOut: null,
  };
}
