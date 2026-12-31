import { RECIPE_COMPANIONS } from './recipe-companions';
import type { RecipeSummary } from './types';

/* "Cook next" at the end of a recipe: up to three dishes, each with a reason
   that is true (findability spec 2026-12-23). Pairs written by hand come
   first, because the recipes themselves suggest them; the rest are worked out
   from the catalogue and say only what the data can back up. */

export interface CookNextPick<R = RecipeSummary> {
  recipe: R;
  /** User-facing: one short sentence, no em dashes. */
  reason: string;
}

/**
 * Pairs the recipe files support (their tips, notes, storage or introduction).
 * Read both files before adding one. A slug that no longer exists fails
 * tests/cook-next.test.ts and is skipped on the page.
 */
export const COOK_NEXT: Record<string, { slug: string; reason: string }[]> = {
  'hainanese-chicken-rice': [{ slug: 'congee', reason: 'Uses the stock you have left over.' }],
  'gochujang-beef-meatballs': [{ slug: 'congee', reason: 'Leftover meatballs go in whole.' }],
  congee: [
    { slug: 'gochujang-beef-meatballs', reason: 'Any left over can go straight into congee.' },
    { slug: 'egg-fried-rice', reason: 'The other answer to leftover rice.' },
  ],
  'tomato-egg-stir-fry': [{ slug: 'egg-fried-rice', reason: 'For any rice left in the fridge.' }],
  'honey-soy-salmon': [{ slug: 'salmon-rice-bowl', reason: 'Made for a leftover fillet of this.' }],
  'salmon-rice-bowl': [{ slug: 'honey-soy-salmon', reason: 'Cook one extra fillet for this bowl.' }],
  'slovak-beef-goulash': [{ slug: 'zemiakove-placky', reason: 'Crisp potato pancakes to ladle it over.' }],
  'zemiakove-placky': [{ slug: 'slovak-beef-goulash', reason: 'The stew to ladle over the top.' }],
  'kuraci-rezen': [{ slug: 'chicken-katsu', reason: 'The Japanese breaded cutlet, with curry.' }],
  'chicken-katsu': [{ slug: 'kuraci-rezen', reason: 'The Slovak breaded cutlet, with potato salad.' }],
  'chicken-gyros': [{ slug: 'beef-doner', reason: 'Another street-food wrap to make at home.' }],
  'beef-doner': [{ slug: 'chicken-gyros', reason: 'Another street-food wrap to make at home.' }],
  'dumpling-lasagna': [{ slug: 'xinjiang-lamb-dumplings', reason: 'For a day you feel like folding them.' }],
  'xinjiang-lamb-dumplings': [{ slug: 'dumpling-lasagna', reason: 'Dumplings again, with no folding.' }],
  'cumin-lamb': [{ slug: 'uyghur-lamb-polo', reason: 'Lamb and cumin again, slow and in one pot.' }],
  'uyghur-lamb-polo': [{ slug: 'cumin-lamb', reason: 'Lamb and cumin again, seared in a very hot pan.' }],
  shakshuka: [{ slug: 'turkish-eggs', reason: 'Eggs and tomatoes again, over cool yogurt.' }],
  'turkish-eggs': [{ slug: 'shakshuka', reason: 'Eggs and tomatoes again, all in one pan.' }],
  'kimchi-fried-rice': [{ slug: 'korean-smash-burger', reason: 'Another use for the jar of kimchi.' }],
  'korean-smash-burger': [{ slug: 'kimchi-fried-rice', reason: 'Another use for the jar of kimchi.' }],
  'gambas-al-ajillo': [{ slug: 'spaghetti-aglio-e-olio', reason: 'Garlic, chili and olive oil again, on pasta.' }],
  'spaghetti-aglio-e-olio': [{ slug: 'gambas-al-ajillo', reason: 'Garlic, chili and olive oil again, with prawns.' }],
};

const WEEKNIGHT_MINUTES = 30;

/** Main ingredient, from the first ingredient that names one. Stock, dripping
    and the like do not make a dish a chicken or beef dish. */
const MAINS: readonly [RegExp, string][] = [
  [/\bchicken\b/, 'chicken'],
  [/\b(beef|steak)\b/, 'beef'],
  [/\blamb\b/, 'lamb'],
  [/\bprawns?\b/, 'prawns'],
  [/\bsalmon\b/, 'salmon'],
  [/\btofu\b/, 'tofu'],
];
const NOT_A_MAIN = /\b(stock|broth|fat|dripping|sausages?|goulash|optional|water)\b/;

function mainOf(r: RecipeSummary): string | null {
  if (r.category === 'breakfast' || r.category === 'dessert' || r.category === 'drink') return null;
  for (const group of r.ingredients) {
    for (const { name } of group.items) {
      const n = name.toLowerCase().replace(/\d+[^,]*% fat/g, '').replace(/trimmed.*$/, '');
      if (NOT_A_MAIN.test(n)) continue;
      const hit = MAINS.find(([re]) => re.test(n));
      if (hit) return hit[1];
    }
  }
  return null;
}

const HOT = /chil(l)?i|gochu|sriracha|harissa|cayenne/i;
const isHot = (r: RecipeSummary) =>
  r.tags.includes('spicy') ||
  r.ingredients.some((g) => g.items.some((i) => HOT.test(i.name) && !/optional/i.test(i.name)));

/** Countries that read with an article in a sentence. */
const placeName = (country: string) => (/^United |Netherlands|Philippines/.test(country) ? `the ${country}` : country);

type Rule = (from: RecipeSummary, to: RecipeSummary) => string | null;

const sameCountry: Rule = (a, b) =>
  a.country && a.country === b.country ? `Also from ${placeName(a.country)}.` : null;

const sameMain: Rule = (a, b) => {
  const main = mainOf(a);
  return main && main === mainOf(b) ? `Another way with ${main}.` : null;
};

const lessHeat: Rule = (a, b) =>
  a.tags.includes('spicy') && a.region && a.region === b.region && b.category === 'main' && !isHot(b)
    ? `Also from ${a.region.startsWith('Middle') ? 'the ' : ''}${a.region}, with less heat.`
    : null;

const weeknight: Rule = (_, b) =>
  b.category === 'main' && b.time.total <= WEEKNIGHT_MINUTES
    ? `Ready in ${b.time.total} minutes, for a weeknight.`
    : null;

const sweet: Rule = (a, b) =>
  a.category !== 'dessert' && b.category === 'dessert' && b.tags.includes('baking') ? 'Something sweet to follow.' : null;

const anotherBake: Rule = (a, b) =>
  a.tags.includes('baking') && b.tags.includes('baking') ? 'Another one from the oven.' : null;

const anotherSweet: Rule = (a, b) =>
  a.category === 'dessert' && b.category === 'dessert' ? 'Another sweet one.' : null;

/** Small stable hash, so ties break differently for each recipe (or every page
    would offer the same few dishes) but the same way on every visit. */
function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

export function cookNext(catalogue: RecipeSummary[], id: string, limit = 3): CookNextPick[] {
  const from = catalogue.find((r) => r.id === id);
  if (!from) return [];

  const picks: CookNextPick[] = [];
  const used = new Set([id, RECIPE_COMPANIONS[id]?.slug]);
  const take = (recipe: RecipeSummary, reason: string) => {
    picks.push({ recipe, reason });
    used.add(recipe.id);
  };

  for (const { slug, reason } of COOK_NEXT[id] ?? []) {
    const recipe = catalogue.find((r) => r.id === slug);
    if (recipe && !used.has(slug) && picks.length < limit) take(recipe, reason);
  }

  const ordered = catalogue
    .map((r) => ({ r, h: hash(`${id}>${r.id}`) }))
    .sort((a, b) => a.h - b.h || a.r.id.localeCompare(b.r.id))
    .map(({ r }) => r);

  // Half the dishes end on something sweet, half on something quick.
  const ending = hash(id) % 2 ? [sweet, weeknight] : [weeknight, sweet];
  const rules: Rule[] = [sameCountry, lessHeat, sameMain, anotherBake, anotherSweet, ...ending];

  // Each reason once, dishes with a photo first; then anything that fits; and
  // only then a reason said twice.
  for (const [photoOnly, repeats] of [[true, 1], [false, 1], [true, 2], [false, 2]] as const) {
    for (const rule of rules) {
      if (picks.length >= limit) return picks;
      for (const to of ordered) {
        if (used.has(to.id) || (photoOnly && !to.image)) continue;
        const reason = rule(from, to);
        if (!reason || picks.filter((p) => p.reason === reason).length >= repeats) continue;
        take(to, reason);
        break;
      }
    }
  }
  return picks;
}
