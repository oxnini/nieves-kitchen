// data/recipes/harissa-chicken-cutlets-sweet-potatoes.ts
import type { RecipeInput } from './_types';

// Origin-less on purpose: an everyday weeknight plate with no single home, so
// no country, region or coordinates (it does not appear on the atlas).
const recipe: RecipeInput = {
  title: 'Harissa Chicken Cutlets with Mozzarella Air-Fryer Sweet Potatoes',
  featuredIngredients: ['chicken'],
  category: 'main',
  difficulty: 'Easy',
  servings: 2,
  time: { active: 25, total: 60 },
  yield: 'Serves 2',
  tags: ['high-protein'],

  ingredients: [
    {
      heading: 'Harissa chicken',
      items: [
        { name: 'large halal chicken breasts (about 400g total)', amount: 2, unit: '' },
        { name: 'harissa paste, or 2 tsp if yours is very hot', amount: 1, unit: 'tbsp', note: 1 },
        { name: 'olive oil, plus a little for the pan if pan-frying', amount: 1, unit: 'tbsp' },
        { name: 'garlic clove, finely grated', amount: 1, unit: '' },
        { name: 'fine salt and black pepper', amount: 0, unit: '' },
      ],
    },
    {
      heading: 'Mozzarella sweet potatoes',
      items: [
        { name: 'medium sweet potatoes (about 450 to 550g total)', amount: 2, unit: '' },
        { name: 'oil, for the potatoes', amount: 2, unit: 'tsp' },
        { name: 'grated mozzarella', amount: 100, unit: 'g', note: 2 },
        { name: 'spring onion, sliced, to finish (optional)', amount: 0, unit: '' },
        { name: 'fresh coriander, chopped, to finish (optional)', amount: 0, unit: '' },
        { name: 'ripe avocado, sliced, to serve (optional)', amount: 0, unit: '' },
        { name: 'plain Greek yogurt, to serve (optional)', amount: 0, unit: '' },
      ],
    },
  ],

  steps: [
    {
      heading: 'Start the sweet potatoes',
      items: [
        'Scrub and dry the sweet potatoes. Prick them a few times with a fork, rub with the oil and a pinch of salt, and air-fry whole and unwrapped at 200°C for 35 to 45 minutes, turning halfway. They\'re ready when a knife slides easily into the middle. Give larger potatoes a bit longer if needed.',
      ],
    },
    {
      heading: 'Marinate the chicken',
      items: [
        'While the potatoes cook, slice each breast in half horizontally to make four thin cutlets.',
        'Mix the harissa, olive oil and garlic, adding a pinch of salt if the paste needs it. Coat both sides of each cutlet. Cover and refrigerate until you\'re ready to cook. Shake off thick clumps and throw away any leftover marinade that touched raw chicken.',
      ],
    },
    {
      heading: 'Cook the cutlets',
      items: [
        'Pan method: heat a little olive oil in a frying pan over a medium heat. Cook the cutlets in a single layer, in batches if needed. Start checking at around 3 minutes per side, and turn the heat down if the harissa starts to catch.',
        'Air-fryer method: cook in a single layer at 190°C, turn after 5 minutes and start checking at 9 to 10 minutes in total. If you\'re using one air fryer for both, lift out the cooked potatoes while the chicken cooks, then return them to melt the cheese.',
        'With either method, cook until the thickest part reaches 75°C for 30 seconds. Without a thermometer, cut into the thickest part and check that it\'s steaming hot throughout, with no pink meat and clear juices. Set the cutlets aside to rest while you melt the cheese.',
      ],
    },
    {
      heading: 'Melt and serve',
      items: [
        'Split the potatoes lengthways and fluff the insides with a fork. Season with salt and pepper and scatter over the mozzarella.',
        'Air-fry at 190°C for 2 to 4 minutes, until melted. Sprinkle with spring onion and coriander if you like, and serve alongside the cutlets, with sliced avocado or a spoonful of plain Greek yogurt.',
      ],
    },
  ],

  nutrition: { calories: 700, protein: 60, carbs: 51, fat: 27 },
  flavorProfile: { sweet: 2, salty: 2, sour: 0, bitter: 0, umami: 2, spicy: 2 },

  isVegetarian: false,
  isVegan: false,
  isGlutenFree: true,
  isDairyFree: false,

  quote:
    'Thin harissa and garlic chicken cutlets beside sweet potatoes split open under a blanket of melted mozzarella.',
  description:
    'Thin, unbreaded chicken cutlets in a harissa and garlic marinade, with baked sweet potatoes split open and topped with melted mozzarella. Halving the breasts horizontally means the chicken cooks in minutes, so the sweet potatoes set the pace: they go into the air fryer first, and the chicken marinates while they bake. Cook the cutlets in a frying pan or in the air fryer, whichever suits you.',
  attribution: 'A Nieves\'s Kitchen original',

  headnoteInstructions:
    'The sweet potatoes take the longest, so start them first. If you are cooking everything in one air fryer, the potatoes come out while the cutlets cook, then go back in to melt the cheese while the chicken rests.',

  tips: [
    'Slice the breasts with a sharp knife and a flat hand on top, keeping the blade parallel to the board. Even cutlets cook evenly.',
    'Harissa can scorch over high heat. Keep the pan at medium and turn it down if the paste darkens too fast.',
  ],

  notes: [
    'Harissa: brands vary a great deal in heat. If yours is fiery, use 2 tsp.',
    'Mozzarella: choose one that is halal certified or made with vegetarian (microbial) rennet.',
  ],

  storage:
    'Best eaten fresh. Keep leftover chicken and potatoes covered in the fridge for up to 2 days, and reheat until steaming hot throughout.',

  dropcap: true,

  image: '/recipes/harissa-chicken-cutlets-sweet-potatoes-hero.webp',
  imageIsStock: false,
};

export default recipe;
