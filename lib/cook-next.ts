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
    { slug: 'talbina', reason: 'Another warm bowl, made with barley.' },
  ],
  'tomato-egg-stir-fry': [{ slug: 'egg-fried-rice', reason: 'For any rice left in the fridge.' }],
  'honey-soy-salmon': [{ slug: 'salmon-rice-bowl', reason: 'Made for a leftover fillet of this.' }],
  'salmon-rice-bowl': [{ slug: 'honey-soy-salmon', reason: 'Cook one extra fillet for this bowl.' }],
  'slovak-beef-goulash': [
    { slug: 'zemiakove-placky', reason: 'Crisp potato pancakes to ladle it over.' },
    { slug: 'harissa-beef-tagine', reason: 'Another slow beef pot, with green olives.' },
  ],
  'zemiakove-placky': [
    { slug: 'slovak-beef-goulash', reason: 'The stew to ladle over the top.' },
    { slug: 'slovak-langos', reason: 'Also Slovak and garlicky, this time a fried dough.' },
  ],
  'slovak-langos': [{ slug: 'zemiakove-placky', reason: 'Also Slovak, garlicky and fried until crisp.' }],
  'kuraci-rezen': [{ slug: 'chicken-katsu', reason: 'The Japanese breaded cutlet, with curry.' }],
  'chicken-katsu': [{ slug: 'kuraci-rezen', reason: 'The Slovak breaded cutlet, with potato salad.' }],
  'chicken-gyros': [
    { slug: 'beef-doner', reason: 'Another street-food wrap to make at home.' },
    { slug: 'hot-honey-halloumi', reason: 'Goes in a flatbread too, with no meat.' },
  ],
  'beef-doner': [{ slug: 'chicken-gyros', reason: 'Another street-food wrap to make at home.' }],
  'dumpling-lasagna': [
    { slug: 'xinjiang-lamb-dumplings', reason: 'For a day you feel like folding them.' },
    { slug: 'classic-lasagna', reason: 'Layers again, the Italian way.' },
  ],
  'xinjiang-lamb-dumplings': [{ slug: 'dumpling-lasagna', reason: 'Dumplings again, with no folding.' }],
  'cumin-lamb': [{ slug: 'uyghur-lamb-polo', reason: 'Lamb and cumin again, slow and in one pot.' }],
  'uyghur-lamb-polo': [{ slug: 'cumin-lamb', reason: 'Lamb and cumin again, seared in a very hot pan.' }],
  shakshuka: [
    { slug: 'turkish-eggs', reason: 'Eggs and tomatoes again, over cool yogurt.' },
    { slug: 'halal-full-english', reason: 'Eggs for breakfast again, the British way.' },
  ],
  'turkish-eggs': [
    { slug: 'shakshuka', reason: 'Eggs and tomatoes again, all in one pan.' },
    { slug: 'hot-honey-halloumi', reason: 'Another quick one with yogurt and chili.' },
    { slug: 'beef-doner', reason: 'Garlic yogurt again, with crisp ribbons of beef.' },
  ],
  'kimchi-fried-rice': [
    { slug: 'egg-fried-rice', reason: 'Leftover rice again, without the kimchi.' },
    { slug: 'korean-smash-burger', reason: 'Another use for the jar of kimchi.' },
  ],
  'korean-smash-burger': [
    { slug: 'kimchi-fried-rice', reason: 'Another use for the jar of kimchi.' },
    { slug: 'smash-beef-tacos', reason: 'The same smashed beef, on a tortilla.' },
  ],
  'gambas-al-ajillo': [{ slug: 'spaghetti-aglio-e-olio', reason: 'Garlic, chili and olive oil again, on pasta.' }],
  'spaghetti-aglio-e-olio': [{ slug: 'gambas-al-ajillo', reason: 'Garlic, chili and olive oil again, with prawns.' }],
  'egg-fried-rice': [
    { slug: 'kimchi-fried-rice', reason: 'Leftover rice again, this time with kimchi.' },
    { slug: 'congee', reason: 'The other answer to leftover rice.' },
    { slug: 'tomato-egg-stir-fry', reason: 'Egg again, in a tomato sauce for plain rice.' },
  ],
  'hot-honey-halloumi': [
    { slug: 'chicken-gyros', reason: 'Another warm wrap, with chicken and tzatziki.' },
    { slug: 'turkish-eggs', reason: 'Chili and cool yogurt again, with eggs.' },
  ],
  'beef-and-broccoli': [
    { slug: 'crispy-chili-beef', reason: 'Strips of beef again, fried until they crackle.' },
    { slug: 'beef-chow-mein', reason: 'Beef from the wok again, with noodles.' },
  ],
  'beef-chow-mein': [
    { slug: 'beef-and-broccoli', reason: 'Beef from the wok again, with a dark sauce.' },
    { slug: 'beef-udon-noodles', reason: 'Fried beef noodles again, thick and chewy.' },
  ],
  'crispy-chili-beef': [
    { slug: 'beef-and-broccoli', reason: 'Strips of beef again, with no deep frying.' },
    { slug: 'kung-pao-chicken', reason: 'Sweet, sour and hot again, with chicken.' },
  ],
  'beef-udon-noodles': [{ slug: 'beef-chow-mein', reason: 'Fried beef noodles again, crisp in places.' }],
  'kung-pao-chicken': [{ slug: 'honey-garlic-chicken-stir-fry', reason: 'Chicken from the wok again, sticky and mild.' }],
  'honey-garlic-chicken-stir-fry': [{ slug: 'kung-pao-chicken', reason: 'Chicken from the wok again, with real heat.' }],
  'chewy-chocolate-chip-cookies': [{ slug: 'brown-butter-brownies', reason: 'Dark chocolate again, baked in one tray.' }],
  'brown-butter-brownies': [{ slug: 'chewy-chocolate-chip-cookies', reason: 'Dark chocolate again, in a chewy cookie.' }],
  'banana-bread': [{ slug: 'lemon-loaf', reason: 'Another loaf to slice, sharp with lemon.' }],
  'lemon-loaf': [{ slug: 'banana-bread', reason: 'Another loaf to slice, with brown butter.' }],
  'harissa-beef-tagine': [
    { slug: 'harissa-chicken-cutlets-sweet-potatoes', reason: 'The same jar of harissa, ready in an hour.' },
    { slug: 'slovak-beef-goulash', reason: 'Another slow beef pot, thick with onions.' },
  ],
  'harissa-chicken-cutlets-sweet-potatoes': [{ slug: 'harissa-beef-tagine', reason: 'The same jar of harissa, cooked slowly.' }],
  'prawn-summer-rolls': [{ slug: 'yam-talay', reason: 'Prawns and fresh herbs again, in a sharp salad.' }],
  'yam-talay': [{ slug: 'prawn-summer-rolls', reason: 'Prawns and fresh herbs again, in rice paper.' }],
  'beef-cottage-pie': [
    { slug: 'sunday-roast-chicken', reason: 'The other British dinner with plenty of gravy.' },
    { slug: 'classic-lasagna', reason: 'Beef mince again, under mozzarella.' },
  ],
  'sunday-roast-chicken': [{ slug: 'beef-cottage-pie', reason: 'The other British dinner with plenty of gravy.' }],
  'classic-lasagna': [
    { slug: 'dumpling-lasagna', reason: 'Layers again, made with dumpling wrappers.' },
    { slug: 'beef-cottage-pie', reason: 'Beef mince again, under potato.' },
  ],
  'halal-full-english': [
    { slug: 'shakshuka', reason: 'Eggs for breakfast again, all in one pan.' },
    { slug: 'sunday-roast-chicken', reason: 'Another British classic, made halal.' },
  ],
  'french-toast': [{ slug: 'talbina', reason: 'Another warm breakfast, ready in 10 minutes.' }],
  talbina: [
    { slug: 'congee', reason: 'Another warm bowl, made with leftover rice.' },
    { slug: 'french-toast', reason: 'Another breakfast, when there is more time.' },
  ],
  'smash-beef-tacos': [{ slug: 'korean-smash-burger', reason: 'The same smashed beef, in a bun.' }],
  'spanish-tortilla': [
    { slug: 'gambas-al-ajillo', reason: 'Another one from Spain, heavy on the garlic.' },
    { slug: 'potato-corn-soup-grilled-cheese', reason: 'Potatoes and onions again, as a warming soup.' },
  ],
  'potato-corn-soup-grilled-cheese': [{ slug: 'spanish-tortilla', reason: 'Potatoes and onions again, this time with eggs.' }],
  'golden-tofu-soba-bowl': [{ slug: 'salmon-rice-bowl', reason: 'Another bowl, with salmon and warm rice.' }],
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
