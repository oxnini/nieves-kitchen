// data/recipes/turkish-eggs.ts
import type { RecipeInput } from './_types';

const recipe: RecipeInput = {
  title: 'Turkish Eggs',
  country: 'Turkey',
  featuredIngredients: ['garlic', 'eggs', 'yoghurt', 'butter'],
  category: 'main',
  difficulty: 'Easy',
  servings: 2,
  time: { active: 25, total: 30 },
  yield: 'Serves 2, with 2 poached eggs each',
  tags: ['quick', 'comfort food', 'vegetarian', 'budget-friendly'],

  region: 'Middle East',
  coordinates: { lat: 39.0, lng: 35.0 },

  ingredients: [
    {
      heading: 'Garlic yogurt',
      items: [
        { name: 'full-fat yogurt, at room temperature', amount: 250, unit: 'g', note: 1 },
        { name: 'garlic clove, grated or crushed', amount: 1, unit: '' },
        { name: 'salt, to taste', amount: 0, unit: '' },
      ],
    },
    {
      heading: 'Tomato and onion base',
      items: [
        { name: 'good olive oil', amount: 2, unit: 'tbsp' },
        { name: 'onions, thinly sliced', amount: 2, unit: '' },
        { name: 'cherry tomatoes, halved', amount: 250, unit: 'g' },
        { name: 'harissa (optional)', amount: 1, unit: 'tbsp', note: 2 },
        { name: 'chili flakes', amount: 1, unit: 'tsp', note: 3 },
        { name: 'salt and black pepper, to taste', amount: 0, unit: '' },
      ],
    },
    {
      heading: 'To poach and finish',
      items: [
        { name: 'eggs', amount: 4, unit: '' },
        { name: 'white vinegar or apple cider vinegar (for the poaching water)', amount: 1, unit: 'tbsp' },
        { name: 'butter', amount: 1.5, unit: 'tbsp', note: 4 },
        { name: 'sweet paprika', amount: 0.5, unit: 'tsp' },
        { name: 'chili flakes', amount: 0.5, unit: 'tsp', note: 3 },
        { name: 'cayenne pepper, a pinch (optional, for more heat)', amount: 0, unit: '' },
        { name: 'fresh dill, chopped (optional)', amount: 0, unit: '' },
        { name: 'freshly cracked black pepper, to finish', amount: 0, unit: '' },
      ],
    },
    {
      heading: 'To serve',
      items: [
        { name: 'crusty sourdough bread', amount: 0, unit: '', note: 5 },
      ],
    },
  ],

  steps: [
    {
      heading: 'Before you start',
      items: [
        'Take the yogurt out of the fridge first. Cold yogurt under hot eggs is the one thing to avoid here.',
        'Thinly slice the onions, halve the cherry tomatoes, and grate or crush the garlic.',
      ],
    },
    {
      heading: 'Garlic yogurt',
      items: [
        'Stir the garlic and a good pinch of salt into the yogurt. Leave it out on the counter while you cook.',
      ],
    },
    {
      heading: 'Tomato and onion base',
      items: [
        'Warm the olive oil in a frying pan over medium-low heat. Cook the onions with a pinch of salt for 10 to 15 minutes, stirring now and then, until soft, sweet and lightly golden. Don\'t turn the heat up to rush them.',
        'Add the tomatoes and cook until they slump into the onions and release their juice.',
        'Stir in the harissa, if using, and the teaspoon of chili flakes. Cook for another minute or two, until it looks jammy, not watery. Season with salt and pepper and keep it warm.',
      ],
    },
    {
      heading: 'The spiced butter',
      items: [
        'Melt the butter in a small pan over medium-low heat until it foams. Stir in the paprika, the half teaspoon of chili flakes, and a pinch of cayenne if you want more heat.',
        'Swirl until it smells fragrant and turns a deep rust-red, then take it straight off the heat. Paprika burns quickly and goes bitter.',
      ],
    },
    {
      heading: 'Poach the eggs',
      items: [
        'Bring a wide saucepan of water to a gentle simmer and add the vinegar. You want small, lazy bubbles, because a hard boil tears the whites apart. Crack each egg into its own small cup.',
        'Stir the water into a gentle swirl and slide one egg into the middle. Poach for 2 to 3 minutes, until the white is set but the yolk still wobbles. Lift it out onto kitchen paper with a slotted spoon.',
        'Repeat with the rest, one at a time. To do two at once, skip the swirl and slide them in well apart.',
      ],
    },
    {
      heading: 'Assemble',
      items: [
        'Spread the garlic yogurt over two shallow bowls. Spoon on the warm tomato and onion base, then sit two eggs on each.',
        'Drizzle over the spiced butter, scatter with dill if using, and finish with plenty of black pepper. Serve straight away with sourdough for dipping.',
      ],
    },
  ],

  nutrition: { calories: 440, protein: 21, carbs: 16, fat: 33 },
  flavorProfile: { sweet: 2, salty: 2, sour: 3, bitter: 1, umami: 3, spicy: 3 },

  isVegetarian: true,
  isVegan: false,
  isGlutenFree: false,
  isDairyFree: false,

  quote:
    'Cool, garlicky yogurt under jammy onions and tomatoes, with two runny eggs to break over the top.',
  description:
    'I had my first Turkish eggs in a cute Hong Kong café by the pier, and I love dipping sourdough in them. The classic, çılbır, is poached eggs on garlic yogurt with spiced butter. My take adds a slow-cooked base of onions and cherry tomatoes, somewhere between çılbır and menemen, so there\'s something sweet and warm with every cool spoonful of yogurt.',
  attribution: 'A Nieves\'s Kitchen take on Turkish çılbır',

  headnoteIngredients:
    'Use a good full-fat yogurt, since there\'s a lot of it. The harissa is optional but I really encourage it.',
  headnoteInstructions:
    'The onions are the only part that needs patience. Have everything else ready before you poach, because the eggs won\'t wait.',

  tips: [
    'Optional: for neater eggs, crack each one into a fine sieve first and let the watery white drip away.',
    'The yolks keep cooking a little out of the water, so take the eggs out sooner rather than later.',
    'First eggs gone cold? Dip them back in the hot water for a few seconds.',
    'If the butter turns dark brown and smells sharp, start it again. It only takes a minute.',
  ],

  notes: [
    'Yogurt: low-fat works for a lighter version. It\'s a touch less rich but still good.',
    'Harissa: without it, lean on the chili flakes. Rose harissa is softer and more floral.',
    'Chili flakes: pul biber (Aleppo pepper) is milder and fruitier, if you can find it.',
    'Butter: olive oil works in its place, warmed gently with the same spices.',
    'Gluten-free: leave out the bread, or use a gluten-free loaf.',
  ],

  variations: [
    'Classic çılbır: skip the tomato and onion base, and put the eggs straight on the garlic yogurt with the spiced butter.',
    'Herbs: swap the dill for mint or parsley, or use a mix.',
  ],

  storage:
    'Best fresh, while the eggs are runny. To get ahead, make the tomato and onion base up to 2 days before and keep it in the fridge. Reheat until steaming hot.',

  dropcap: true,

  image: '/recipes/turkish-eggs-hero.webp',
  imageIsStock: false,
  images: [
    {
      url: '/recipes/turkish-eggs-hero.webp',
      caption: 'Poached eggs over garlic yogurt, under slow-cooked onions and tomatoes, with sourdough to scoop',
      width: 1038,
      height: 1300,
    },
  ],
};

export default recipe;
