import type { Metadata } from 'next';
import { collectionBySlug } from './collections';
import { applyFilters, DEFAULT_FILTERS } from './filters';
import { SEARCH_NAMES } from '@/data/search-names';
import { formatMinutes } from './recipes/format';
import { SITE_NAME } from './site';
import type { Diet, Recipe, RecipeSummary } from './types';

/* What search engines and link previews are told about a page. Pure, so
   tests/seo.test.ts can hold every line to what the page really shows.
   User-facing: no em dashes. */

/** A country needs this many dishes to be a page of its own in search. */
export const COUNTRY_PAGE_MIN = 3;

const DIETS: Partial<Record<Diet, string>> = {
  vegetarian: 'Vegetarian',
  vegan: 'Vegan',
  'gluten-free': 'Gluten-free',
  'dairy-free': 'Dairy-free',
};

export type Query = Record<string, string | string[] | undefined>;

const place = (country: string) => (/^United |Netherlands|Philippines/.test(country) ? `the ${country}` : country);
const dishes = (n: number) => `${n} halal ${n === 1 ? 'dish' : 'dishes'}`;

/** A page that sets its own openGraph loses app/opengraph-image.jpg, and chat
    apps then blow up the favicon instead, so it has to be named here. Raise v when the picture changes. */
const SHARE_IMAGE = { url: '/opengraph-image.jpg?v=2', width: 1200, height: 630, type: 'image/jpeg', alt: SITE_NAME };

export function pageMeta(path: string, title: string, description: string): Metadata {
  return {
    title: `${title} · ${SITE_NAME}`,
    description,
    alternates: { canonical: path },
    openGraph: { type: 'website', siteName: SITE_NAME, locale: 'en_GB', title, description, url: path, images: [SHARE_IMAGE] },
  };
}

const MEAT = /\b(beef|chicken|lamb|turkey|steak|mince|sujuk)\b/i;
const NOT_MEAT = /\b(stock|broth|dripping|seasoning|optional)\b/i;
const hasMeat = (r: Pick<Recipe, 'isVegetarian' | 'ingredients'>) =>
  !r.isVegetarian && r.ingredients.some((g) => g.items.some((i) => MEAT.test(i.name) && !NOT_MEAT.test(i.name)));

/** Google cuts a title at about this many characters. */
export const TITLE_MAX = 60;

/** What people type: the dish, by the name they know (data/search-names.ts),
    "halal" where the meat makes it a real question, and "recipe". Google asks
    for titles that do not all repeat the same words, and shows the site's name
    above the title anyway, so that goes when there is no room. */
export function recipeTitle(r: Pick<Recipe, 'id' | 'name' | 'isVegetarian' | 'ingredients'>): string {
  const name = SEARCH_NAMES[r.id] ?? r.name;
  const halal = hasMeat(r) && !/halal/i.test(name) && !name.includes('(') ? 'Halal ' : '';
  const recipe = /\(| with(out)? /.test(name) ? '' : ' Recipe';
  const title = `${halal}${name}${recipe}`;
  const full = `${title} · ${SITE_NAME}`;
  return full.length <= TITLE_MAX ? full : title;
}

export function recipeDescription(r: Pick<Recipe, 'quote' | 'time' | 'servings' | 'nutrition'>): string {
  const facts = [`Halal, ready in ${formatMinutes(r.time.total)}`, `serves ${r.servings}`, r.nutrition.calories ? `${r.nutrition.calories} calories each` : null];
  return `${r.quote.trim()} ${facts.filter(Boolean).join(', ')}.`;
}

/** /recipes and the lists worth finding in search: a collection, a country or
    a diet on its own. Any other narrowing is the same page seen differently,
    so it points back to /recipes. */
export function recipesPageMeta(query: Query, catalogue: RecipeSummary[]): Metadata {
  const base = pageMeta('/recipes', 'Halal recipes from around the world',
    `${catalogue.length ? `${dishes(catalogue.length)} cooked at home` : 'Halal dishes cooked at home'}, with step-by-step methods. Search by ingredient, time, country or diet.`);
  const set = Object.entries(query).filter(([, v]) => v !== undefined && v !== '');
  if (set.length !== 1 || typeof set[0][1] !== 'string') return base;
  const [key, value] = set[0] as [string, string];
  const path = `/recipes?${new URLSearchParams({ [key]: value })}`;

  if (key === 'collection') {
    const c = collectionBySlug(value);
    const n = c?.includes ? catalogue.filter(c.includes).length : 0;
    return c && n ? pageMeta(path, `${c.title}: halal recipes`, `${c.description} ${dishes(n)}, cooked at home.`) : base;
  }
  if (key === 'country') {
    const from = catalogue.filter((r) => r.country === value);
    if (from.length < COUNTRY_PAGE_MIN) return base;
    return pageMeta(path, `Halal recipes from ${place(value)}`,
      `${dishes(from.length)} from ${place(value)}, cooked at home: ${from.slice(0, 3).map((r) => r.name).join(', ')}${from.length > 3 ? ' and more' : ''}.`);
  }
  if (key === 'diet' && DIETS[value as Diet]) {
    const n = applyFilters(catalogue, { ...DEFAULT_FILTERS, diets: [value as Diet] }).length;
    return n ? pageMeta(path, `${DIETS[value as Diet]} halal recipes`, `${dishes(n)} that ${n === 1 ? 'is' : 'are'} ${value}, cooked at home, with step-by-step methods.`) : base;
  }
  return base;
}

/** The lists above that have something in them, for the sitemap. */
export function listPages(catalogue: RecipeSummary[]): string[] {
  const queries: Query[] = [
    ...['first-time', 'high-protein', 'sides', 'sweets', 'sunnah'].map((collection) => ({ collection })),
    ...[...new Set(catalogue.flatMap((r) => r.country ?? []))].sort().map((country) => ({ country })),
    ...Object.keys(DIETS).map((diet) => ({ diet })),
  ];
  return queries.map((q) => recipesPageMeta(q, catalogue).alternates!.canonical as string).filter((p) => p !== '/recipes');
}
