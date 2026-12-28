// data/recipes/slovak-beef-goulash.ts
import type { RecipeInput } from './_types';

const recipe: RecipeInput = {
  title: 'Slovak Beef Goulash',
  country: 'Slovakia',
  featuredIngredients: ['beef'],
  category: 'main',
  difficulty: 'Medium',
  servings: 5,
  time: { active: 75, total: 270 },
  yield: '5 generous bowls',
  tags: ['high-protein', 'comfort food', 'meal-prep friendly', 'weekend feast'],

  region: 'Eastern Europe',
  coordinates: { lat: 48.7363, lng: 19.1462 },
  influences: ['Slovakia', 'Hungary'],

  ingredients: [
    {
      heading: 'The onion base',
      items: [
        { name: 'onions, about two thirds yellow and one third red, finely chopped', amount: 900, unit: 'g' },
        { name: 'neutral oil or beef dripping', amount: 2, unit: 'tbsp' },
        { name: 'red pepper, cut into thin strips', amount: 1, unit: '' },
        { name: 'green pepper, cut into thin strips', amount: 1, unit: '' },
        { name: 'tomato purée', amount: 1.5, unit: 'tbsp' },
      ],
    },
    {
      heading: 'The beef and spices',
      items: [
        { name: 'beef shin, cut into large chunks of about 5cm', amount: 1000, unit: 'g', note: 1 },
        { name: 'neutral oil, for browning', amount: 1, unit: 'tbsp' },
        { name: 'good sweet Hungarian paprika', amount: 3, unit: 'tbsp', note: 2 },
        { name: 'caraway seeds, lightly crushed', amount: 1, unit: 'tsp' },
        { name: 'dried marjoram, divided', amount: 2, unit: 'tsp' },
        { name: 'chili flakes or hot paprika, optional', amount: 0.5, unit: 'tsp' },
        { name: 'beef stock, plus a little water for topping up', amount: 750, unit: 'ml', note: 3 },
        { name: 'salt and white pepper', amount: 0, unit: '' },
      ],
    },
    {
      heading: 'To finish',
      items: [
        { name: 'garlic cloves, crushed', amount: 3, unit: '' },
        { name: 'cider vinegar', amount: 1, unit: 'tsp', note: 4 },
        { name: 'crusty baguette, sliced', amount: 1, unit: '', note: 5 },
        { name: 'red onion, very thinly sliced, to garnish', amount: 0.5, unit: '' },
        { name: 'parsley or coriander, and sliced fresh green chili, optional', amount: 0, unit: '' },
      ],
    },
  ],

  steps: [
    {
      heading: 'The onions, low and slow',
      items: [
        'Heat the 2 tablespoons of oil in a large heavy pot over medium-low heat. Add the onions and a pinch of salt and cook for about 45 minutes, stirring every few minutes.',
        'They go soft and see-through, then golden, then brown and jammy. Golden isn\'t enough: keep going until they collapse into a deep brown paste. If they\'re still pale at 45 minutes, give them longer.',
        'Whenever they stick, add a splash of water and scrape the bottom. Brown bits are flavour. Black bits taste bitter, so if you see any, turn the heat down and lift them out.',
        'Stir in the pepper strips and cook for another 10 minutes, until soft.',
      ],
    },
    {
      heading: 'Brown the beef',
      items: [
        'While the onions cook, pat the beef dry. Heat the tablespoon of oil in a frying pan over high heat and brown the beef in two batches, a few minutes a side, until deep brown. Lift onto a plate and salt it.',
        'Pour a ladle of the stock into the hot pan, scrape up the brown bits and keep the liquid.',
      ],
    },
    {
      heading: 'Paprika, then the long simmer',
      items: [
        'Stir the tomato purée into the onions for a minute or two, until a shade darker.',
        'Turn the heat off. Stir in the paprika, caraway and half the marjoram for 30 seconds, no longer. It should smell sweet and turn the onions brick red. Burnt paprika goes brown and bitter, and you can\'t fix it.',
        'Straight away, add the beef and its juices, the pan liquid, the chili if using, and enough stock to come just below the top of the meat. Season with salt and white pepper.',
        'Bring to a gentle simmer, then cook on low with the lid slightly ajar for 2½ to 3 hours, stirring now and then. It\'s ready when the beef breaks with a spoon. If it\'s still chewy, it needs longer.',
        'Short on time? Pressure cook on high for about 45 minutes instead, then let the pressure come down naturally. The whole recipe then takes about 2¼ hours (see note 6).',
        'If it looks thin, take the lid off for the last 15 to 20 minutes and let it bubble gently. If it gets too thick, add a splash of water.',
      ],
    },
    {
      heading: 'To the bowl',
      items: [
        'Turn off the heat. Stir in the garlic, the rest of the marjoram and the vinegar. The garlic only goes in now, so it stays sharp and fresh against all that slow-cooked sweetness. Taste and add salt: a pot this size needs more than you\'d think.',
        'Rest for 10 minutes, then ladle into bowls. Top with the raw red onion, and herbs or green chili if you like. Serve with the baguette.',
      ],
    },
  ],

  nutrition: { calories: 610, protein: 50, carbs: 50, fat: 22 },
  flavorProfile: { sweet: 2, salty: 3, sour: 1, bitter: 1, umami: 4, spicy: 2 },

  isVegetarian: false,
  isVegan: false,
  isGlutenFree: false,
  isDairyFree: true,

  quote:
    'Beef that breaks with a spoon, in a thick paprika sauce made from nearly a kilo of slow-cooked onions.',
  description:
    'My husband is Slovak and was telling me about goulash, so I tried my first one, a Hungarian one, in Thailand. This is his father\'s recipe, and his firm rule is to cook the onions far longer than feels right. They melt into the sauce and thicken it without any flour. I like mine with a baguette, lightly drizzled with honey and sprinkled with salt.',
  attribution: 'My Slovak father-in-law\'s recipe',

  headnoteIngredients:
    'The paprika matters most. Buy a sweet Hungarian one, and not one that\'s sat in the cupboard for a year. Shin is cheap and turns meltingly soft after a long simmer.',
  headnoteInstructions:
    'It takes about 4½ hours in a pot, but most of that is simmering on its own. Brown the beef while the onions cook to save time.',

  equipment: [
    'A large, heavy pot with a lid. A thick base helps stop the onions burning.',
  ],

  tips: [
    'Don\'t add too much stock at the start. It\'s easier to thin a goulash than to thicken one.',
    'Don\'t cut back on the oil. Paprika needs fat to give up its colour and flavour.',
    'Crush the caraway with the side of a knife, so it flavours the whole pot.',
  ],

  notes: [
    'Beef: cheek or chuck work too. Chuck may be tender in 2 hours, so check it earlier.',
    'Paprika: use 2 tablespoons instead of 3 for a milder pot.',
    'Stock: check the label, or buy a halal-certified one.',
    'Cider vinegar: a squeeze of lemon does the same job.',
    'Gluten-free: the goulash has no gluten, so just skip the baguette and serve it with potatoes or polenta.',
    'Pressure cooker: brown the beef in it to save washing a pan. If the goulash looks thin afterwards, simmer it with the lid off before adding the garlic.',
  ],

  variations: [
    'The Slovak way. Serve it with boiled potatoes or bread dumplings in place of the baguette.',
    'With potato pancakes. I sometimes have it with zemiakové placky, which are Slovak potato pancakes.',
    'With mash or polenta. Both are really good with it. Honestly, anything is.',
    'With coriander. It isn\'t traditional, but it\'s one of my favourite ways to finish it.',
    'Hotter. Swap some of the sweet paprika for hot, or add sliced green chili at the end.',
  ],

  storage:
    'Keeps in the fridge for 3 to 4 days, and tastes better on the second. Freeze for up to 3 months. Reheat gently with a splash of water until steaming hot.',

  dropcap: true,

  image: '/recipes/slovak-beef-goulash-hero-3.webp',
  imageIsStock: false,
};

export default recipe;
