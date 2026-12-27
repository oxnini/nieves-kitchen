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
        { name: 'green beans, trimmed if fresh; frozen also works', amount: 200, unit: 'g' },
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
        'Heat the oven to 160°C (140°C fan). Pat the beef dry. Heat the oil in a flameproof casserole (see note 3) over a medium-high heat. Brown the beef in two batches, lifting each one out once it has colour.',
        'Soften the onion in the same pot until lightly golden. Stir in the garlic, ginger, turmeric and the smaller amount of harissa for about 30 seconds.',
        'Pour in the 400ml of stock or water and scrape up every browned bit from the bottom. Return the beef, which should be mostly covered. Add most of the coriander, season lightly with salt and pepper, and bring to a simmer.',
      ],
    },
    {
      heading: 'Cook the beef',
      items: [
        'Cover with the lid, or tightly with foil, and cook in the oven for 2 to 2½ hours, until the beef is fork-tender. Check after an hour and add a splash of hot water if it looks dry (see note 4).',
      ],
    },
    {
      heading: 'Beans, olives and serve',
      items: [
        'Move the casserole to the hob over a medium-low heat and add the green beans. Simmer gently, uncovered, for about 12 minutes, stirring now and then, until tender. Start checking at 10 minutes.',
        'If the sauce is thin, let it bubble uncovered until it lightly coats a spoon. Stir in the olives for the last 2 minutes.',
        'Taste now the olives are in, before adding any more salt. Finish with the rest of the coriander and a squeeze of lemon if you like. Serve with jasmine rice or couscous.',
      ],
    },
  ],

  nutrition: { calories: 725, protein: 59, carbs: 17, fat: 45 },
  flavorProfile: { sweet: 1, salty: 3, sour: 1, bitter: 0, umami: 3, spicy: 2 },

  isVegetarian: false,
  isVegan: false,
  isGlutenFree: false,
  isDairyFree: true,

  quote:
    'Soft braised beef in a ginger and turmeric sauce, with green beans and a handful of briny green olives.',
  description:
    'A Moroccan-style tagine where the beef falls apart under a fork. The harissa is in there because I just really like it, and it gives the sauce a nice spice. Fresh coriander goes in twice: some cooks with the meat, the rest goes on top. The olives wait until the very end, so they stay bright and salty. You don\'t need a tagine. An ordinary lidded casserole is plenty.',
  attribution:
    'Adapted from Nargisse Benkabbou\'s Beef Tagine With Green Beans and Olives (NYT Cooking), with harissa and an optional squeeze of fresh lemon in place of preserved lemon',

  headnoteInstructions:
    'About 40 minutes of this is hands-on. The other 2 to 2½ hours belong to the oven. Got an electric pressure cooker or a clay tagine? Both ways are under variations.',

  equipment: [
    'A heavy lidded casserole for both hob and oven. Or use a frying pan, then a deep oven dish covered tightly with foil.',
  ],

  tips: [
    'Don\'t crowd the pot when you brown the beef. Packed in, it steams grey, and that colour is a lot of the flavour.',
    'Times are a guide for 3 to 4cm chunks. Go by the fork, not the clock.',
  ],

  notes: [
    'Harissa: brands vary a lot in heat, and so do dried and paste. Start with the smaller amount, taste, and stir in a little more at the end.',
    'Stock: check the stock or stock cube is halal, as some beef cubes contain non-halal fat or flavourings.',
    'No flameproof casserole? Do the first three steps in a wide stainless steel pan, which browns well. Cook in an oven dish, then return to the pan for the beans.',
    'Oven: even with a lid, a pot loses liquid over two hours, so keep an eye on the level.',
  ],

  variations: [
    'Electric pressure cooker: use 250ml of stock, not 400ml, because very little escapes. Brown the beef and make the sauce with the lid open, and scrape the bottom clean. Lock the lid and cook on Stew or manual high pressure for 35 minutes, then let the pressure release naturally. Open only once it\'s fully released, and never force the lid. Still tough? Make sure there\'s at least 200ml of liquid, cook for another 10 minutes, release the pressure and check again. Simmer the beans with the lid open for about 12 minutes, until tender, with the olives in for the last 2. Always follow your own cooker\'s liquid minimum and release instructions.',
    'Clay tagine on the hob: use 250ml of stock, since the lid drips steam back onto the food. Brown the beef and make the sauce in a pan, let it cool until just warm, then spoon it all into the tagine with warm, never cold, stock. Set it over a low heat on a heat diffuser, so the clay doesn\'t crack. Cover, bring slowly to a gentle simmer and cook for 2½ to 3 hours, until fork-tender. Lift the lid only near the end to check the liquid, and add a splash of hot water if needed. Tuck in the beans and cover for 15 to 20 minutes more, until tender. Stir in the olives for the last 2 minutes.',
    'Clay tagine in the oven: sudden heat changes crack clay, so put the cold tagine in a cold oven, then set to 160°C. Never pour cold liquid into a hot tagine, or hot liquid into a cold one.',
  ],

  storage:
    'The tagine keeps 2 days, covered in the fridge. Chill any rice within an hour and eat it within a day. Reheat either once, until steaming hot throughout.',

  dropcap: true,

  image: '/recipes/harissa-beef-tagine-hero-2.webp',
  imageIsStock: false,
};

export default recipe;
