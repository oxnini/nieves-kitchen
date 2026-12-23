import { fitsDiet } from '@/lib/filters';
import type { CulinaryRegion, RecipeSummary } from '@/lib/types';

/* Words that describe a dish rather than name it: "quick", "no meat",
   "Italian", "30 minutes". Keys are already normalised (lib/search/text). */

export interface Concept {
  /** Shown as the reason a dish matched. User-facing. */
  label: (r: RecipeSummary) => string;
  test: (r: RecipeSummary) => boolean;
  /** Set when a dish can also match on the plain word, e.g. "breakfast". */
  orText?: boolean;
}

const concept = (label: string, test: Concept['test'], orText = false): Concept => ({ label: () => label, test, orText });
const tag = (t: string) => (r: RecipeSummary) => r.tags.includes(t);

/** No meal-time field in the data, so the morning dishes are named here. */
export const BREAKFAST = ['halal-full-english', 'french-toast', 'shakshuka', 'turkish-eggs', 'congee', 'talbina'];

/** Dishes whose method gives an air fryer way to cook the main part. */
export const AIR_FRYER = ['air-fryer-gochujang-chicken', 'harissa-chicken-cutlets-sweet-potatoes', 'chicken-katsu', 'crispy-chili-beef', 'golden-tofu-soba-bowl', 'honey-soy-salmon'];

const quick = concept('Quick', (r) => r.time.total <= 30 || r.tags.includes('quick'));
const vegetarian = concept('Vegetarian', (r) => fitsDiet(r, 'vegetarian'));
const vegan = concept('Vegan', (r) => r.isVegan);
const glutenFree = concept('Gluten-free', (r) => r.isGlutenFree);
const dairyFree = concept('Dairy-free', (r) => fitsDiet(r, 'dairy-free'));
const easy = concept('Easy', (r) => r.difficulty === 'Easy');
const sweet = concept('Dessert', (r) => r.category === 'dessert');
const main = concept('Main', (r) => r.category === 'main');
const cheap = concept('Budget friendly', tag('budget-friendly'));
const comfort = concept('Comfort food', tag('comfort food'));
const light = concept('Under 500 kcal', (r) => r.nutrition.calories <= 500 && r.category !== 'dessert');
const feast = concept('Weekend feast', tag('weekend feast'));
const breakfast = concept('Good for breakfast', (r) => BREAKFAST.includes(r.id), true);

/** Dishes holding any of a food group; the reason names the ingredient. */
const holds = (food: RegExp): Concept => {
  const find = (r: RecipeSummary) => r.ingredients.flatMap((g) => g.items).map((i) => food.exec(i.name)?.[0]).find(Boolean);
  return { label: (r) => `Has ${find(r)}`, test: (r) => find(r) !== undefined };
};
const FISH = 'salmon|tuna|cod|haddock|sea bass|mackerel|sardines?|anchov(?:y|ies)|trout';
const SHELLFISH = 'prawns?|shrimps?|squid|crab|mussels?|clams?|lobster|scallops?';

const CHEESE = /\b(?:cheese|mozzarella|cheddar|halloumi|parmesan|feta)\b/i;

const region = (...regions: CulinaryRegion[]): Concept => ({
  label: (r) => r.region ?? '',
  test: (r) => r.region !== null && regions.includes(r.region),
});

/** Diets come from checked flags. Nothing may stand in for one of these. */
export const DIET_CONCEPTS = new Set([vegetarian, vegan, glutenFree, dairyFree]);

/** What "no X" may be read as. Anything missing here cannot be left out. */
export const LEFT_OUT: Record<string, string> = {
  meat: 'vegetarian',
  dairy: 'dairy free', milk: 'dairy free', lactose: 'dairy free', cheese: 'dairy free', butter: 'dairy free', cream: 'dairy free', yogurt: 'dairy free',
  gluten: 'gluten free', wheat: 'gluten free',
};
/** Never in any recipe here, so leaving them out changes nothing. */
export const NEVER_HERE = new Set(['pork', 'ham', 'lard', 'alcohol', 'wine', 'beer']);

export const CONCEPTS: Record<string, Concept> = {
  quick, fast: quick, speedy: quick, weeknight: quick,
  easy, simple: easy, beginner: easy,
  vegetarian, veggie: vegetarian, meatless: vegetarian, 'no meat': vegetarian, 'meat free': vegetarian, 'without meat': vegetarian,
  vegan, 'plant based': vegan,
  'gluten free': glutenFree, 'no gluten': glutenFree, 'without gluten': glutenFree, coeliac: glutenFree, celiac: glutenFree,
  'dairy free': dairyFree, 'no dairy': dairyFree, 'without dairy': dairyFree,
  dessert: sweet, pudding: sweet, sweet, treat: sweet,
  main, dinner: main, supper: main, lunch: main,
  side: concept('Side', (r) => r.category === 'side'),
  breakfast, brunch: breakfast,
  spicy: concept('Spicy', tag('spicy')), hot: concept('Spicy', tag('spicy'), true),
  'one pot': concept('One pot', tag('one-pot')), 'one pan': concept('One pot', tag('one-pot')),
  'comfort food': comfort, comforting: comfort, comfort,
  'high protein': concept('High protein', (r) => r.nutrition.protein >= 25),
  protein: concept('High protein', (r) => r.nutrition.protein >= 25),
  'meal prep': concept('Good for meal prep', tag('meal-prep friendly')),
  cheap, budget: cheap,
  healthy: light, light, 'low calorie': light,
  feast, weekend: feast,
  // Coconut and chestnut mushrooms are not nuts.
  nut: holds(/\b(?:peanuts?|pecans?|hazelnuts?|pistachios?|almonds?|cashews?|walnuts?)\b/i),
  fish: holds(new RegExp(`\\b(?:${FISH}|fish sauce)\\b`, 'i')),
  shellfish: holds(new RegExp(`\\b(?:${SHELLFISH}|oyster sauce)\\b`, 'i')),
  seafood: holds(new RegExp(`\\b(?:${FISH}|${SHELLFISH})\\b`, 'i')),
  cheese: holds(CHEESE), cheesy: holds(CHEESE),
  'air fryer': concept('Works in an air fryer', (r) => AIR_FRYER.includes(r.id)),
  baking: concept('Baking', tag('baking')), bake: concept('Baking', tag('baking')),
  fusion: concept('Fusion', (r) => r.isFusion || r.tags.includes('fusion')),
  asian: region('East Asia', 'Southeast Asia', 'South Asia'),
  european: region('Western Europe', 'Eastern Europe'),
  african: region('North Africa', 'Sub-Saharan Africa'),
  'north african': region('North Africa'),
  'middle eastern': region('Middle East'),
  american: region('North America', 'South America'),
};

/** Nationality → country name as the data spells it (world-atlas names). */
export const NATIONALITIES: Record<string, string> = {
  chinese: 'China', korean: 'South Korea', japanese: 'Japan', italian: 'Italy', turkish: 'Turkey', thai: 'Thailand',
  vietnamese: 'Vietnam', malaysian: 'Malaysia', singaporean: 'Malaysia', spanish: 'Spain', french: 'France', greek: 'Greece',
  british: 'United Kingdom', english: 'United Kingdom', moroccan: 'Morocco', tunisian: 'Tunisia', mexican: 'Mexico',
  slovak: 'Slovakia', slovakian: 'Slovakia', cypriot: 'Cyprus', saudi: 'Saudi Arabia', indian: 'India', lebanese: 'Lebanon',
  persian: 'Iran', iranian: 'Iran', egyptian: 'Egypt', somali: 'Somalia', ethiopian: 'Ethiopia', indonesian: 'Indonesia',
  pakistani: 'Pakistan', portuguese: 'Portugal', german: 'Germany', brazilian: 'Brazil', uk: 'United Kingdom',
};

/** Real foods no recipe here has yet, one or two letters from a word that is
    here. Never "corrected": chickpeas are not a misspelt chicken, nor pears peas. */
export const NOT_A_TYPO = new Set(['chickpea', 'pear']);

/** Everyday names for a dish the title does not use. */
export const ALIASES: Record<string, string> = {
  'beef-doner': 'kebab shawarma', 'halal-full-english': 'bacon',
  'chicken-gyros': 'kebab shawarma wrap',
  'hainanese-chicken-rice': 'singapore',
  'golden-tofu-soba-bowl': 'buddha bowl',
  'spaghetti-aglio-e-olio': 'pasta', 'chinese-prawn-spaghetti': 'pasta', 'classic-lasagna': 'pasta',
  'prawn-summer-rolls': 'spring roll', 'talbina': 'porridge', 'congee': 'porridge', 'yam-talay': 'seafood salad',
  'gambas-al-ajillo': 'garlic prawn', 'slovak-langos': 'fried bread', 'zemiakove-placky': 'potato pancake',
  'kuraci-rezen': 'schnitzel', 'spanish-tortilla': 'omelette',
};
