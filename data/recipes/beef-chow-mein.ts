// data/recipes/beef-chow-mein.ts
import type { RecipeInput } from './_types';

const recipe: RecipeInput = {
  title: 'Beef Chow Mein',
  country: 'China',
  featuredIngredients: ['beef'],
  category: 'main',
  difficulty: 'Medium',
  servings: 3,
  time: { active: 25, total: 40 },
  yield: 'Serves 3, or 2 very hungry people',
  tags: ['high-protein', 'comfort food'],

  region: 'East Asia',
  coordinates: { lat: 23.1291, lng: 113.2644 },

  ingredients: [
    {
      heading: 'The beef',
      items: [
        { name: 'flank or rump steak, thinly sliced across the grain', amount: 250, unit: 'g', note: 1 },
        { name: 'bicarbonate of soda', amount: 0.25, unit: 'tsp' },
        { name: 'water', amount: 1, unit: 'tbsp' },
        { name: 'light soy sauce', amount: 1, unit: 'tsp', note: 2 },
        { name: 'cornflour', amount: 2, unit: 'tsp' },
        { name: 'neutral oil', amount: 1, unit: 'tsp' },
      ],
    },
    {
      heading: 'The noodles',
      items: [
        { name: 'fresh thin egg noodles', amount: 250, unit: 'g', note: 3 },
        { name: 'neutral oil', amount: 1, unit: 'tsp' },
      ],
    },
    {
      heading: 'The sauce',
      items: [
        { name: 'oyster sauce', amount: 1.5, unit: 'tbsp', note: 2 },
        { name: 'dark soy sauce', amount: 2, unit: 'tsp', note: 2 },
        { name: 'sugar', amount: 1, unit: 'tsp' },
        { name: 'white pepper', amount: 0.25, unit: 'tsp' },
        { name: 'water', amount: 2, unit: 'tbsp' },
        { name: 'light soy sauce, kept separate for the rim of the wok', amount: 1, unit: 'tbsp', note: 2 },
      ],
    },
    {
      heading: 'The stir-fry',
      items: [
        { name: 'neutral oil', amount: 3, unit: 'tbsp' },
        { name: 'onion, sliced', amount: 1, unit: '' },
        { name: 'red pepper, cut into strips', amount: 0.5, unit: '', note: 4 },
        { name: 'garlic cloves, minced', amount: 2, unit: '' },
        { name: 'fresh ginger, grated', amount: 1, unit: 'tsp' },
        { name: 'beansprouts, rinsed and drained well', amount: 150, unit: 'g' },
        { name: 'spring onions, cut into 5cm lengths', amount: 3, unit: '' },
      ],
    },
    {
      heading: 'To finish',
      items: [
        { name: 'toasted sesame oil', amount: 1, unit: 'tsp' },
        { name: 'chili crisp, about 2 tsp per plate', amount: 2, unit: 'tbsp', note: 5 },
      ],
    },
  ],

  steps: [
    {
      heading: 'Before you start',
      items: [
        'Massage the bicarbonate of soda and the tablespoon of water into the beef until the water is absorbed. Mix in its light soy, cornflour and oil, and leave for 20 minutes. This is what keeps it silky.',
        'Boil fresh noodles for 1 minute, stirring to loosen them. If the packet says steamed, check at 30 seconds. Dried ones need 1 minute less than their packet says. Rinse under cold water and drain hard.',
        'Spread the noodles on a tray or clean tea towel for a few minutes so the water steams off, then toss with their teaspoon of oil. Wet noodles won\'t crisp.',
        'Stir the oyster sauce, dark soy, sugar, white pepper and water together. Keep the tablespoon of light soy separate, in a little cup by the hob. Cut the vegetables and get the garlic and ginger ready.',
      ],
    },
    {
      heading: 'Crisp the noodles',
      items: [
        'Heat a wok or your largest frying pan over high heat until it just starts to smoke. Swirl in 1 tablespoon of the oil and turn down to medium-high. Non-stick? Never heat it empty: put the oil in first and wait until it shimmers.',
        'Spread the noodles out in a thin, even layer. If your pan is smaller than 30cm, do this in two batches and split the oil between them, because a heap of noodles steams.',
        'Leave them completely alone for 2 to 3 minutes, until golden and crisp underneath when you lift an edge.',
        'Flip them in sections, drizzle another half tablespoon of oil round the edge of the pan and give them 2 minutes more. Patchy is right: some strands crisp, some still soft. Tip onto a plate.',
      ],
    },
    {
      heading: 'Sear the beef',
      items: [
        'Get the pan smoking again over high heat, then add 1 tablespoon of the oil (non-stick: oil first, until it shimmers). Lay the beef in a single layer, in two batches if it overlaps, and leave it for 30 to 45 seconds, until browned underneath.',
        'Turn it and give it 30 seconds more. It should still be pink in places, because it\'s going back in later. Lift it into a bowl, not onto the noodles, or its juices will soften them.',
      ],
    },
    {
      heading: 'Bring it together',
      items: [
        'Add the last half tablespoon of oil to the pan over high heat. Stir-fry the onion and pepper for 1 minute, until just softening at the edges, then add the garlic and ginger for 30 seconds, until fragrant.',
        'Tip in the noodles and the beef with any juices. Toss for 30 seconds, breaking up the noodles, until everything is hot.',
        'Push everything into the middle to bare the pan\'s hot edge. Drizzle the tablespoon of light soy round it. It should hiss and bubble as it lands. If the first drops don\'t, give it 30 seconds on high before the rest. Toss straight away.',
        'Pour the sauce over and keep lifting and folding for 30 to 45 seconds, until every strand is evenly brown and nothing pools in the bottom of the pan.',
        'Add the beansprouts and spring onions and toss for 30 to 60 seconds, just until the sprouts are hot but still crunchy. Take the pan off the heat and toss through the sesame oil.',
        'Pile onto plates and spoon about 2 teaspoons of chili crisp over each one, crunchy bits and oil together, to stir in at the table.',
      ],
    },
  ],

  nutrition: { calories: 660, protein: 30, carbs: 64, fat: 31 },
  flavorProfile: { sweet: 2, salty: 4, sour: 0, bitter: 0, umami: 4, spicy: 2 },

  isVegetarian: false,
  isVegan: false,
  isGlutenFree: false,
  isDairyFree: true,

  quote:
    'Crisp-edged noodles, silky beef and crunchy beansprouts, with a spoon of chili crisp on top.',
  description:
    'I was never the biggest noodle fan, but my sister loves chow mein, so I really like making it for her. It\'s an easy, quick dish: a very hot wok, not much sauce, and noodles that go crisp in places instead of soft and slippery. Chow mein simply means fried noodles, and this is the Cantonese way with them.',
  attribution: 'A Nieves\'s Kitchen take on a Cantonese classic',

  headnoteIngredients:
    'Thin fresh egg noodles labelled Hong Kong style or chow mein, from a Chinese supermarket, are worth looking for. I\'ve also used packaged ones from a normal UK supermarket, and it still tasted good.',
  headnoteInstructions:
    'Sort the noodles while the beef sits, and line up every bowl by the hob. Once the wok is hot, it\'s all over in about 10 minutes.',

  equipment: [
    'A wok or a very wide frying pan, ideally 30cm or more, so the noodles have room to crisp.',
  ],

  tips: [
    'Pour the last soy onto bare metal, not the noodles. It sizzles and tastes smoky. Straight on, it only makes them wet.',
    'Stick to a quarter teaspoon of bicarb. Any more and the beef can taste faintly soapy.',
    'Cooking for two? This makes two very generous plates, at about 990 kcal each instead of 660 for three.',
    'Sliced fresh green chili and a handful of coriander are both good on top.',
  ],

  notes: [
    'Beef: sirloin works too. So does boneless chicken thigh, marinated the same way, as long as you cook it until it reaches 74°C inside.',
    'Soy and oyster sauces: check the labels, since some contain alcohol. A mushroom-based vegetarian stir-fry sauce can replace the oyster sauce, with the same body and gloss.',
    'Noodles: I haven\'t tried dried ones, but 150g should be about right. With three 150g ready-to-wok pouches, skip the boiling, loosen under the hot tap, then drain and dry.',
    'Red pepper: carrot matchsticks or any crunchy vegetable, sliced thin. More greens? Add 2 halved heads of pak choi, or a cut-up bunch of choy sum, with the onion.',
    'Chili crisp: the classic Lao Gan Ma Spicy Chili Crisp is meat-free, but some jars in the range contain beef or chicken, so check the label.',
  ],

  variations: [
    'Noodle cake: crisp the noodles as one round, 3 minutes a side. Stir-fry everything else, adding 3 tablespoons water and ½ teaspoon cornflour to the sauce, and pour over.',
    'Soft, lo mein style: skip the crisping and toss the boiled noodles straight in with the beef and vegetables.',
    'Black pepper beef: add a teaspoon of coarse black pepper to the beef as it marinates and another to the sauce.',
  ],

  storage:
    'Best straight away. Leftovers keep in the fridge for up to 2 days. Toss in a hot pan with a splash of water until hot all the way through, and add fresh chili crisp.',

  dropcap: true,

  image: '/recipes/beef-chow-mein-hero-2.webp',
  imageIsStock: false,
};

export default recipe;
