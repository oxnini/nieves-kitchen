// data/recipes/chicken-gyros.ts
import type { RecipeInput } from './_types';

const recipe: RecipeInput = {
  title: 'Chicken Gyros',
  country: 'Greece',
  featuredIngredients: ['chicken', 'yoghurt'],
  category: 'main',
  difficulty: 'Medium',
  servings: 4,
  time: { active: 35, total: 75, resting: 30 },
  yield: 'Makes 4 wraps, dinner for two',
  tags: ['high-protein', 'comfort food'],

  region: 'Eastern Europe',
  coordinates: { lat: 37.9838, lng: 23.7275 },

  ingredients: [
    {
      heading: 'The chicken and its marinade',
      items: [
        { name: 'boneless, skinless chicken thigh fillets', amount: 600, unit: 'g', note: 1 },
        { name: 'full-fat Greek yogurt', amount: 3, unit: 'tbsp', note: 4 },
        { name: 'lemon juice', amount: 2, unit: 'tbsp' },
        { name: 'cider vinegar (optional)', amount: 1, unit: 'tbsp', note: 3 },
        { name: 'olive oil, plus a little for the pan', amount: 1, unit: 'tbsp' },
        { name: 'garlic cloves, finely grated', amount: 3, unit: '' },
        { name: 'fine salt', amount: 1, unit: 'tsp' },
        { name: 'black pepper, a few good grinds', amount: 0, unit: '' },
      ],
    },
    {
      heading: 'The spice mix, or one gyros seasoning packet',
      items: [
        { name: 'dried oregano', amount: 1.5, unit: 'tbsp' },
        { name: 'sweet paprika', amount: 2, unit: 'tsp' },
        { name: 'garlic powder', amount: 1, unit: 'tsp' },
        { name: 'onion powder', amount: 1, unit: 'tsp' },
        { name: 'ground cumin', amount: 1, unit: 'tsp' },
        { name: 'ground coriander', amount: 1, unit: 'tsp' },
        { name: 'dried thyme', amount: 0.5, unit: 'tsp' },
        { name: 'ground fenugreek (optional)', amount: 0.25, unit: 'tsp' },
        { name: 'ground cinnamon', amount: 0.25, unit: 'tsp' },
        { name: 'harissa powder (optional)', amount: 1, unit: 'tsp', note: 3 },
        { name: 'or: one 20g gyros seasoning packet instead of all of the above', amount: 0, unit: '', note: 2 },
      ],
    },
    {
      heading: 'Chips (highly recommended)',
      items: [
        { name: 'frozen chips', amount: 400, unit: 'g', note: 6 },
      ],
    },
    {
      heading: 'Sumac salad',
      items: [
        { name: 'tomatoes, diced', amount: 2, unit: '' },
        { name: 'cucumber, diced', amount: 0.5, unit: '' },
        { name: 'small red onion, finely sliced', amount: 1, unit: '' },
        { name: 'fresh coriander, a large handful, chopped', amount: 0, unit: '' },
        { name: 'sumac', amount: 1, unit: 'tsp' },
        { name: 'olive oil, a drizzle', amount: 0, unit: '' },
        { name: 'lemon, a squeeze', amount: 0, unit: '' },
        { name: 'salt and black pepper', amount: 0, unit: '' },
      ],
    },
    {
      heading: 'To build',
      items: [
        { name: 'pitas or flatbreads', amount: 4, unit: '', note: 5 },
        { name: 'shop-bought tzatziki', amount: 200, unit: 'g', note: 5 },
        { name: 'chili flakes, to finish (optional)', amount: 0, unit: '' },
      ],
    },
  ],

  steps: [
    {
      heading: 'Marinate',
      items: [
        'Stir the yogurt, lemon juice, vinegar if using, olive oil, grated garlic, salt, pepper and all the spices together in a bowl. Using a seasoning packet? Stir in just half and keep the rest for the pan (see note 2).',
        'Add the thigh fillets whole and turn them until coated. Cover and chill for at least 30 minutes. A whole morning is even better.',
      ],
    },
    {
      heading: 'Salad and chips',
      items: [
        'Toss the tomatoes, cucumber, red onion and coriander with the sumac, a pinch of salt, some black pepper, a drizzle of olive oil and a squeeze of lemon. Leave it to sit, so the onion softens.',
        'Air fry the chips in a single layer at 200°C for 15 to 20 minutes, shaking every 5 minutes. Start them now and they\'ll be ready as the chicken comes out of the pan.',
      ],
    },
    {
      heading: 'Sear',
      items: [
        'Lift the fillets out of the marinade and scrape off the excess with the back of a knife, especially the garlic. Wet marinade steams the chicken, and fresh garlic burns and turns bitter.',
        'Heat a little oil in a large stainless or cast-iron frying pan over medium-high heat until it shimmers. Lay the fillets in flat, in two batches if they\'d be crowded.',
        'Leave them alone for 5 to 6 minutes a side, until deep golden with dark edges. They let go of the pan by themselves once the crust has formed.',
        'Cut into the thickest fillet to check. It should be steaming hot all the way through with no pink, or 75°C on a thermometer.',
      ],
    },
    {
      heading: 'Rest, slice, back in the pan',
      items: [
        'Rest the chicken on a board under loose foil for 5 minutes. Meanwhile, give the chips 2 more minutes in the air fryer if they\'ve cooled, and warm the pitas for 30 seconds in the air fryer or a dry pan.',
        'Slice the chicken thinly. Put the pan back on high heat and toss the strips and their juices for 1 minute, so the edges crisp. If you used a packet, scatter in the other half now.',
      ],
    },
    {
      heading: 'Build',
      items: [
        'Spread tzatziki down each warm pita, then add salad, chicken and a few chips. Finish with more tzatziki, and chili flakes if you like heat.',
        'Roll each one tightly in baking paper or foil, the way the gyros shops do, and eat straight away.',
      ],
    },
  ],

  nutrition: { calories: 610, protein: 38, carbs: 46, fat: 28 },
  flavorProfile: { sweet: 1, salty: 3, sour: 3, bitter: 1, umami: 3, spicy: 1 },

  isVegetarian: false,
  isVegan: false,
  isGlutenFree: false,
  isDairyFree: false,

  quote:
    'Dark-seared, lemony chicken in a warm pita, with tzatziki, sumac salad and chips tucked inside, the way the gyros shops in Athens do it.',
  description:
    'I made this one when I wanted to try making something new, and you can\'t go wrong with it. It\'s the gyros you get from a Greek takeaway, made in a frying pan: chicken thighs in yogurt, lemon and lots of oregano, seared dark, then sliced and crisped up again. A nice tzatziki is a must. Even the Sainsbury\'s one works quite nicely, but it\'s pretty easy to make your own as well.',
  attribution: "A Nieves's Kitchen take on RecipeTin Eats' Greek chicken gyros",

  headnoteIngredients:
    'Use thigh over breast. It stays juicy and forgives an extra minute in the pan. The spice list is a gyros seasoning packet written out, with cinnamon and thyme added, plus a pinch of fenugreek if you have it, for the warm, savoury note that makes it taste like the takeaway. A packet is a perfectly good shortcut. And don\'t skip the chips: inside the wrap, they\'re half the point.',
  headnoteInstructions:
    'Once the chicken has marinated, dinner is about 45 minutes away. Get the salad and chips going before the chicken hits the pan, so it\'s all hot together.',

  tips: [
    'If one fillet is much thicker, cut along its thickest side and open it out flat, so they all cook at the same speed.',
    'A dark brown crust is what you want. If loose bits in the pan turn black, wipe it out before the second batch.',
    'Colour isn\'t proof that chicken is cooked. The outside can look done before the middle is, so always check.',
    'Don\'t skip the last minute back in the pan. Those crisp edges are what make it taste like gyros.',
  ],

  notes: [
    'Chicken: thigh fillets from a halal butcher. Breast works too: take 1 minute off each side, check it the same way, and expect it to be drier.',
    'Packet: Schwartz The Real Greek Chicken Gyros Wrap Recipe Mix (20g) replaces the whole spice list. It has no halal mark and contains a natural flavouring, so check the label.',
    'Optional extras: vinegar sharpens the marinade, but another tablespoon of lemon juice, or nothing, is fine. Harissa powder adds gentle warmth, and so does a pinch of chili flakes.',
    'No yogurt? Use 2 tablespoons of tzatziki, taken out before the tub goes near raw chicken. Pick out the cucumber and scrape off any that clings, because it burns.',
    'Pitas and tzatziki: check both labels. Most shop pitas are just flour, water, yeast and oil.',
    'Chips: most are just potato and oil, but some coated ones contain flavourings, so check the label. The nutrition is for one wrap, without chips.',
  ],

  variations: [
    'On a plate: pile the chicken over the chips, with the salad, tzatziki and a warm pita on the side. Greek tavernas call it a gyros merida.',
    'Homemade tzatziki: grate half a cucumber, squeeze it dry, and mix with 150g Greek yogurt, ½ tbsp lemon juice, ½ tbsp olive oil, 1 small grated garlic clove and a pinch of salt. Chill for 20 minutes.',
    'Lamb: use boneless lamb shoulder steaks, sliced thin after searing.',
  ],

  storage:
    'The chicken keeps for 2 days, sealed, in the fridge. Reheat in a hot dry pan for 2 to 3 minutes, until steaming hot throughout. Eat the salad the same day.',

  dropcap: true,

  image: '/recipes/chicken-gyros-hero.webp',
  imageIsStock: false,
  images: [
    {
      url: '/recipes/chicken-gyros-seared-3.webp',
      caption: 'Thigh fillets seared whole until the crust goes deep and dark',
      width: 1122,
      height: 1402,
    },
    {
      url: '/recipes/chicken-gyros-sliced.webp',
      caption: 'Sliced thin and tossed back in the hot pan to crisp the edges',
      width: 1122,
      height: 1402,
    },
    {
      url: '/recipes/chicken-gyros-salad.webp',
      caption: 'The sumac salad: tomato, cucumber, red onion and coriander',
      width: 880,
      height: 1100,
    },
  ],
};

export default recipe;
