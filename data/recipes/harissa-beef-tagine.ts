// data/recipes/harissa-beef-tagine.ts
import type { RecipeInput } from './_types';

const recipe: RecipeInput = {
  title: 'Harissa Beef Tagine with Green Beans and Green Olives',
  country: 'Morocco',
  category: 'main',
  difficulty: 'Easy',
  servings: 2,
  time: { active: 40, total: 105 }, // Tefal timing; the oven and clay tagine take 2 to 3 hours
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
        { name: 'halal beef stock or water, plus more if needed', amount: 250, unit: 'ml', note: 2 },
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
        'Pat the beef dry. Heat the oil with the Tefal lid open on Brown (see note 3). No Tefal or pressure cooker? Use a wide stainless steel pan over a medium-high heat, or a flameproof casserole with a lid if you are cooking in the oven. Brown the beef in two batches, taking each batch out once it has colour.',
        'Soften the onion in the same pot until lightly golden. Stir in the garlic, ginger, turmeric and the smaller amount of harissa for about 30 seconds.',
        'Pour in the 250ml of stock or water and scrape up the browned bits so nothing is stuck to the bottom. Return the beef, add most of the fresh coriander and season lightly with salt and pepper.',
      ],
    },
    {
      heading: 'Cook the beef',
      items: [
        'Tefal or pressure cooker: close and lock the lid and set the cooker to Stew for 35 minutes. When it finishes, let the pressure release naturally. Open only once the pressure is fully released; never force the lid.',
        'Test the beef with a fork. If it\'s still tough, make sure there\'s at least 200ml of liquid before you reseal the Tefal, adding stock or water if needed. Cook on Stew for another 10 minutes, then release the pressure and check again. For a different cooker, use its own liquid minimum and instructions.',
        'In the oven: heat the oven to 160°C (140°C fan). If you browned in a pan, tip everything into an ovenproof dish. Top up with 150ml more stock or water, so the beef is mostly covered, then put the lid on, or cover tightly with foil. Cook for 2 to 2½ hours, until fork-tender, checking after an hour and adding a splash of hot water if it looks dry (see note 4).',
        'In a clay tagine: brown in the pan, then spoon everything into the tagine with warm (never cold) stock. Set it on a heat diffuser over a low heat, cover and let it come to a gentle simmer slowly. Cook for 2½ to 3 hours, until the beef is fork-tender, lifting the lid only near the end to check the liquid and adding a splash of hot water if needed (see note 5).',
      ],
    },
    {
      heading: 'Beans, olives and serve',
      items: [
        'When the beef is fork-tender, add the green beans. In the Tefal, use Brown with the lid open to simmer for 10 to 15 minutes, stirring occasionally, until the beans are tender. If Brown boils too hard, lower the heat if your model allows it, or finish in a saucepan over a low heat. From the oven, set the casserole on the hob, or tip everything into a pan, and simmer uncovered. In a clay tagine, tuck the beans in, cover and keep cooking on the diffuser for 15 to 20 minutes, until tender.',
        'If the sauce needs thickening, let it bubble uncovered until it lightly coats a spoon. Stir in the olives for the last 2 minutes.',
        'Taste after the olives go in, before adding more salt. Finish with the rest of the coriander and a squeeze of lemon if you like. Serve over jasmine rice or with couscous.',
      ],
    },
  ],

  nutrition: { calories: 740, protein: 60, carbs: 20, fat: 45 },
  flavorProfile: { sweet: 1, salty: 3, sour: 1, bitter: 0, umami: 3, spicy: 2 },

  isVegetarian: false,
  isVegan: false,
  isGlutenFree: true,
  isDairyFree: true,

  quote:
    'Beef braised soft with ginger, turmeric and a little harissa, finished with green beans and a handful of briny green olives.',
  description:
    'A Moroccan-style beef tagine, written for the Tefal Turbo Cuisine, with ways to make it in the oven or in a traditional clay tagine too. The base is the classic pairing of garlic, ground ginger and turmeric, with a little harissa for warmth. The beef cooks until it falls apart under a fork, then the green beans simmer in the sauce, and the green olives go in at the very end so they stay bright and briny. A handful of fresh coriander goes in with the beef and more on top.',
  attribution:
    'Adapted from Nargisse Benkabbou\'s Beef Tagine With Green Beans and Olives (NYT Cooking), with harissa and an optional squeeze of fresh lemon in place of preserved lemon',

  headnoteInstructions:
    'In the Tefal Turbo Cuisine the beef has 35 minutes under pressure, plus the time it takes the cooker to come up to pressure and to release it. The pressure cooker needs at least 200ml of liquid in the bowl, so keep an eye on that if you go back in for more time. No pressure cooker? The oven and clay tagine methods give the same dish slowly, in 2 to 3 hours.',

  equipment: [
    'Something to braise in: the Tefal Turbo Cuisine or another electric pressure cooker (follow its own programmes, liquid minimum and release instructions), a lidded casserole for the oven, or a traditional clay tagine.',
    'A heat diffuser, only if you are cooking in a clay tagine on the hob. It spreads the heat so the clay does not crack.',
  ],

  tips: [
    'Brown the beef in two batches. A crowded pot steams the meat grey instead of browning it, and that colour is a lot of the flavour.',
    'Start with the smaller amount of harissa. Brands vary a great deal in heat, and you can always stir in a little more at the end.',
  ],

  notes: [
    'Harissa: dried harissa and harissa paste differ a lot in strength. Start low and taste.',
    'Stock: check the stock or stock cube is halal, as some beef cubes contain non-halal fat or flavourings. If you are cooking gluten-free, check it is gluten-free too.',
    'Brown: on the Tefal Turbo Cuisine this is the lid-open programme for browning and simmering. The manual tells you to keep the lid open whenever you are cooking this way. Without a Tefal, a stainless steel pan does the same job and leaves good browned bits for the sauce.',
    'Oven: even with a lid, a pot loses more liquid over two hours than a sealed pressure cooker, which is why it gets the extra 150ml. Times here are a guide for 3 to 4cm chunks; go by the fork, not the clock.',
    'Clay tagine: the cone-shaped lid drips the steam back onto the food, so it needs less water than a pot. Clay cracks with sudden temperature changes, so always use a diffuser on the hob, keep the heat low, and never pour cold liquid into a hot tagine. If you would rather use the oven, put the cold tagine into a cold oven, then set it to 160°C.',
  ],

  storage:
    'Keep leftovers covered in the fridge for up to 2 days, and reheat until steaming hot throughout. The beans soften further on reheating.',

  dropcap: true,

  image: '',
  imageIsStock: true,
};

export default recipe;
