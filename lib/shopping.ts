import type { UnitSystem } from '@/hooks/useUnitPref';
import type { RecipeSummary } from '@/lib/types';
import { convertUnit, formatAmount } from '@/lib/units';

/**
 * The shopping list, worked out from the recipes on it (findability plan,
 * task 6). Pure: nothing here touches storage.
 *
 * Ingredient names are written for the cook ("garlic cloves, thinly sliced"),
 * so each is cut back to the thing you buy, and only then compared. The rule
 * throughout: two names merge when they are certainly the same purchase,
 * otherwise they stay two lines. A duplicate is harmless, a wrong merge ruins
 * dinner. Amounts are only added within one kind of unit.
 */

export interface ShoppingEntry {
  slug: string;
  servings: number;
}

export const PANTRY_AISLE = 'You may have these';

export const AISLES = [
  'Vegetables, fruit and herbs',
  'Meat and fish',
  'Dairy and eggs',
  'Tins, jars and sauces',
  'Grains, pasta and bread',
  'Spices',
  'Baking',
  'Other',
  PANTRY_AISLE,
] as const;
export type Aisle = (typeof AISLES)[number];

/** One amount on a line. `kind` is g, ml, tsp, or the counted thing ('' for "2 onions"). */
export interface AmountPart {
  kind: string;
  amount: number;
  /** For counted things whose recipe says roughly what they weigh. */
  grams?: number;
}

export interface ShoppingLine {
  key: string;
  label: string;
  aisle: Aisle;
  /** True only when every recipe that asks for it calls it optional. */
  optional: boolean;
  parts: AmountPart[];
  /** Some recipe also wants an unmeasured amount: a pinch, or rice to serve. */
  extra: false | 'a little' | 'to serve';
  recipes: { slug: string; name: string }[];
}

export interface ShoppingGroup {
  aisle: Aisle;
  lines: ShoppingLine[];
}

/* ── From an ingredient's name to the thing you buy ─────────────────────── */

/** Made while cooking, comes out of the tap, or is a second way to do
    something the list already covers ("or, to make your own: ..."). */
const NOT_SHOPPING = [
  /^(cold |warm |hot |boiling |iced )?water\b/i,
  /^ice cubes?\b/i,
  /^reserved pasta water\b/i,
  /^hot poaching stock\b/i,
  /^strained, skimmed broth\b/i,
  /^brine from\b/i,
  /^kimchi juice\b/i,
  /^or\b/i,
  /\bfor frying your own\b/i,
];

/** Unmeasured lines that name several things at once. */
const SEVERAL: [RegExp, string[]][] = [
  [/^(fine )?salt and black pepper\b/i, ['salt', 'black pepper']],
  [/^(fine )?salt and white pepper\b/i, ['salt', 'white pepper']],
  [/^coriander and parsley, a small handful each/i, ['coriander, a small handful', 'parsley, a small handful']],
  [/^thyme and rosemary\b/i, ['fresh thyme', 'fresh rosemary']],
  [/^fresh coriander and spring onion\b/i, ['fresh coriander', 'spring onion']],
  [/^(sliced )?fresh green chili(, sliced,)? and coriander\b/i, ['fresh green chili', 'coriander']],
  [/^parsley or coriander, and sliced fresh green chili\b/i, ['coriander or parsley', 'fresh green chili']],
  [/^soy sauce, black vinegar, chili oil, and chopped coriander\b/i, ['soy sauce', 'black vinegar', 'chili oil', 'coriander']],
];

/** Different words for one purchase: the cut-back name, then what to call it. */
const SAME_THING: Record<string, string> = {
  'ginger': 'fresh ginger',
  'coriander': 'fresh coriander',
  'coriander leaf': 'fresh coriander',
  'coriander leaf and tender stem': 'fresh coriander',
  'parsley or coriander': 'coriander or parsley',
  'flat-leaf parsley or coriander': 'coriander or parsley',
  'coriander or flat-leaf parsley': 'coriander or parsley',
  'parsley': 'fresh parsley',
  'dill': 'fresh dill',
  'mint leaf': 'mint leaves',
  'medium yellow onion': 'onions',
  'yellow onion': 'onions',
  'cornstarch': 'cornflour',
  'tomato paste': 'tomato purée',
  'tomato ketchup': 'ketchup',
  'tin of chopped tomato': 'tinned chopped tomatoes',
  'shredded mozzarella': 'grated mozzarella',
  'mozzarella': 'grated mozzarella',
  'sesame oil': 'toasted sesame oil',
  'white sugar': 'sugar',
  'granulated sugar': 'sugar',
  'granulated or caster sugar': 'caster or granulated sugar',
  'light brown soft sugar': 'soft light brown sugar',
  'fine salt': 'salt',
  'fine sea salt': 'salt',
  'flaky sea salt': 'flaky salt',
  'ground black pepper': 'black pepper',
  'dried chili flake': 'chili flakes',
  'whole cumin seed': 'cumin seeds',
  'harissa': 'harissa paste',
  'runny honey': 'honey',
  'soft butter': 'butter',
  'soft butter or oil': 'butter or oil',
  'oil or butter': 'butter or oil',
  'light spray of oil': 'oil spray',
  'sunflower or other neutral oil': 'neutral oil',
  'thick greek yogurt': 'full-fat Greek yogurt',
  'plain greek yogurt': 'full-fat Greek yogurt',
  'mayonnaise': 'mayonnaise',
  'sour kimchi': 'kimchi',
  'block of firm tofu': 'firm tofu',
  'floury potato': 'floury potatoes',
  'maris piper or king edward potato': 'floury potatoes',
  'boneless skinless chicken thigh fillet': 'boneless, skinless chicken thighs',
  'dried spaghetti or linguine': 'spaghetti or linguine',
  'shop-bought dumpling wrapper': 'dumpling wrappers',
  'cooked jasmine rice': 'cooked jasmine rice, from the day before',
  'day-old cooked jasmine rice': 'cooked jasmine rice, from the day before',
  'steamed jasmine rice': 'jasmine rice',
  'steamed rice': 'rice',
  'cooked plain white rice': 'rice',
  'beef stock cube': 'beef stock',
};

/** Said in brackets, and worth taking to the shop. The rest is for the cook. */
const HELPFUL_BRACKETS = /^(nam prik pao|korean chili flakes|pickled mustard stem|sushi|snow peas|pimentón dulce|bavette|passata)$/i;

/** Detail after the comma that changes what you buy. */
const FAT_OR_COCOA = /\b(?:about )?\d+(?: to \d+)?%(?: (?:fat|cocoa))?/i;

function singular(text: string): string {
  return text
    .toLowerCase()
    .replace(/\bchill(i|ies)\b/g, 'chil$1')
    .split(' ')
    .map((w) =>
      w === 'chilies' ? 'chili'
      : /ies$/.test(w) ? w.slice(0, -3) + 'y'
      : /leaves$/.test(w) ? w.slice(0, -3) + 'f'
      : /(oes|ches|shes)$/.test(w) ? w.slice(0, -2)
      : /[^sui]s$/.test(w) ? w.slice(0, -1)
      : w)
    .join(' ');
}

interface Named {
  key: string;
  label: string;
  /** The label is our own word for it, not the recipe's. */
  canonical?: string;
  size: string;
  /** What is counted, when the name says so: garlic comes in cloves. */
  counted?: string;
}

/** "large onions, cut into wedges" → { key: 'onion', label: 'onions', size: 'large' } */
function nameToBuy(raw: string): Named {
  const kept: string[] = [];
  let text = raw
    .replace(/^and, for the air fryer: /i, '')
    .replace(/boneless, skinless/i, 'boneless skinless')
    .replace(/^well-fermented, sour kimchi/i, 'sour kimchi')
    .replace(/\s*\(([^)]*)\)/g, (_, inside: string) => {
      const fact = inside.match(FAT_OR_COCOA);
      if (fact) kept.push(`, ${fact[0]}`);
      return HELPFUL_BRACKETS.test(inside) ? ` (${inside})` : '';
    });
  const comma = text.indexOf(',');
  if (comma > -1) {
    const detail = text.slice(comma);
    const fact = detail.match(FAT_OR_COCOA);
    if (fact) kept.push(`, ${fact[0]}`);
    if (/prawn/i.test(text)) {
      if (/head-on/i.test(detail)) kept.push(', head-on');
      else if (/\bpeeled/i.test(detail)) kept.push(', peeled');
    }
    if (/two thirds yellow/i.test(detail)) kept.push(', two thirds yellow and one third red');
    text = text.slice(0, comma);
  }
  text = text
    .replace(/ (for the|for dusting|to serve|to taste|to garnish|to finish)\b.*$/i, '')
    .replace(/^a (big |small |large )?handful of /i, '')
    .replace(/^a (little more|little|few|light spray of) /i, (_, w: string) => (/spray/.test(w) ? 'light spray of ' : ''))
    .replace(/^squeeze of /i, '')
    .replace(/^sliced (?=fresh)/i, '')
    .replace(/ from a jar$/i, '')
    .replace(/^(good|freshly cracked) /i, '')
    .trim();

  // "halal gochujang" and "gochujang" are one jar; the label keeps the word.
  let size = '';
  const bare = text.replace(/^(large|medium|small) /i, (_, s: string) => { size = s.toLowerCase(); return ''; });
  let label = (bare + kept.join('')).replace('boneless skinless', 'boneless, skinless');
  if (/^cooked .*rice$/i.test(label) && /\bday\b/i.test(raw)) label += ', from the day before';
  let key = singular(bare.replace(/ \([^)]*\)/g, ''))
    .replace(/\bhalal /, '')
    .replace(/^(very ripe|ripe) /, '')
    .replace(/^fresh (?=(ginger|coriander|parsley|dill|green|red|lemon|lime|flat-leaf)\b)/, '');

  if (/^(garlic clove|garlic)$/.test(key)) {
    return { key: 'garlic', label: 'garlic', size: '', counted: 'clove' };
  }
  if (/^(head of garlic|whole garlic bulb)$/.test(key)) {
    return { key: 'garlic', label: 'garlic', size: '', counted: 'bulb' };
  }
  if (/^egg( yolk)?$/.test(key)) {
    // One size of box: if any recipe wants large eggs, large eggs do for all.
    return { key: 'egg', label: size ? 'large eggs' : 'eggs', size: '', counted: key === 'egg' ? '' : 'yolk' };
  }
  if (/^rosemary( sprig)?$|^fresh rosemary$/.test(key)) {
    return { key: 'fresh rosemary', label: 'fresh rosemary', size: '', counted: 'sprig' };
  }

  let canonical: string | undefined = SAME_THING[key];
  if (canonical) key = singular(canonical.replace('boneless, skinless', 'boneless skinless'));
  else if (Object.values(SAME_THING).includes(label.toLowerCase())) canonical = label;
  key += kept.join('').toLowerCase();
  return { key, label, canonical, size, counted: key === 'fresh ginger' ? 'thick slice' : undefined };
}

/* ── Aisles ─────────────────────────────────────────────────────────────── */

const PANTRY_BASIC = new RegExp(
  '^(' + [
    '(flaky )?salt', '(black|white|ground white or black) pepper',
    'sugar', '(caster|caster or granulated) sugar',
    '(oil|olive oil)( spray)?', '(neutral|sunflower|vegetable|mild olive|extra virgin olive) oil',
    'sunflower or (rapeseed|vegetable) oil', 'butter or oil',
  ].join('|') + ')$',
);

/** First match wins, so the particular comes before the general: coconut milk
    before milk, ground coriander before coriander, stock before chicken. */
const AISLE_WORDS: [Aisle, RegExp][] = [
  ['Dairy and eggs', /^(unsalted )?butter\b|\begg$/],
  ['Baking', /\b(corn)?flour\b(?! tortilla)|starch|baking powder|bicarbonate|yeast|sugar(?! snap)|chocolate(?! hazelnut)|vanilla|pecan|pistachio|almond/],
  ['Tins, jars and sauces', /coconut milk|sauce|paste|purée|passata|stock|vinegar|ketchup|mayonnaise|mustard$|honey|syrup|sesame oil|chili oil|chili crisp|chili jam|peanut butter|hazelnut spread|tinned|baked bean|olives?\b(?! oil)|gherkin|kimchi|pickled|zha cai|gochujang|sriracha|hoisin|tzatziki|curry roux|dripping|chicken fat|fried shallot|seaweed/],
  ['Spices', /ground |powder|granule|paprika|cayenne|cumin|caraway|flake|peppercorn|sumac|dried (oregano|thyme|mint|marjoram|harissa|red chili|guindilla)|gochugaru|bay leaf|msg|seasoning|sesame seed$|black seed$/],
  ['Grains, pasta and bread', /rice|noodle|spaghetti|lasagna|vermicelli|bread|baguette|brioche|sourdough|bun|pita|khubz|wrap|tortilla|breadcrumb|yorkshire|couscous/],
  ['Meat and fish', /beef|lamb|chicken|steak|turkey|chorizo|sausage|prawn|squid|salmon/],
  ['Dairy and eggs', /milk|yogurt|mozzarella|cheddar|halloumi|cream|cheese|tofu/],
  ['Vegetables, fruit and herbs', /onion|garlic|ginger|chili|pepper|tomato|potato|carrot|broccoli|cabbage|cucumber|lettuce|leek|celery|mushroom|mangetout|green bean|edamame|\bpea$|corn|beansprout|shallot|lemon|lime|avocado|banana|\bdate|fruit|coriander|parsley|mint|basil|dill|thyme|rosemary|pandan|chive/],
];

function aisleOf(key: string): Aisle {
  if (PANTRY_BASIC.test(key)) return PANTRY_AISLE;
  return AISLE_WORDS.find(([, words]) => words.test(key))?.[0] ?? 'Other';
}

/* ── Amounts ────────────────────────────────────────────────────────────── */

/** Into grams, millilitres or teaspoons; anything else is counted as itself. */
function toBase(amount: number, unit: string): { kind: string; amount: number } {
  const u = unit.toLowerCase().trim();
  if (/^(tsps?|teaspoons?)$/.test(u)) return { kind: 'tsp', amount };
  if (/^(tbsps?|tablespoons?)$/.test(u)) return { kind: 'tsp', amount: amount * 3 };
  const m = convertUnit(amount, u, 'metric');
  if (/^(g|grams?)$/.test(m.unit)) return { kind: 'g', amount: m.amount };
  if (m.unit === 'kg') return { kind: 'g', amount: m.amount * 1000 };
  if (m.unit === 'ml') return { kind: 'ml', amount: m.amount };
  if (/^(l|liters?|litres?)$/.test(m.unit)) return { kind: 'ml', amount: m.amount * 1000 };
  return { kind: u, amount };
}

/** "about 400g total" for two breasts, "about 150g each": grams for `count` of them. */
function weightOf(name: string, count: number, authored: number): number | undefined {
  const m = name.match(/([\d.]+)(?: to ([\d.]+))?\s?(kg|g)\b(?! raw)( each)?/);
  if (!m) return undefined;
  const middle = (Number(m[1]) + Number(m[2] ?? m[1])) / 2 * (m[3] === 'kg' ? 1000 : 1);
  return m[4] ? middle * count : middle * (count / authored);
}

interface Need extends Omit<Named, 'size' | 'counted'> {
  optional: boolean;
  part: AmountPart | null;
  /** Unmeasured, but a dish of its own ("steamed rice, to serve"), not a pinch. */
  toServe: boolean;
}

function needsOf(name: string, amount: number, unit: string, scale: number, inOptionalGroup = false): Need[] {
  if (NOT_SHOPPING.some((p) => p.test(name))) return [];
  const optional = inOptionalGroup || /\boptional\b/i.test(name);
  const several = amount === 0 && SEVERAL.find(([p]) => p.test(name));
  if (several) {
    return several[1].flatMap((n) => needsOf(n, 0, '', scale).map((need) => ({ ...need, optional })));
  }

  const { size, counted, ...named } = nameToBuy(name);
  let part: AmountPart | null = null;
  if (amount > 0) {
    const base = toBase(amount * scale, unit);
    if (base.kind === '') {
      part = { kind: counted ?? size, amount: base.amount, grams: weightOf(name, base.amount, amount) };
    } else {
      part = base;
    }
  } else {
    // "a small handful": the one unmeasured amount you can shop for.
    const handful = name.match(/\b(couple of )?handfuls?\b/i);
    if (handful) part = { kind: 'handful', amount: (handful[1] ? 2 : 1) * scale };
  }
  const toServe = !part && /\bto serve\b|^(steamed|cooked) /i.test(name);
  return [{ ...named, optional, part, toServe }];
}

const KIND_ORDER = ['', 'large', 'medium', 'small', 'bulb', 'clove', 'yolk', 'sprig', 'thick slice', 'g', 'ml', 'tsp', 'handful'];
const orderOf = (kind: string) => {
  const i = KIND_ORDER.indexOf(kind);
  return i < 0 ? KIND_ORDER.length : i;
};

const EPSILON = 1e-6;
const roundUp = (n: number, to: number) => Math.ceil(n / to - EPSILON) * to;

function weigh(amount: number, unit: 'g' | 'ml', system: UnitSystem): string {
  // Whole grams, and never a gram short.
  const rounded = roundUp(amount, 1);
  const metric = rounded >= 1000
    ? { amount: rounded / 1000, unit: unit === 'g' ? 'kg' : 'l' }
    : { amount: rounded, unit };
  const shown = convertUnit(metric.amount, metric.unit, system);
  const cups = shown.unit === 'cup' && shown.amount > 1 ? 'cups' : shown.unit;
  return `${formatAmount(shown.amount, shown.unit)} ${cups}`;
}

function spoons(tsp: number): string {
  if (tsp < 3 - EPSILON) return `${formatAmount(roundUp(tsp, tsp < 0.25 ? 0.125 : 0.25), 'tsp')} tsp`;
  // 4 tsp is "1½ tbsp" on a shopping list: near enough, and never short.
  return `${formatAmount(roundUp(tsp / 3, 0.5), 'tbsp')} tbsp`;
}

function formatPart(part: AmountPart, system: UnitSystem): string {
  const { kind, amount } = part;
  if (kind === 'g' || kind === 'ml') return weigh(amount, kind, system);
  if (kind === 'tsp') return spoons(amount);
  // Half an onion is a real amount; a third of an egg yolk is not.
  const whole = ['clove', 'yolk', 'sprig', 'handful', 'bulb', 'thick slice'].includes(kind);
  const n = roundUp(amount, whole ? 1 : 0.25);
  const sized = ['large', 'medium', 'small'].includes(kind);
  const noun = kind && !sized && n > 1 ? `${kind}s` : kind;
  const grams = part.grams ? ` (about ${weigh(roundUp(part.grams, part.grams > 50 ? 10 : 1), 'g', system)})` : '';
  return `${formatAmount(n)}${noun ? ` ${noun}` : ''}${grams}`;
}

/** "3 cloves + 10 g"; empty when no recipe gives an amount. */
export function lineAmount(line: ShoppingLine, system: UnitSystem): string {
  const parts = line.parts.map((p) => formatPart(p, system));
  if (line.extra === 'to serve') parts.push(parts.length > 0 ? 'some to serve' : 'to serve');
  else if (line.extra && parts.length > 0) parts.push('a little extra');
  return parts.join(' + ');
}

/* ── The list ───────────────────────────────────────────────────────────── */

const LIQUID = /sauce|vinegar|oil$|stock|milk|juice|syrup/;

function addPart(parts: AmountPart[], part: AmountPart) {
  const same = parts.find((p) => p.kind === part.kind);
  if (!same) {
    parts.push({ ...part });
    return;
  }
  same.amount += part.amount;
  // The weight is only worth saying when it covers all of them.
  same.grams = same.grams && part.grams ? same.grams + part.grams : undefined;
}

/** Spoons and millilitres of one liquid are one bottle. */
function pourTogether(key: string, parts: AmountPart[]): AmountPart[] {
  const tsp = parts.find((p) => p.kind === 'tsp');
  if (!tsp || !LIQUID.test(key)) return parts;
  const ml = parts.find((p) => p.kind === 'ml');
  if (!ml && tsp.amount < 24) return parts;
  const total = roundUp((ml?.amount ?? 0) + tsp.amount * 5, 5);
  return [...parts.filter((p) => p !== tsp && p !== ml), { kind: 'ml', amount: total }];
}

/** Counted by the piece, so "lime" for two recipes becomes "limes". */
const PIECES = /(lime|lemon|onion|carrot|cucumber|pepper|shallot|avocado|chili|tomato|potato)$/;

function labelFor(needs: Need[], parts: AmountPart[]): string {
  const labels = needs.map((n) => n.label);
  const longest = labels.reduce((a, b) => (b.length > a.length ? b : a));
  const agree = labels.every((l) => singular(l) === singular(longest));
  const canonical = needs.find((n) => n.canonical)?.canonical;
  let label = canonical && (!agree || /\bcubes?$/.test(longest)) ? canonical : longest;
  if (labels.some((l) => /\bhalal\b/i.test(l)) && !/\bhalal\b/i.test(label)) label = `halal ${label}`;
  const count = parts.reduce((n, p) => (['', 'large', 'medium', 'small'].includes(p.kind) ? n + p.amount : n), 0);
  if (count > 1 && PIECES.test(label)) label += /(chili|tomato|potato)$/.test(label) ? 'es' : 's';
  return label.charAt(0).toUpperCase() + label.slice(1);
}

/** "Fresh ginger" is looked for under G, and lemon juice beside the lemons. */
const sortName = (line: ShoppingLine) => line.label.toLowerCase().replace(/^(fresh|halal|ripe|whole) /, '');

/**
 * Lines for every recipe on the list, scaled and grouped by aisle. Slugs the
 * catalogue no longer has are skipped; empty groups are left out.
 */
export function buildShoppingList(entries: ShoppingEntry[], catalogue: RecipeSummary[]): ShoppingGroup[] {
  const bySlug = new Map(catalogue.map((r) => [r.id, r]));
  const wanted = new Map<string, { needs: Need[]; parts: AmountPart[]; recipes: Map<string, string> }>();

  for (const { slug, servings } of entries) {
    const recipe = bySlug.get(slug);
    if (!recipe) continue;
    const scale = servings / (recipe.servings || servings);
    for (const group of recipe.ingredients) {
      // Not "To finish (protein optional)", which is only partly so.
      const optionalGroup = /^optional\b|\(optional\)$/i.test(group.heading?.trim() ?? '');
      for (const ing of group.items) {
        for (const need of needsOf(ing.name, ing.amount, ing.unit, scale, optionalGroup)) {
          const line = wanted.get(need.key)
            ?? { needs: [] as Need[], parts: [] as AmountPart[], recipes: new Map<string, string>() };
          line.needs.push(need);
          if (need.part) addPart(line.parts, need.part);
          line.recipes.set(slug, recipe.name);
          wanted.set(need.key, line);
        }
      }
    }
  }

  const lines = [...wanted].map(([key, { needs, parts, recipes }]): ShoppingLine => ({
    key,
    label: labelFor(needs, parts),
    aisle: aisleOf(key),
    optional: needs.every((n) => n.optional),
    parts: pourTogether(key, parts).sort((a, b) => orderOf(a.kind) - orderOf(b.kind)),
    extra: needs.some((n) => n.toServe) ? 'to serve' : needs.some((n) => !n.part) ? 'a little' : false,
    recipes: [...recipes].map(([slug, name]) => ({ slug, name })),
  }));

  return AISLES
    .map((aisle) => ({
      aisle,
      lines: lines.filter((l) => l.aisle === aisle).sort((a, b) => sortName(a).localeCompare(sortName(b), 'en-GB')),
    }))
    .filter((g) => g.lines.length > 0);
}

/** One line as plain text, the way you would write it: "Carrots: 3". */
export function lineText(line: ShoppingLine, system: UnitSystem): string {
  const amount = lineAmount(line, system);
  return `${line.label}${line.optional ? ' (optional)' : ''}${amount ? `: ${amount}` : ''}`;
}

/** The list to send to a phone. Pass only what is still to buy. */
export function listAsText(groups: ShoppingGroup[], own: string[], system: UnitSystem): string {
  const blocks = groups
    .filter((g) => g.lines.length > 0)
    .map((g) => [g.aisle, ...g.lines.map((l) => `- ${lineText(l, system)}`)].join('\n'));
  if (own.length > 0) blocks.push(['Your own items', ...own.map((t) => `- ${t}`)].join('\n'));
  return blocks.join('\n\n');
}
