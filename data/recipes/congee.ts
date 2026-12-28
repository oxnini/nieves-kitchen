// data/recipes/congee.ts
import type { RecipeInput } from './_types';

const recipe: RecipeInput = {
  title: 'Congee',
  country: 'China',
  category: 'main',
  difficulty: 'Easy',
  servings: 4,
  time: { active: 15, total: 50 },
  yield: 'Serves 4, or two big bowls with seconds',
  tags: ['one-pot', 'comfort food', 'budget-friendly'],

  region: 'East Asia',
  coordinates: { lat: 23.1291, lng: 113.2644 },

  ingredients: [
    {
      heading: 'The congee base',
      items: [
        { name: 'day-old cooked jasmine rice, fridge cold', amount: 400, unit: 'g', note: 1 },
        { name: 'water', amount: 1200, unit: 'ml' },
        { name: 'chicken stock, optional, or use all water', amount: 400, unit: 'ml', note: 2 },
        { name: 'ginger, cut into thick coins and smashed', amount: 4, unit: '' },
        { name: 'salt, plus more to taste at the end', amount: 1, unit: 'tsp' },
        { name: 'hot water, held back to loosen at the end', amount: 200, unit: 'ml' },
      ],
    },
    {
      heading: 'To finish',
      items: [
        { name: 'boneless, skinless chicken thighs, thinly sliced', amount: 400, unit: 'g' },
        { name: 'light soy sauce', amount: 1, unit: 'tsp', note: 3 },
        { name: 'white pepper', amount: 0.5, unit: 'tsp' },
        { name: 'cornflour', amount: 1, unit: 'tsp' },
      ],
    },
    {
      heading: 'To garnish, take what you like',
      items: [
        { name: 'light soy sauce, per bowl', amount: 1, unit: 'tbsp', note: 3 },
        { name: 'toasted sesame oil, per bowl', amount: 1, unit: 'tsp' },
        { name: 'spring onions, finely sliced', amount: 3, unit: '' },
        { name: 'coriander, roughly chopped, a big handful', amount: 0, unit: '' },
        { name: 'ginger, finely julienned', amount: 0, unit: '' },
        { name: 'white pepper, plenty of it', amount: 0, unit: '' },
        { name: 'chili crisp, to taste', amount: 0, unit: '', note: 4 },
        { name: 'crispy fried shallots or fried garlic slices', amount: 0, unit: '' },
        { name: 'dried Chinese anchovies', amount: 0, unit: '', note: 5 },
        { name: 'roasted peanuts, roughly chopped', amount: 0, unit: '' },
        { name: 'zha cai (pickled mustard stem), finely chopped', amount: 0, unit: '' },
        { name: 'salt, to taste', amount: 0, unit: '' },
      ],
    },
  ],

  steps: [
    {
      heading: 'Before you start',
      items: [
        'Break up the cold rice with your fingers or the back of a spoon. Any lump you leave in now will still be a lump at the end.',
        'Cut the ginger into thick coins and smash each one under the side of a knife, so it gives more flavour to the pot.',
        'Slice the chicken thinly and toss it with the teaspoon of soy sauce, the white pepper and the cornflour. The cornflour keeps it silky.',
      ],
    },
    {
      heading: 'The congee',
      items: [
        'Put the rice, water, stock if using, smashed ginger and salt into a heavy pot. It\'ll look like far too much liquid. It isn\'t.',
        'Bring to the boil, with the lid on if you\'re in a hurry. Then take the lid off and leave it off, or the pot will boil over.',
        'Turn down to a steady simmer and cook for about 35 minutes. Stir every five to ten minutes, dragging the spoon right across the bottom so nothing sticks.',
        'At first it looks like rice sitting in water. Around 25 minutes it turns to porridge, then thickens quickly. Stop early if you like some grain left, or keep going for smoother.',
        'Taste it and salt it properly now, before anything else goes in.',
      ],
    },
    {
      heading: 'Add the chicken',
      items: [
        'Scatter in the chicken a piece at a time, so it doesn\'t clump. Simmer for 4 to 5 minutes, until there\'s no pink left and the biggest piece is steaming hot inside. Then take it off the heat, before it goes stringy.',
        'It should fall off the spoon in a slow ribbon. Too thick? Stir in the hot water, a splash at a time. It thickens again in the bowl.',
        'Fish out the ginger coins, or leave them in for whoever finds them.',
      ],
    },
    {
      heading: 'Build the bowl',
      items: [
        'Ladle into bowls and stir through about a tablespoon of soy sauce and a teaspoon of sesame oil each.',
        'Pile on the soft things: coriander, spring onion, julienned ginger and plenty of white pepper, plus chili crisp if you want heat.',
        'Add the crunch last, so it stays crunchy: fried shallots or garlic, dried anchovies, chopped peanuts, zha cai. Take what you like, and eat it hot.',
      ],
    },
  ],

  nutrition: { calories: 370, protein: 24, carbs: 31, fat: 16 },
  flavorProfile: { sweet: 1, salty: 3, sour: 0, bitter: 0, umami: 4, spicy: 1 },

  isVegetarian: false,
  isVegan: false,
  isGlutenFree: false,
  isDairyFree: true,

  quote:
    'The best thing to do with last night\'s rice, and what you want most when you\'re cold, tired or coming down with something.',
  description:
    'I make congee on slow mornings when I\'m craving something warm. It\'s rice cooked in far more water than seems reasonable, until it turns into silky porridge. Every rice-eating country keeps its own version. Cantonese jook is the silkiest, where the grains dissolve away entirely, Teochew muay keeps them loose and separate in a thin broth, and the same idea turns up as okayu in Japan, juk in Korea and lugaw in the Philippines. This one starts with leftover rice, for the evenings you can\'t face making fried rice again, so it\'s about 35 minutes of mostly ignoring a pot. I like putting dried Chinese anchovies on top, I love it with julienned ginger, and fried shallots add a nice touch. It\'s especially good on my period.',
  attribution: 'A Nieves\'s Kitchen staple',

  headnoteIngredients:
    'The base is just rice, water, ginger and salt. Read the garnish list as a menu, and use whatever\'s already in the fridge.',
  headnoteInstructions:
    'Nothing here needs watching closely. Just give it a stir whenever you walk past.',

  equipment: [
    'A heavy pot with a thick base. Congee burns easily in a thin one.',
  ],

  tips: [
    'If the bottom catches, don\'t scrape it. Pour the rest into a clean pot, because you can\'t season your way out of burnt congee.',
    'Keep that last mug of water hot. Cold tap water cools the whole pot down.',
    'Salt the pot as well as the bowl. Soy sauce at the table only seasons the top spoonful.',
    'White pepper, not black. White is warm and a little floral. Black just turns it muddy.',
    'Starting from raw rice? Rinse it, freeze it, then simmer from frozen for 10 to 15 minutes. The ice cracks the grains open.',
  ],

  notes: [
    'Rice: any long-grain white rice works, though jasmine breaks down best. From raw without freezing, simmer 1 part rice to 8 parts liquid, by volume, for 1 to 1½ hours.',
    'Stock: just water, enough salt and plenty of ginger is what most people make at home. It\'s what\'s in the photo too.',
    'Soy sauce: check the label. Tamari makes the bowl gluten-free.',
    'Chili crisp: the plain soybean Lao Gan Ma is the classic. Another in the range has beef in it, so check the jar.',
    'Dried anchovies: I sprinkle them on off the heat, because cooking makes them soft. If the packet says to cook them, crisp them in a dry pan first. They\'re quite salty, so use less soy.',
  ],

  variations: [
    'Leftover meatballs: my favourite of the lot, better than the chicken if I\'m honest. Drop in leftover [Gochujang Beef Meatballs](/recipes/gochujang-beef-meatballs) for the last five minutes, until steaming hot right through.',
    'Minced beef: season it, then crumble it in raw for the last five minutes, breaking it up as it goes, until there\'s no pink left.',
    'Eggs: crack one in for the last four or five minutes and leave it alone, for a runny middle. Or add a quartered century egg, if you already love them.',
    'Sweet potato or pumpkin: stir in leftover roasted chunks near the end. They melt into the rice and make it a little sweet.',
  ],

  storage:
    'Made with leftover rice, this is that rice\'s one reheat, so cook only what you\'ll eat today. Made from raw rice, it keeps for a day: chill it within an hour, then reheat once with a splash of hot water until steaming hot.',

  dropcap: true,

  image: '/recipes/congee-hero.webp',
  imageIsStock: false,

  images: [
    {
      url: '/recipes/congee-chicken.webp',
      caption: 'The chicken version, loose in the grain, with more coriander and spring onion than looks sensible.',
      width: 1200,
      height: 1600,
    },
    {
      url: '/recipes/congee-meatball-egg.webp',
      caption: 'Leftover meatballs, an egg cracked in near the end, and a good spoonful of chili crisp.',
      width: 1200,
      height: 1600,
    },
  ],
};

export default recipe;
