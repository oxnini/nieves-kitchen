import type { RecipeSummary } from './types';

/**
 * The Ramadan page (/ramadan): dishes already on the site, chosen by hand for
 * when they are eaten. Each dish appears once. `why` must stay true to the
 * recipe (tests/ramadan.test.ts holds the times and servings to it).
 *
 * This is about cooking only: no rulings, and nothing about what is Sunnah
 * beyond the pantry entries, which carry their sources. User-facing: no em dashes.
 */
export interface RamadanSection {
  id: string;
  title: string;
  intro: string;
  dishes: { slug: string; why: string }[];
}

export const RAMADAN: RamadanSection[] = [
  {
    id: 'iftar',
    title: 'For iftar',
    intro: 'Warm, filling dinners, with most of the work done before sunset.',
    dishes: [
      { slug: 'potato-corn-soup-grilled-cheese', why: 'A deep bowl of soup in 40 minutes. The grilled cheese on the side is optional.' },
      { slug: 'harissa-beef-tagine', why: 'About 40 minutes of work, then the oven looks after it for the afternoon.' },
      { slug: 'chicken-gyros', why: 'Marinate the chicken in the morning, and dinner is about 45 minutes away.' },
      { slug: 'thai-green-curry', why: 'A big pot of curry in under an hour. Cook the jasmine rice alongside.' },
    ],
  },
  {
    id: 'suhoor',
    title: 'For suhoor',
    intro: 'Something warm before dawn, without much to do while you are half asleep.',
    dishes: [
      { slug: 'talbina', why: 'Ten minutes in one pan. Measure the flour the night before and it is easier still.' },
      { slug: 'turkish-eggs', why: 'Make the tomato base up to 2 days before, then poach the eggs in the morning.' },
      { slug: 'shakshuka', why: 'The sauce keeps for 3 days in the fridge. Warm it up and cook fresh eggs in it.' },
      { slug: 'congee', why: 'Leftover rice turned into silky porridge. It takes 50 minutes, but only 15 need you.' },
    ],
  },
  {
    id: 'make-ahead',
    title: 'Make ahead',
    intro: 'Cook these on a day with more time, and thank yourself later in the week.',
    dishes: [
      { slug: 'xinjiang-lamb-dumplings', why: 'Fold a batch, freeze them raw, and cook them straight from the freezer.' },
      { slug: 'gochujang-beef-meatballs', why: 'They freeze well, with or without the glaze. All they need is fresh rice.' },
      { slug: 'slovak-beef-goulash', why: 'It tastes better on the second day, and freezes for up to 3 months.' },
      { slug: 'beef-cottage-pie', why: 'Put it together the day before, then bake it from cold for about 40 minutes.' },
    ],
  },
  {
    id: 'for-a-crowd',
    title: 'When everyone comes round',
    intro: 'Big trays, one large platter, and something sweet to pass around after.',
    dishes: [
      { slug: 'classic-lasagna', why: 'One dish feeds 7, and the leftovers reheat beautifully.' },
      { slug: 'uyghur-lamb-polo', why: 'Lamb and rice on one large platter for the middle of the table. Generous for 4.' },
      { slug: 'cinnamon-swirl-cake', why: 'A tray cake that cuts into 15 pieces, and it keeps for up to 3 days.' },
      { slug: 'brown-butter-brownies', why: 'Sixteen squares that keep for 4 days, so you can bake them well before.' },
    ],
  },
];

/** A dish no longer in the catalogue is left out, and so is an empty section. */
export function ramadanSections(recipes: RecipeSummary[]) {
  return RAMADAN.map(({ dishes, ...section }) => ({
    ...section,
    dishes: dishes.flatMap(({ slug, why }) => {
      const recipe = recipes.find((r) => r.id === slug);
      return recipe ? [{ recipe, why }] : [];
    }),
  })).filter((s) => s.dishes.length > 0);
}

/** Expected dates, which the moon decides. Set the next year's here. */
const FIRST_FAST = Date.UTC(2027, 1, 8);
const HOME_LINK_FROM = Date.UTC(2026, 11, 28);
const HOME_LINK_UNTIL = Date.UTC(2027, 2, 10);

/** Whether home should point at the page: the weeks before, and the month. */
export const isRamadanSeason = (now: Date) => +now >= HOME_LINK_FROM && +now < HOME_LINK_UNTIL;

/** "The first fast is expected around 8 February 2027…", until that day. */
export function firstFastLine(now: Date): string | null {
  if (+now >= FIRST_FAST) return null;
  const day = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(FIRST_FAST);
  return `The first fast is expected around ${day}, depending on the moon.`;
}
