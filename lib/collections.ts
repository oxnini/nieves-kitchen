import { isFirstTime } from './first-time';
import type { RecipeSummary } from './types';

/**
 * Minimum per-serving protein (grams) for the quiet protein chip and the
 * high-protein collection. One tunable constant, per the 2026-07-03 spec.
 */
export const PROTEIN_CHIP_THRESHOLD = 25;

export interface Collection {
  slug: string;
  title: string;
  /** One line under the title. User-facing: no em dashes. */
  description: string;
  /** Where the banner links. */
  href: string;
  /** Membership predicate; null when the collection is a lens elsewhere (atlas). */
  includes: ((r: RecipeSummary) => boolean) | null;
  /** Margin-voice copy for an empty collection grid. */
  emptyCopy?: string;
  /**
   * While the collection has no recipes: where its home thread and its empty
   * grid point instead, so nothing ends on "Coming soon" (audit F14). Drops
   * away by itself once a recipe lands.
   */
  meanwhile?: {
    href: string;
    /** Replaces `description` on the home thread. */
    description: string;
    /** The thread's link line, after a count: "9 Sunnah foods in the pantry". */
    line: string;
    /** Under `emptyCopy` on the empty grid, with a button to `href`. */
    emptyNote: string;
    emptyAction: string;
  };
}

/**
 * Order is deliberate: the shelf for someone who has never cooked comes first,
 * and the Prophet's ﷺ table is always last. Sunnah is a thread, not a headline
 * (spec §3).
 */
export const COLLECTIONS: Collection[] = [
  {
    slug: 'first-time',
    title: 'First time cooking',
    description: 'Simple, forgiving dishes for a first evening in the kitchen.',
    href: '/recipes?collection=first-time',
    includes: isFirstTime,
    emptyCopy: 'The first few dishes are being chosen.',
  },
  {
    slug: 'high-protein',
    title: 'High protein, honest macros',
    description: 'Meals that pull their weight: 25g of protein or more per serving.',
    href: '/recipes?collection=high-protein',
    includes: (r) => r.nutrition.protein >= PROTEIN_CHIP_THRESHOLD,
    emptyCopy: 'Nothing here yet. The kitchen is working on it.',
  },
  {
    slug: 'sides',
    title: 'Sides to mix and match',
    description: 'Small dishes that finish a plate: pickled things, marinated eggs, and friends.',
    href: '/recipes?collection=sides',
    includes: (r) => r.category === 'side',
    emptyCopy: 'The first sides are on their way to the table.',
  },
  {
    // Two kinds of recipe, one shelf: every dessert, baked or not (category),
    // plus the baker's craft that isn't dessert, like bread (the `baking`
    // tag). A cake is both and appears once.
    slug: 'sweets',
    title: 'Sweets and bakes',
    description: 'Desserts, baked or not, and the breads and pastries worth turning the oven on for.',
    href: '/recipes?collection=sweets',
    includes: (r) => r.category === 'dessert' || r.tags.includes('baking'),
    emptyCopy: 'The first sweets and bakes are on their way to the table.',
  },
  {
    slug: 'travels',
    title: 'From my travels',
    description: 'Dishes with a passport. Browse them on the atlas.',
    href: '/atlas',
    includes: null,
  },
  {
    slug: 'sunnah',
    title: 'From the Prophet’s ﷺ table',
    description: 'Dishes he loved, cooked with care and cited with sources.',
    href: '/recipes?collection=sunnah',
    includes: (r) => r.isSunnah,
    emptyCopy: 'Talbina is coming to the table soon, insha’Allah.',
    // "Named in a hadith or the Quran", not "foods he loved": honey and
    // pomegranate cite the Quran, not something the Prophet ﷺ ate.
    meanwhile: {
      href: '/pantry?show=sunnah',
      description:
        'Foods named in a hadith or the Quran, each with its source. The dishes are on their way; the ingredients are already in the pantry.',
      line: 'Sunnah foods in the pantry',
      emptyNote: 'Until then, the Sunnah foods are in the pantry, each with its source.',
      emptyAction: 'See the Sunnah foods',
    },
  },
];

export function collectionBySlug(slug: string): Collection | undefined {
  return COLLECTIONS.find((c) => c.slug === slug);
}

/**
 * Per-collection accent classes, shared by the home chapter cards and the
 * /recipes shelf header. Literal class names so Tailwind sees them.
 */
export const COLLECTION_ACCENTS: Record<
  string,
  { bar: string; hover: string; edge: string; borderL: string }
> = {
  'first-time': {
    bar: 'bg-teal',
    hover: 'group-hover:text-teal',
    edge: 'hover:border-teal/50',
    borderL: 'border-teal',
  },
  'high-protein': {
    bar: 'bg-terracotta',
    hover: 'group-hover:text-terracotta',
    edge: 'hover:border-terracotta/40',
    borderL: 'border-terracotta',
  },
  sides: {
    bar: 'bg-sage',
    hover: 'group-hover:text-sage',
    edge: 'hover:border-sage/50',
    borderL: 'border-sage',
  },
  sweets: {
    bar: 'bg-brown-dark',
    hover: 'group-hover:text-brown-dark',
    edge: 'hover:border-brown-dark/40',
    borderL: 'border-brown-dark',
  },
  travels: {
    bar: 'bg-teal',
    hover: 'group-hover:text-teal',
    edge: 'hover:border-teal/50',
    borderL: 'border-teal',
  },
  sunnah: {
    bar: 'bg-turmeric',
    hover: 'group-hover:text-turmeric',
    edge: 'hover:border-turmeric/60',
    borderL: 'border-turmeric',
  },
};
