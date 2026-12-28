// data/recipes/beef-udon-noodles.ts
import type { RecipeInput } from './_types';

const recipe: RecipeInput = {
  title: 'Beef Udon Noodles with Broccoli',
  country: 'Japan',
  featuredIngredients: ['beef'],
  category: 'main',
  difficulty: 'Easy',
  servings: 2,
  time: { active: 25, total: 30 },
  yield: 'Serves 2, two bowls',
  tags: ['quick', 'high-protein', 'comfort food', 'spicy'],

  // Kokura, Kitakyushu, where yaki udon is said to have started.
  region: 'East Asia',
  coordinates: { lat: 33.88, lng: 130.88 },

  ingredients: [
    {
      heading: 'The beef',
      items: [
        { name: 'beef steak, such as sirloin, rump or bavette', amount: 200, unit: 'g', note: 1 },
        { name: 'light soy sauce', amount: 1, unit: 'tsp', note: 2 },
        { name: 'cornflour', amount: 1, unit: 'tsp' },
        { name: 'water', amount: 1, unit: 'tbsp' },
      ],
    },
    {
      heading: 'The sauce',
      items: [
        { name: 'light soy sauce', amount: 1.5, unit: 'tbsp', note: 2 },
        { name: 'oyster sauce', amount: 1.5, unit: 'tbsp', note: 2 },
        { name: 'dark soy sauce', amount: 1, unit: 'tsp', note: 3 },
        { name: 'sugar', amount: 2, unit: 'tsp' },
        { name: 'rice vinegar', amount: 1, unit: 'tsp' },
        { name: 'garlic clove, finely grated or minced', amount: 1, unit: '' },
        { name: 'water', amount: 2, unit: 'tbsp' },
      ],
    },
    {
      heading: 'Noodles and vegetables',
      items: [
        { name: 'frozen udon noodles (about 1½ blocks)', amount: 300, unit: 'g', note: 4 },
        { name: 'neutral oil', amount: 1.5, unit: 'tbsp' },
        { name: 'garlic cloves, thickly sliced', amount: 4, unit: '' },
        { name: 'broccoli, in small florets, stalk peeled and sliced', amount: 200, unit: 'g', note: 6 },
        { name: 'red onion, cut into thick slices', amount: 1, unit: '' },
        { name: 'red chili, sliced', amount: 1, unit: '' },
        { name: 'water, to steam the broccoli', amount: 2, unit: 'tbsp' },
        { name: 'spring onions, cut into 3cm lengths', amount: 3, unit: '' },
      ],
    },
    {
      heading: 'To finish',
      items: [
        { name: 'chili oil, with its crisp bits', amount: 2, unit: 'tsp', note: 5 },
        { name: 'toasted sesame oil', amount: 1, unit: 'tsp' },
      ],
    },
  ],

  steps: [
    {
      heading: 'Get everything ready',
      items: [
        'Slice the steak about 3mm thick, across the lines you can see running through it, so it stays tender. Toss with its light soy, cornflour and water, and leave it while you do the rest.',
        'Stir the sauce ingredients together until the sugar dissolves. Cut the vegetables.',
        'Boil the frozen udon for about 1 minute, just until the strands come loose. Drain really well, because wet noodles water down the sauce.',
      ],
    },
    {
      heading: 'All in one pan',
      items: [
        'Get 1 tablespoon of the oil very hot in a wok or your widest frying pan. Add the broccoli and onion, leave them for 1 minute to char, then toss for 1 minute more.',
        'Add the 2 tablespoons of water, cover and steam for 1 minute, until the broccoli is bright green with a little bite. Uncover and let the water boil away.',
        'Push the vegetables aside and add the rest of the oil. Lay the beef in one layer and leave it alone for 1 minute, until browned underneath. Move it early and it steams.',
        'Turn the heat down to medium, because garlic burns fast and turns bitter. Flip the beef, add the sliced garlic and chili beside it, and stir those for 30 seconds to 1 minute, until pale gold.',
        'Turn the heat back up to high. Add the udon and sauce and toss for about 2 minutes, lifting from underneath with tongs so the noodles don\'t break, until glossy and the beef has lost its pink.',
        'Off the heat, toss through the spring onions, chili oil and sesame oil. Eat it straight away.',
      ],
    },
  ],

  nutrition: { calories: 600, protein: 32, carbs: 58, fat: 26 },
  flavorProfile: { sweet: 2, salty: 4, sour: 1, bitter: 1, umami: 5, spicy: 2 },

  isVegetarian: false,
  isVegan: false,
  isGlutenFree: false,
  isDairyFree: true,

  quote:
    'Fat, bouncy udon with seared beef, charred broccoli, golden garlic and as much chili oil as you like.',
  description:
    'This is my version of yaki udon, the Japanese dish of chewy noodles fried hard with meat and vegetables. It all ends up in one pan, and nothing gets lifted out halfway. There\'s a little dark soy in the sauce because I like the colour it gives the noodles. The broccoli and red onion are just what I had that day, so use whatever you\'ve got.',
  attribution: 'A Nieves\'s Kitchen take on Japanese yaki udon',

  headnoteIngredients:
    'Buy frozen udon if you can, because it stays thick and bouncy. The cheaper the steak, the thinner you should slice it.',
  headnoteInstructions:
    'Do all the cutting and mixing first. The cooking takes about 8 minutes and doesn\'t stop for anyone.',

  equipment: [
    'A wok or a frying pan 28cm or wider. If yours is smaller, take the vegetables out while the beef browns.',
  ],

  tips: [
    'Put the steak in the freezer for 20 minutes first. Firm beef is much easier to cut thinly.',
    'Go easy on the dark soy. A teaspoon colours two bowls, and much more takes over.',
  ],

  notes: [
    'Steak: for a cheaper, tougher cut, add a quarter teaspoon of bicarbonate of soda with the cornflour. Any more and it tastes soapy.',
    'Soy and oyster sauces: check the labels, since some contain alcohol. For gluten-free, use tamari, a gluten-free oyster sauce and thick rice noodles.',
    'Dark soy: if you have none, use an extra teaspoon of light soy. The noodles will be paler but still good.',
    'Udon: vacuum-packed is fine too. Skip the boiling, pour boiling water over, loosen for 30 seconds and drain.',
    'Chili oil: a crisp one such as Lao Gan Ma is good here. Some contain meat, so check the label.',
    'Vegetables: any kind works, about 300g in all. Thinly sliced carrot and red pepper are very good, and so are cabbage and mushrooms. Harder ones go in with the broccoli, and soft ones such as beansprouts go in with the noodles.',
  ],

  variations: [
    'With ginger: grate a teaspoon into the sauce.',
    'With chicken: slice boneless thighs thinly, marinate the same way and fry for 3 to 4 minutes, until cooked through with no pink, before adding the garlic.',
    'With a fried egg on top, so the runny yolk becomes a second sauce.',
  ],

  storage:
    'Keeps in the fridge for up to 2 days and makes a very good lunch. Reheat with a splash of water until steaming hot all the way through.',

  dropcap: true,

  image: '/recipes/beef-udon-noodles-hero.webp',
  imageIsStock: false,
};

export default recipe;
