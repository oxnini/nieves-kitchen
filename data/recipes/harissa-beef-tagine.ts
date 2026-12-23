// data/recipes/harissa-beef-tagine.ts
import type { RecipeInput } from './_types';

const recipe: RecipeInput = {
  title: 'Harissa Beef Tagine with Green Beans and Green Olives',
  country: 'Morocco',
  category: 'main',
  difficulty: 'Easy',
  servings: 2,
  time: { active: 40, total: 190 }, // 40 min browning, building and finishing + up to 2½ hours in the oven
  yield: 'Serves 2 generously',
  tags: ['high-protein', 'one-pot', 'comfort food'],

  region: 'North Africa',
  coordinates: { lat: 31.6295, lng: -7.9811 },
  featuredIngredients: ['beef'],

  ingredients: [
    {
      heading: 'The tagine',
      items: [
        { name: 'halal stewing beef, cut into 3 to 4cm chunks', amount: 600, unit: 'g' },
        { name: 'olive oil', amount: 1.5, unit: 'tbsp' },
        { name: 'large onion, chopped', amount: 1, unit: '' },
        { name: 'garlic cloves, minced', amount: 2, unit: '' },
        { name: 'ground ginger', amount: 0.5, unit: 'tsp' },
        { name: 'ground turmeric', amount: 0.5, unit: 'tsp' },
        { name: 'dried harissa, up to 1 tsp (or 1 to 2 tsp harissa paste), depending on heat', amount: 0.5, unit: 'tsp', note: 1 },
        { name: 'salt and black pepper', amount: 0, unit: '' },
        { name: 'halal beef stock or water, plus more if needed', amount: 400, unit: 'ml', note: 2 },
      ],
    },
    {
      heading: 'To finish',
      items: [
        { name: 'green beans (up to 350g), trimmed if fresh; frozen also works', amount: 300, unit: 'g' },
        { name: 'plain pitted green olives in brine, drained and halved if large', amount: 40, unit: 'g' },
        { name: 'fresh coriander leaves and tender stems, a small handful, chopped', amount: 0, unit: '' },
        { name: 'squeeze of fresh lemon juice (optional)', amount: 0, unit: '' },
        { name: 'cooked jasmine rice or couscous, to serve', amount: 0, unit: '' },
      ],
    },
  ],

  steps: [
    {
      heading: 'Brown and build',
      items: [
        'Heat the oven to 160°C (140°C fan). Pat the beef dry. Heat the oil in a flameproof casserole over a medium-high heat (see note 3) and brown the beef in two batches, taking each batch out once it has colour.',
        'Soften the onion in the same pot until lightly golden. Stir in the garlic, ginger, turmeric and the smaller amount of harissa for about 30 seconds.',
        'Pour in the 400ml of stock or water and scrape up the browned bits so nothing is stuck to the bottom. Return the beef, add most of the fresh coriander and season lightly with salt and pepper. The beef should be mostly covered. Bring it to a simmer.',
      ],
    },
    {
      heading: 'Cook the beef',
      items: [
        'Put the lid on, or cover tightly with foil, and cook in the oven for 2 to 2½ hours, until the beef is fork-tender. Check after an hour and add a splash of hot water if it looks dry (see note 4).',
      ],
    },
    {
      heading: 'Beans, olives and serve',
      items: [
        'Set the casserole on the hob over a medium-low heat and add the green beans. Simmer gently, uncovered, for about 12 minutes, stirring occasionally, until the beans are tender. Start checking at 10 minutes.',
        'If the sauce needs thickening, let it bubble uncovered until it lightly coats a spoon. Stir in the olives for the last 2 minutes.',
        'Taste after the olives go in, before adding more salt. Finish with the rest of the coriander and a squeeze of lemon if you like. Serve over jasmine rice or with couscous.',
      ],
    },
  ],

  nutrition: { calories: 740, protein: 60, carbs: 20, fat: 45 },
  flavorProfile: { sweet: 1, salty: 3, sour: 1, bitter: 0, umami: 3, spicy: 2 },

  isVegetarian: false,
  isVegan: false,
  isGlutenFree: false,
  isDairyFree: true,

  quote:
    'Beef braised soft with ginger, turmeric and a little harissa, finished with green beans and a handful of briny green olives.',
  description:
    'A Moroccan-style tagine where the beef falls apart under a fork, the green beans simmer in a warm ginger and turmeric sauce, and the green olives go in at the very end so they stay bright and briny. A little harissa brings gentle heat, and fresh coriander goes in with the beef and again on top. An ordinary lidded casserole is all you need, and the oven does most of the work.',
  attribution:
    'Adapted from Nargisse Benkabbou\'s Beef Tagine With Green Beans and Olives (NYT Cooking), with harissa and an optional squeeze of fresh lemon in place of preserved lemon',

  headnoteInstructions:
    'About 40 minutes of this is yours: browning the beef, building the sauce and finishing the beans. The rest is 2 to 2½ hours in the oven, where it only needs one look after an hour. If you have an electric pressure cooker or a clay tagine, both ways are under variations.',

  equipment: [
    'A heavy casserole with a lid that can go on the hob and in the oven. A frying pan for the browning and a deep oven dish covered tightly with foil work too.',
  ],

  tips: [
    'Brown the beef in two batches. A crowded pot steams the meat grey instead of browning it, and that colour is a lot of the flavour.',
    'Start with the smaller amount of harissa. Brands vary a great deal in heat, and you can always stir in a little more at the end.',
  ],

  notes: [
    'Harissa: dried harissa and harissa paste differ a lot in strength. Start low and taste.',
    'Stock: check the stock or stock cube is halal, as some beef cubes contain non-halal fat or flavourings.',
    'No flameproof casserole? Brown the beef and build the sauce in a wide stainless steel pan, which leaves good browned bits, then tip everything into an ovenproof dish. When the beef is done, tip it back into the pan to simmer the beans.',
    'Oven: even with a lid, a pot loses liquid over two hours, so keep an eye on the level. Times here are a guide for 3 to 4cm chunks; go by the fork, not the clock.',
  ],

  variations: [
    'Electric pressure cooker, if you have one: use 250ml of stock instead of 400ml, because a sealed cooker loses very little. Brown and build the sauce with the lid open, and scrape the bottom well so nothing is stuck. Lock the lid and set to Stew or its manual high-pressure programme for 35 minutes, then let the pressure release naturally. Open only once the pressure is fully released, and never force the lid. If the beef is still tough, make sure there is at least 200ml of liquid, cook for another 10 minutes, release the pressure and check again. Always follow your own cooker\'s liquid minimum and release instructions. Then simmer the beans with the lid open for about 12 minutes, until tender.',
    'Clay tagine: use 250ml of stock, since the cone-shaped lid drips the steam back onto the food. Brown the beef and build the sauce in a pan, then spoon everything into the tagine with warm, never cold, stock. Set it on a heat diffuser over a low heat, which spreads the heat so the clay does not crack, cover and let it come slowly to a gentle simmer. Cook for 2½ to 3 hours, until fork-tender, lifting the lid only near the end to check the liquid and adding a splash of hot water if needed. Tuck in the beans, cover and cook for 15 to 20 minutes more, until tender, then stir in the olives for the last 2 minutes.',
    'Clay tagine in the oven: clay cracks with sudden changes of temperature, so put the cold tagine into a cold oven, then set it to 160°C. Never pour cold liquid into a hot tagine.',
  ],

  storage:
    'Keep leftovers covered in the fridge for up to 2 days, and reheat until steaming hot throughout. The beans soften further on reheating.',

  dropcap: true,

  image: '/recipes/harissa-beef-tagine-hero-2.webp',
  imageIsStock: false,
};

export default recipe;
