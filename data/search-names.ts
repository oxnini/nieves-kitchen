// data/search-names.ts
//
// What a dish is called in search results, when its name on the page is not
// what people type: a foreign name gets its English one beside it, and a long
// one is shortened. Only dishes that need it; the rest use their own name.
// Every word must be backed by the recipe (tests/search-ready.test.ts).
export const SEARCH_NAMES: Record<string, string> = {
  'beef-doner': 'Beef Döner at Home without a Spit',
  'classic-lasagna': 'Beef Lasagna without Béchamel',
  congee: 'Congee with Leftover Rice',
  'egg-fried-rice': 'Egg Fried Rice with a Crispy Egg',
  'gambas-al-ajillo': 'Gambas al Ajillo (Spanish Garlic Prawns)',
  'halal-full-english': 'Halal Full English Breakfast',
  'harissa-beef-tagine': 'Harissa Beef Tagine with Green Olives',
  'harissa-chicken-cutlets-sweet-potatoes': 'Harissa Chicken with Sweet Potatoes',
  'korean-smash-burger': 'Korean Smash Burger with Kimchi',
  'kuraci-rezen': 'Kurací Rezeň (Slovak Chicken Schnitzel)',
  'prawn-summer-rolls': 'Vietnamese Prawn Summer Rolls',
  shakshuka: 'Shakshuka with Harissa',
  'slovak-langos': 'Slovak Lángos (Fried Dough with Garlic)',
  'spaghetti-aglio-e-olio': 'Spaghetti Aglio e Olio (Garlic and Oil)',
  'spanish-tortilla': 'Spanish Tortilla (Tortilla de Patatas)',
  'sunday-roast-chicken': 'Sunday Roast Chicken with Gravy',
  talbina: 'Talbina (Barley Porridge)',
  'turkish-eggs': 'Turkish Eggs with Garlic Yogurt (Çılbır)',
  'uyghur-lamb-polo': 'Uyghur Lamb Pilaf (Polo)',
  'yam-talay': 'Yam Talay (Thai Seafood Salad)',
  'zemiakove-placky': 'Zemiakové Placky (Slovak Potato Pancakes)',
};
