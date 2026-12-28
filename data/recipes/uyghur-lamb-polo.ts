// data/recipes/uyghur-lamb-polo.ts
import type { RecipeInput } from './_types';

const recipe: RecipeInput = {
  title: 'Uyghur Lamb Polo',
  country: 'China',
  featuredIngredients: ['lamb'],
  category: 'main',
  difficulty: 'Medium',
  servings: 4,
  time: { active: 45, total: 180, resting: 10 },
  yield: 'One large platter, generous for 4',
  tags: ['high-protein', 'one-pot', 'comfort food', 'weekend feast'],

  region: 'East Asia',
  coordinates: { lat: 39.47, lng: 75.99 },

  ingredients: [
    {
      heading: 'The lamb',
      items: [
        { name: 'bone-in lamb shoulder, cut into 4 to 5cm chunks', amount: 1, unit: 'kg', note: 1 },
        { name: 'onions, sliced into half moons (one of them red, if you have it)', amount: 4, unit: '' },
        { name: 'whole cumin seeds', amount: 2, unit: 'tsp' },
        { name: 'white pepper', amount: 1, unit: 'tsp' },
        { name: 'black pepper', amount: 0.5, unit: 'tsp' },
        { name: 'salt', amount: 1.5, unit: 'tsp' },
        { name: 'vegetable stock cube', amount: 0.5, unit: '', note: 2 },
        { name: 'water', amount: 700, unit: 'ml' },
      ],
    },
    {
      heading: 'The rice',
      items: [
        { name: 'jasmine rice', amount: 350, unit: 'g', note: 3 },
        { name: 'large carrots, cut into thick 1cm matchsticks (half go in with the lamb, half with the rice)', amount: 3, unit: '' },
        { name: 'whole garlic bulb, loose skin removed, top trimmed', amount: 1, unit: '' },
        { name: 'strained, skimmed broth, from the lamb', amount: 400, unit: 'ml' },
      ],
    },
    {
      heading: 'To finish',
      items: [
        { name: 'whole cumin seeds, for toasting over the top', amount: 0.5, unit: 'tsp' },
      ],
    },
  ],

  steps: [
    {
      heading: 'Before anything else',
      items: [
        'Rinse the jasmine rice in a sieve until the water runs clear, then leave it to drain while you do everything else. Don\'t soak it.',
      ],
    },
    {
      heading: 'Build the broth',
      items: [
        'Set a wide frying pan over medium-high heat with no oil at all. Lay the lamb in fat side down and let the fat melt for a minute or two.',
        'Sear the lamb in batches until deeply browned, moving each one into your heavy pot. Give the pieces room, because a crowded pan steams them.',
        'Cook the onions in the lamb fat left in the pan until soft and properly golden. Four onions take a while, and they\'re worth every minute: most of the sweetness comes from here.',
        'Add the 2 tsp of cumin seeds and stir for 30 seconds, until fragrant. Tip it all into the pot. Splash a little of the water into the hot pan, scrape up every brown bit and pour that in too.',
        'Add the rest of the water, half the white pepper, all the black pepper, the salt and the half stock cube. Bring to a boil, then turn down until the surface barely moves. Put the lid on.',
        'Braise for about 1 hour 45 minutes (see note 4), checking once or twice that it\'s still barely simmering and hasn\'t gone dry. Stir in half the carrots when there are about 30 minutes left.',
        'Test a piece of lamb from the middle. It should give with almost no resistance. If it doesn\'t, give it another 20 minutes.',
      ],
    },
    {
      heading: 'Skim, then measure',
      items: [
        'Lift the lamb out and set it aside. Skim the fat off the broth first, then ladle the broth into a jug.',
        'Keep 400ml. If you have more, boil it down. If you have less, top it up with water.',
        'Now taste it. It should be noticeably saltier than you\'d want to drink, because the rice will dilute it. This is your only chance to season the whole dish, so take it seriously.',
        'Stir in the rest of the white pepper. The long braise dulls the first half, so this is the pepper you\'ll actually taste.',
      ],
    },
    {
      heading: 'Layer and steam',
      items: [
        'Pour the broth back into the pot and bring it back to a bubble. Return the lamb, scatter over the remaining raw carrots and push the garlic bulb into the middle.',
        'Spread the drained rice evenly on top and press it level. Don\'t stir. The layers are the point.',
        'Put the lid on and cook for 12 minutes on the lowest heat your hob will hold. For a pressure cooker (see note 4) or a rice cooker (see note 5), the timing changes.',
        'Take the pot off the heat and leave it for 10 minutes with the lid on, so the rice finishes in its own steam. Peek early and you lose the fluffiness you just spent three hours earning.',
      ],
    },
    {
      heading: 'Serve',
      items: [
        'While the rice rests, toast the remaining ½ tsp of cumin seeds in a dry frying pan for under a minute, until they smell nutty. Crush them roughly.',
        'Lift out the garlic bulb. Fold the rice gently up through the carrots with a fork and pile it onto a platter, with the lamb on top.',
        'Put the garlic in the middle for people to squeeze over their own plates, and scatter the toasted cumin across the lot.',
      ],
    },
  ],

  nutrition: { calories: 720, protein: 39, carbs: 81, fat: 25 },
  flavorProfile: { sweet: 2, salty: 3, sour: 1, bitter: 1, umami: 4, spicy: 2 },

  isVegetarian: false,
  isVegan: false,
  isGlutenFree: false,
  isDairyFree: true,

  quote:
    'Slow-braised lamb shoulder over cumin-scented rice and sweet carrots. Measure the broth properly and the rice stays fluffy, not wet.',
  description:
    'Xinjiang style polo is the one-pot cousin of Uzbek plov, and the dish I reach for when I want the house to smell like cumin for the rest of the day. Bone-in lamb gives everything it has to the broth, and the broth cooks the rice. The cumin is whole, never ground, and there\'s a heavy hand of white pepper. The rice comes out fragrant and separate, not sticky.',
  attribution: 'A Nieves\'s Kitchen original',
  headnoteIngredients:
    'There\'s no oil anywhere in this recipe. A fatty shoulder gives off more than enough to sear itself and cook the onions, and that fat is half the flavour.',
  headnoteInstructions:
    'The frying pan gets the colour, the pot gets the tenderness. Searing in the pot is tempting, but its sides are too tall and its surface too cool, and the lamb ends up grey.',

  equipment: [
    'A heavy pot with a well-fitting lid, or any deep pan that seals properly, so the rice doesn\'t dry out.',
    'A measuring jug, which sounds trivial until you read the broth step.',
  ],

  tips: [
    'Always skim before you measure. Floating fat makes the jug read high, and that\'s how polo turns out wet.',
    'Rice a little dry for your taste? Go up to 450ml of broth next time, not all the way to 1:1 with the rice.',
    'Splitting the carrots is worth it. The braised half goes soft and sweet, and the half under the rice keeps some bite.',
    'Serve it with a sharp salad of tomato, raw red onion and green chili. The dish is rich and wants something bright beside it.',
    'Leftover broth makes an excellent noodle soup, or your next pot of rice. Use it within 3 days or freeze it.',
    'Save the skimmed fat for roast potatoes. Get the tray smoking hot before the parboiled potatoes go in. They\'ll taste of cumin too.',
  ],

  notes: [
    'Lamb: boneless shoulder works too, in about 1 hour 20 minutes, using 800g. Bone-in makes a noticeably better broth, and the broth becomes the rice.',
    'Stock cube: fine without it, just salt a little harder. For gluten-free, leave it out or check the label, as many cubes contain wheat.',
    'Rice: for basmati, give it 14 minutes rather than 12, and start with 450ml of broth.',
    'Pressure cooker: braise for 45 minutes under pressure with a full natural release, starting with 500ml of water rather than 700ml. For the rice stage, use only 250ml of broth, 4 minutes under pressure, then a full natural release. Never fill the pot past half full once rice is involved.',
    'Rice cooker: braise the lamb as written, then layer the broth, lamb, carrots, garlic and rinsed rice into a large rice cooker (1.8 litre or 10 cup) as you would the pot. Run a standard white rice cycle and leave it on warm for 10 minutes before opening. Use the same 400ml of measured broth and ignore the fill markings, since the lamb and carrots add moisture of their own.',
  ],

  variations: [
    'Weeknight version, in a rice cooker: swap the bone-in shoulder for 500g of boneless leg or shoulder steak cut into 2cm pieces. Sear them hard, cook the onions golden in the same pan as usual, then layer everything into the rice cooker with 400ml of well-seasoned chicken or lamb stock in place of the braising broth, and run a standard cycle. It takes about 50 minutes start to finish. It\'s a genuinely good pilaf, though the full version is richer, because the shoulder has hours to break down.',
    'Yellow carrots, if you can find them, are what Xinjiang and Uzbek cooks traditionally use. They\'re less sweet than orange and hold their shape better.',
    'Raisins or drained chickpeas with the carrots, both traditional and both good. Toasted flaked almonds over the top add crunch.',
  ],

  storage:
    'Chill within an hour and eat within a day. It\'s genuinely excellent reheated, which is not something you can say about most rice dishes. Tip it into a hot frying pan and leave it alone for a few minutes: the bottom catches and crisps, the lamb browns at its edges, and you get something closer to a fried rice than to leftovers. If you\'d rather keep it soft, reheat it covered over low heat with a splash of water. Either way, reheat it only once, until steaming hot.',

  dropcap: true,

  image: '/recipes/uyghur-lamb-polo-hero.webp',
  imageIsStock: false,
  images: [
    {
      url: '/recipes/uyghur-lamb-polo-layered.webp',
      caption: 'The rice spread over the lamb and carrots, still unstirred',
      width: 1086,
      height: 1448,
    },
    {
      url: '/recipes/uyghur-lamb-polo-folded.webp',
      caption: 'Folded gently up through the carrots with a fork',
      width: 1448,
      height: 1086,
    },
  ],
};

export default recipe;
