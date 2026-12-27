// data/recipes/honey-soy-salmon.ts
import type { RecipeInput } from './_types';

const recipe: RecipeInput = {
  title: 'Honey Soy Salmon on Mash',
  featuredIngredients: ['honey'],
  category: 'main',
  difficulty: 'Easy',
  servings: 1,
  time: { active: 25, total: 35 },
  yield: '1 plate',
  tags: ['high-protein', 'single-serving', 'comfort food'],

  ingredients: [
    {
      heading: 'The salmon',
      items: [
        { name: 'skin-on salmon fillet', amount: 140, unit: 'g' },
        { name: 'olive oil spray, or up to 2 tsp oil', amount: 0, unit: '' },
        { name: 'garlic cloves, roughly chopped quite small', amount: 3, unit: '' },
        { name: 'fresh ginger, grated', amount: 1, unit: 'tsp' },
        { name: 'spring onions, whites and greens sliced separately', amount: 2, unit: '' },
        { name: 'salt and black pepper', amount: 0, unit: '' },
      ],
    },
    {
      heading: 'The glaze',
      items: [
        { name: 'light soy sauce', amount: 2, unit: 'tbsp', note: 1 },
        { name: 'honey', amount: 1.5, unit: 'tbsp' },
        { name: 'chili oil, with some of its crispy bits', amount: 1, unit: 'tsp', note: 2 },
      ],
    },
    {
      heading: 'To serve',
      items: [
        { name: 'floury potato (e.g. Maris Piper), peeled and cut into chunks', amount: 200, unit: 'g', note: 3 },
        { name: 'olive oil, for the mash', amount: 1, unit: 'tsp', note: 4 },
        { name: 'broccoli, cut into florets', amount: 120, unit: 'g' },
        { name: 'toasted sesame seeds', amount: 1, unit: 'tsp' },
        { name: 'lime, cut into wedges', amount: 0.5, unit: '', note: 5 },
      ],
    },
  ],

  steps: [
    {
      heading: 'Before you start',
      items: [
        'Put the potato chunks in a pan, cover with cold salted water and bring to the boil. Simmer for 15 to 20 minutes, until a knife slides straight through.',
        'Stir the soy sauce, honey and chili oil together until the honey dissolves. Chop the garlic, grate the ginger, and slice the spring onions, keeping the whites and greens apart.',
        'Pat the salmon very dry, especially the skin, and season lightly with salt and pepper. The glaze brings the rest of the flavour.',
        'Fold a sheet of foil into a little dish that fits the fillet snugly, with sides high enough to hold the glaze. Heat the air fryer to 170°C, or the oven to 180°C (160°C fan).',
      ],
    },
    {
      heading: 'Sear and glaze',
      items: [
        'Heat a light spray of olive oil, or up to 2 teaspoons, in a frying pan over medium-high heat. Lay the salmon in skin-side down and press it flat for 10 seconds, so the skin doesn\'t curl.',
        'Leave it alone for 3 to 4 minutes, until the skin is crisp and golden.',
        'Turn it to give each flesh side 30 seconds to a minute, just to colour. The middle should still be underdone, because the air fryer finishes it.',
        'Turn the heat to medium and scatter the spring onion whites, garlic and ginger around the fish. Cook for about a minute, until fragrant and only just turning golden. They\'ll cook again later, so don\'t let them brown.',
        'Pour in the glaze. It\'ll bubble hard straight away. Spoon it over the salmon for up to 2 minutes, until it thickens slightly but still pours easily, then turn off the heat.',
      ],
    },
    {
      heading: 'Finish in the air fryer',
      items: [
        'Set the salmon in its foil dish on its side, so the skin keeps crisping. Pour over every bit of the glaze, garlic, ginger and spring onion.',
        'Air fry at 170°C for about 7 minutes, or bake in the oven for 8 to 10. If your air fryer runs hot, drop it to 150 or 160°C, or the garlic will burn before the salmon is done.',
        'It\'s ready when the thickest part flakes under a gentle press and the glaze has turned into a sticky sauce.',
        'While it cooks, boil the broccoli in salted water for exactly 4 minutes, then drain. It should be bright green with some crunch.',
      ],
    },
    {
      heading: 'To the plate',
      items: [
        'Drain the potato, let it steam dry for a minute, then mash it with the olive oil. Go easy on the salt, because the glaze brings plenty.',
        'Spoon the mash onto a plate and set the salmon on top. Scrape over every last drop of glaze, then scatter with the spring onion greens and sesame seeds.',
        'Add the broccoli, and squeeze over the lime just before you eat. It stops the sweet, salty glaze from getting heavy.',
      ],
    },
  ],

  nutrition: { calories: 750, protein: 39, carbs: 77, fat: 32 },
  flavorProfile: { sweet: 3, salty: 4, sour: 1, bitter: 0, umami: 5, spicy: 1 },

  isVegetarian: false,
  isVegan: false,
  isGlutenFree: false,
  isDairyFree: true,

  quote:
    'Crisp-skinned salmon in a sticky soy and honey glaze, poured, every drop of it, over a soft bed of mash.',
  description:
    'This is the salmon I make when I want dinner to taste like far more effort than it was. The skin crisps in the pan, then the fish finishes in the air fryer under a sticky glaze. I usually have it with rice, sweet potato mash or regular mash, and sometimes even savoury rolled oats. Whatever goes underneath is really there to catch the sauce.',
  attribution: 'A Nieves\'s Kitchen original',

  headnoteIngredients:
    'Buy salmon with the skin on, because the skin is half the point.',
  headnoteInstructions:
    'Get the potato on first and it\'ll be ready just as the salmon comes out. The pan is only for crisping the skin, so don\'t cook the fish through in it.',

  equipment: [
    'An air fryer or an oven to finish the salmon. The air fryer is just a little quicker.',
    'Kitchen foil, folded into a small dish. A small ovenproof dish does the same job.',
  ],

  tips: [
    'A dry fillet is a crisp fillet. Pat the skin with kitchen paper until it feels tacky.',
    'Salmon that\'s cooked through in the pan turns dry and chalky in the air fryer. Take it out sooner than feels right.',
    'If the glaze goes stiff in the pan, loosen it with a spoonful of water. It thickens again in the air fryer.',
    'Don\'t cut back on the glaze. It reduces twice, and nobody has ever complained about too much of it on their mash.',
  ],

  notes: [
    'Soy sauce: check the label. Tamari makes it a gluten-free plate.',
    'Chili oil: a pinch of chili flakes in the glaze works too, or leave it out for a milder plate.',
    'Potato: swap for sweet potato mash, which goes well with the honey, or steamed white rice.',
    'Mash: olive oil, butter or a splash of milk all work. Olive oil keeps the plate dairy-free.',
    'Lime: a teaspoon of rice vinegar stirred into the glaze does the same job.',
  ],

  variations: [
    'For two: double everything and fold a foil dish for each fillet, so each one keeps its share of the glaze.',
    'Save a pan: cook the broccoli in the potato water for its last 4 minutes, and lift it out before you drain the potatoes.',
  ],

  storage:
    'Best straight away, while the skin is crisp. Leftover salmon keeps for 2 days in a sealed container in the fridge. Reheat it until steaming hot, or flake it cold.',

  dropcap: true,

  image: '/recipes/honey-soy-salmon-hero.webp',
  imageIsStock: false,
  images: [
    {
      url: '/recipes/honey-soy-salmon-air-fryer.webp',
      caption: 'Straight out of the air fryer, the glaze reduced a second time around the fish',
      width: 2400,
      height: 1856,
    },
  ],
};

export default recipe;
