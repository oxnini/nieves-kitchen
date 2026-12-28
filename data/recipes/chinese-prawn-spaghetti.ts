// data/recipes/chinese-prawn-spaghetti.ts
import type { RecipeInput } from './_types';

const recipe: RecipeInput = {
  title: 'Sesame Prawn Spaghetti',
  country: 'Italy',
  featuredIngredients: ['garlic'],
  category: 'main',
  difficulty: 'Easy',
  servings: 2,
  time: { active: 25, total: 30 },
  yield: '2 generous plates',
  tags: ['fusion', 'high-protein', 'quick', 'spicy'],

  region: 'Western Europe',
  coordinates: { lat: 40.85, lng: 14.27 },

  isFusion: true,
  inspiredBy: ['China'],
  influences: ['Italy', 'China'],

  ingredients: [
    {
      heading: 'The base',
      items: [
        { name: 'spaghetti or linguine, bronze-cut if you can', amount: 200, unit: 'g', note: 1 },
        { name: 'large prawns, head-on if possible', amount: 350, unit: 'g', note: 2 },
        { name: 'neutral oil', amount: 3, unit: 'tbsp' },
        { name: 'tomato paste', amount: 1, unit: 'tbsp' },
      ],
    },
    {
      heading: 'Aromatics and sauce',
      items: [
        { name: 'spring onions, sliced', amount: 4, unit: '' },
        { name: 'garlic cloves, minced', amount: 4, unit: '' },
        { name: 'fresh ginger, grated (optional)', amount: 1, unit: 'tsp' },
        { name: 'light soy sauce', amount: 2, unit: 'tbsp', note: 3 },
        { name: 'dark soy sauce (highly recommended, for colour)', amount: 1, unit: 'tsp', note: 3 },
        { name: 'toasted sesame oil', amount: 2, unit: 'tsp' },
        { name: 'chili flakes, to taste', amount: 1, unit: 'tsp' },
        { name: 'salt and black pepper, to taste', amount: 0, unit: '' },
      ],
    },
  ],

  steps: [
    {
      heading: 'Before you start',
      items: [
        'Put a large pot of well-salted water on to boil for the pasta.',
        'Slice the spring onions into a small heatproof bowl. Mince the garlic, and grate the ginger if using.',
        'Pull the heads and shells off the prawns and keep them. Using frozen peeled prawns? Just thaw them. Either way, pat the prawns dry.',
      ],
    },
    {
      heading: 'Build the flavour',
      items: [
        'Heat the neutral oil in a large pan over medium-high heat until it shimmers. Fry the prawn heads and shells for 5 to 10 minutes, pressing them with a spoon to squeeze out the sweet orange juices.',
        'Stop when they\'re deep red and smell toasty. If the edges start to blacken, turn the heat down, because burnt shells taste bitter. Scoop them out and leave the oil behind. No heads or shells? Just heat the oil.',
        'Spoon a tablespoon or two of the hot oil over the spring onions, so they sizzle and soften. Set the bowl aside.',
        'Fry the tomato paste in the rest of the oil for a minute, until it darkens and smells sweet. Stir in the garlic, ginger and chili flakes for about 30 seconds, until fragrant.',
      ],
    },
    {
      heading: 'Cook and bring together',
      items: [
        'Meanwhile, cook the pasta until just al dente. Scoop out about half a cup of the water before you drain it.',
        'Add the prawns to the pan and cook for 2 to 3 minutes, until just pink and opaque all the way through. A loose C shape is right. A tight curl means they\'re going rubbery.',
        'Add the light soy, dark soy if using, the pasta and a splash of its water. Toss hard until the sauce turns glossy and clings to every strand. Loosen with more water if it looks dry.',
        'Off the heat, toss in the sesame oil and most of the spring onion oil. Taste, season, and scatter over the last of the spring onions. Serve straight away.',
      ],
    },
  ],

  nutrition: { calories: 640, protein: 42, carbs: 70, fat: 22 },
  flavorProfile: { sweet: 2, salty: 4, sour: 1, bitter: 1, umami: 5, spicy: 2 },

  isVegetarian: false,
  isVegan: false,
  isGlutenFree: false,
  isDairyFree: true,

  quote:
    'A plate between two kitchens: spaghetti tossed in soy, sesame and the sweet orange oil pressed from prawn heads.',
  description:
    'This is my weeknight mix of an Italian pasta and a Chinese wok dinner. I really recommend using the prawn heads in the sauce. They make it richer and tastier, and add a really nice flavour. You fry them until their sweet orange oil comes out, then build everything in that same pan, so a little soy and sesame goes a long way. Seek out a rough, bronze-cut spaghetti or linguine if you can, because there\'s not much sauce here and you want every strand to hold onto it.',
  attribution: 'A Nieves\'s Kitchen original',


  tips: [
    'Buy head-on prawns if you can. Frozen peeled ones still make a good dish, just a lighter-tasting one.',
    'Don\'t skip the pasta water. That splash is what turns the soy and oil glossy.',
    'Sesame oil goes in at the very end, off the heat. It turns bitter if you fry with it.',
    'Start with a teaspoon of chili flakes, and add more if you like real heat.',
  ],

  notes: [
    'Pasta: De Cecco is an easy bronze-cut brand to find. Linguine, bucatini or thick wheat noodles all stand in for spaghetti, as long as they have some texture to hold the sauce.',
    'Prawns: go for big ones, head-on or peeled. Small ones overcook before you can toss them.',
    'Soy sauce: check the labels. No dark soy? Use all light soy. You lose a little colour, but it still works.',
  ],

  variations: [
    'Greens: add a handful of spinach or choi sum with the pasta, and toss until wilted, for a one-bowl meal.',
  ],

  storage:
    'Best straight away, while the prawns are juicy. Leftovers keep for a day in the fridge. Reheat with a splash of water until steaming hot. The prawns will firm up a bit.',

  dropcap: true,

  image: '/recipes/chinese-prawn-spaghetti-hero.webp',
  imageIsStock: false,
};

export default recipe;
