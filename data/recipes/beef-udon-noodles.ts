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
        'Slice the steak across the grain, about 3mm thick, into bite-sized pieces. The grain is the lines of muscle running along the steak, and cutting across them is most of what makes the beef tender. Toss it with the teaspoon of light soy, the cornflour and the tablespoon of water, and leave it while you do the rest.',
        'Stir all the sauce ingredients together in a small bowl until the sugar dissolves, and cut the vegetables.',
        'Drop the frozen udon into a pan of boiling water for about 1 minute, just until it loosens into strands. Drain it and shake off as much water as you can, because wet noodles water down the sauce.',
      ],
    },
    {
      heading: 'All in one pan',
      items: [
        'Heat 1 tablespoon of the oil in a wok or your widest frying pan over high heat. Add the broccoli and red onion and leave them alone for 1 minute so they char in places, then toss for 1 minute more. Add the 2 tablespoons of water, cover with a lid or a baking tray, and steam for 1 minute, until the broccoli is bright green with a little bite. Uncover and let the water boil away.',
        'Push the vegetables to one side and add the last half tablespoon of oil to the empty space. Spread the beef out in it in one layer and leave it for 1 minute, until browned underneath.',
        'Turn the heat down to medium before the garlic goes in. Garlic burns fast and turns bitter, so the oil should be gently sizzling, never smoking. Turn the beef over, add the sliced garlic and chili beside it, and stir them for 30 seconds to 1 minute, until the garlic is pale gold.',
        'Turn the heat back up to high, add the udon straight away and pour over the sauce. Toss everything together for about 2 minutes, lifting the noodles from underneath with tongs so they do not break, until they are glossy and the beef has lost its pink.',
        'Take the pan off the heat and toss through the spring onions, chili oil and sesame oil. Pile into two bowls and eat straight away, with more chili oil on the side if you like.',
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
    'Fat, bouncy udon stained with soy and chili oil, tangled up with seared beef, charred broccoli and slices of golden garlic.',
  description:
    'This is my version of yaki udon, the Japanese dish of chewy noodles fried hard with meat and vegetables, said to have started in Kitakyushu. It is an easy one: everything ends up in one pan, and nothing has to be lifted out along the way. The broccoli and onion go in first and char at the edges, the beef browns beside them, then the noodles and sauce go in and it all gets tossed together. The garlic goes in twice, sliced into the pan and grated or minced into the sauce. The sauce is mostly light soy and oyster sauce, with a tiny bit of dark soy because I like the deeper colour it gives the noodles. Any vegetables work here. Broccoli and red onion are just what I happened to have that time, and carrot and red pepper are very good too.',
  attribution: 'A Nieves\'s Kitchen take on Japanese yaki udon',

  headnoteIngredients:
    'Buy frozen udon if you can. It is cooked and then frozen fast, so it stays thick and bouncy, and it beats the vacuum-packed kind, though either works. The cheaper the steak, the thinner you should slice it. Use whatever vegetables you have, about 300g in all, and cut them small so they cook quickly.',
  headnoteInstructions:
    'Do all the cutting and mixing first, because the cooking takes about 8 minutes and does not stop. It goes in this order: vegetables, beef, garlic, noodles, sauce.',

  equipment: [
    'A wok, or your widest frying pan (28cm or more), so the noodles fry rather than steam. If yours is smaller, tip the vegetables onto a plate while the beef browns, then put them back with the noodles.',
  ],

  tips: [
    'Watch the garlic. It goes from golden to burnt in seconds, so turn the heat down first and have the noodles ready to go in as soon as it turns pale gold.',
    'Leave the beef alone for its first minute. That is when it browns, and moving it about only makes it steam.',
    'For easier slicing, put the steak in the freezer for 20 minutes first. Firm, half-frozen beef is much simpler to cut thinly.',
    'Go easy on the dark soy. A teaspoon is enough to colour two bowls, and much more can take over the sauce.',
  ],

  notes: [
    'Steak: for a cheaper, tougher cut, add a quarter teaspoon of bicarbonate of soda to the marinade. Use no more than that, or the beef tastes soapy.',
    'Soy and oyster sauces: check the labels, since some contain alcohol. For gluten-free, use tamari, a gluten-free oyster sauce and thick rice noodles.',
    'Dark soy: no bottle in the cupboard? Use an extra teaspoon of light soy. The noodles will be paler but still good.',
    'Udon: vacuum-packed noodles need no boiling. Pour boiling water over them, loosen the strands with chopsticks for 30 seconds, then drain well.',
    'Chili oil: a crisp one such as Lao Gan Ma is good here. Some chili oils contain meat, so check the label.',
    'Vegetables: any kind works. Thinly sliced carrot and red pepper are very good, and so are cabbage and mushrooms. Harder ones go in with the broccoli, and soft ones such as beansprouts go in with the noodles.',
  ],

  variations: [
    'With ginger: grate a teaspoon of fresh ginger into the sauce.',
    'Chicken in place of beef: slice boneless thighs thinly, marinate them the same way, and give them 3 to 4 minutes in the pan, until cooked right through with no pink, before the garlic goes in.',
    'Top each bowl with a fried egg, so the runny yolk becomes a second sauce.',
  ],

  storage:
    'Best eaten straight away. Leftovers keep in a sealed container in the fridge for up to 2 days, and make a very good lunch. Reheat in a hot pan or the microwave with a splash of water, until steaming hot all the way through.',

  dropcap: true,

  image: '/recipes/beef-udon-noodles-hero.webp',
  imageIsStock: false,
};

export default recipe;
