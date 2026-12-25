// data/short-method/index.ts
//
// The short method: one tight line per step, for a cook who knows the moves.
// Groups and items match the recipe's `steps` exactly (tests/short-method.test.ts).
//
// Which export to use:
// - `loadShortMethod(slug)` (this file) is for the browser. Each recipe is its
//   own dynamic import, so a page downloads only the one recipe it shows.
// - `shortMethod(slug)` (./index.server.ts) is synchronous and holds every
//   recipe. Import it only from Server Components, scripts and tests.
//
// Adding a recipe: add its file, then one line here and one in index.server.ts.

type Loader = () => Promise<{ default: string[][] }>;

const LOADERS: Record<string, Loader> = {
  'air-fryer-gochujang-chicken': () => import('./air-fryer-gochujang-chicken'),
  'banana-bread': () => import('./banana-bread'),
  'beef-and-broccoli': () => import('./beef-and-broccoli'),
  'beef-chow-mein': () => import('./beef-chow-mein'),
  'beef-cottage-pie': () => import('./beef-cottage-pie'),
  'beef-doner': () => import('./beef-doner'),
  'beef-udon-noodles': () => import('./beef-udon-noodles'),
  'brown-butter-brownies': () => import('./brown-butter-brownies'),
  'chewy-chocolate-chip-cookies': () => import('./chewy-chocolate-chip-cookies'),
  'chicken-gyros': () => import('./chicken-gyros'),
  'chicken-katsu': () => import('./chicken-katsu'),
  'chinese-prawn-spaghetti': () => import('./chinese-prawn-spaghetti'),
  'cinnamon-swirl-cake': () => import('./cinnamon-swirl-cake'),
  'classic-lasagna': () => import('./classic-lasagna'),
  'congee': () => import('./congee'),
  'crispy-chili-beef': () => import('./crispy-chili-beef'),
  'cumin-lamb': () => import('./cumin-lamb'),
  'dumpling-lasagna': () => import('./dumpling-lasagna'),
  'egg-fried-rice': () => import('./egg-fried-rice'),
  'french-toast': () => import('./french-toast'),
  'gambas-al-ajillo': () => import('./gambas-al-ajillo'),
  'gochujang-beef-meatballs': () => import('./gochujang-beef-meatballs'),
  'gochujang-fried-chicken': () => import('./gochujang-fried-chicken'),
  'golden-tofu-soba-bowl': () => import('./golden-tofu-soba-bowl'),
  'hainanese-chicken-rice': () => import('./hainanese-chicken-rice'),
  'halal-full-english': () => import('./halal-full-english'),
  'harissa-beef-tagine': () => import('./harissa-beef-tagine'),
  'harissa-chicken-cutlets-sweet-potatoes': () => import('./harissa-chicken-cutlets-sweet-potatoes'),
  'honey-garlic-chicken-stir-fry': () => import('./honey-garlic-chicken-stir-fry'),
  'honey-soy-salmon': () => import('./honey-soy-salmon'),
  'hot-honey-halloumi': () => import('./hot-honey-halloumi'),
  'kimchi-fried-rice': () => import('./kimchi-fried-rice'),
  'korean-smash-burger': () => import('./korean-smash-burger'),
  'kung-pao-chicken': () => import('./kung-pao-chicken'),
  'kuraci-rezen': () => import('./kuraci-rezen'),
  'lemon-loaf': () => import('./lemon-loaf'),
  'potato-corn-soup-grilled-cheese': () => import('./potato-corn-soup-grilled-cheese'),
  'prawn-summer-rolls': () => import('./prawn-summer-rolls'),
  'salmon-rice-bowl': () => import('./salmon-rice-bowl'),
  'shakshuka': () => import('./shakshuka'),
  'slovak-beef-goulash': () => import('./slovak-beef-goulash'),
  'slovak-langos': () => import('./slovak-langos'),
  'smash-beef-tacos': () => import('./smash-beef-tacos'),
  'spaghetti-aglio-e-olio': () => import('./spaghetti-aglio-e-olio'),
  'spanish-tortilla': () => import('./spanish-tortilla'),
  'sunday-roast-chicken': () => import('./sunday-roast-chicken'),
  'talbina': () => import('./talbina'),
  'thai-green-curry': () => import('./thai-green-curry'),
  'tomato-egg-stir-fry': () => import('./tomato-egg-stir-fry'),
  'turkish-eggs': () => import('./turkish-eggs'),
  'uyghur-lamb-polo': () => import('./uyghur-lamb-polo'),
  'xinjiang-lamb-dumplings': () => import('./xinjiang-lamb-dumplings'),
  'yam-talay': () => import('./yam-talay'),
  'zemiakove-placky': () => import('./zemiakove-placky'),
};

/** The short method for one recipe, or null when there is none. */
export async function loadShortMethod(slug: string): Promise<string[][] | null> {
  if (!Object.hasOwn(LOADERS, slug)) return null;
  return (await LOADERS[slug]()).default;
}
