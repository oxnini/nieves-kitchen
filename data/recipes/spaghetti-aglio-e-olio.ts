// data/recipes/spaghetti-aglio-e-olio.ts
import type { RecipeInput } from './_types';

const recipe: RecipeInput = {
  title: 'Spaghetti Aglio e Olio',
  country: 'Italy',
  featuredIngredients: ['garlic', 'olive-oil'],
  category: 'main',
  difficulty: 'Easy',
  servings: 2,
  time: { active: 20, total: 25 },
  yield: '2 generous bowls',
  tags: ['quick', 'spicy', 'budget-friendly', 'vegetarian'],

  region: 'Western Europe',
  coordinates: { lat: 41.9, lng: 12.5 },

  ingredients: [
    {
      heading: 'Garlic chili oil',
      items: [
        { name: 'garlic cloves, roughly chopped, quite small', amount: 6, unit: '' },
        { name: 'good extra virgin olive oil', amount: 5, unit: 'tbsp' },
        { name: 'dried chili flakes (peperoncino)', amount: 1, unit: 'tsp', note: 1 },
      ],
    },
    {
      heading: 'Pasta',
      items: [
        { name: 'dried spaghetti or linguine, ideally bronze-cut', amount: 200, unit: 'g', note: 2 },
        { name: 'salt for the pasta water, to taste', amount: 0, unit: '' },
        { name: 'reserved pasta water', amount: 0, unit: '' },
      ],
    },
    {
      heading: 'To finish (protein optional)',
      items: [
        { name: 'big prawns, peeled (optional)', amount: 200, unit: 'g', note: 3 },
        { name: 'fresh coriander or flat-leaf parsley, chopped', amount: 3, unit: 'tbsp', note: 4 },
        { name: 'salt and black pepper, to taste', amount: 0, unit: '' },
      ],
    },
  ],

  steps: [
    {
      heading: 'Boil the pasta',
      items: [
        'Bring a large pot of water to a rolling boil and salt it generously. This is where most of the pasta gets its seasoning, so do not be shy.',
        'Add the spaghetti and cook to just under al dente, a minute or two short of the package time, since it will finish cooking in the pan.',
        'Right when the pasta has finished cooking, when the water is at its starchiest, scoop out a decent mugful before you drain. That starch is what makes the sauce.',
      ],
    },
    {
      heading: 'Make the garlic chili oil',
      items: [
        'While the pasta cooks, put the chopped garlic and olive oil together in a large pan and set it over low heat. Let the garlic gently sizzle and soften without browning, so it stays sweet. If it goes brown it turns bitter, so start again.',
        'Once the garlic is pale gold and the oil smells fragrant, stir in the chili flakes. Adding them after the garlic keeps the heat gentle.',
        'Let it simmer for another minute so the chili warms through, then scrape the garlic chili oil into a small bowl and set it aside. Keep the pan.',
      ],
    },
    {
      heading: 'Optional: sear the protein',
      items: [
        'If you want a little more balance in the meal, fry your protein now. Prawns are my go-to, thawed and patted dry if frozen, but a sliced chicken breast works just as well.',
        'In the same pan over medium-high heat, sear the prawns (or chicken) until almost cooked through. Keep the seasoning simple: a little garlic, chili, salt and pepper.',
        'When the protein is nearly done, turn the heat down and pour the garlic chili oil back into the pan. Before the pasta goes in, prawns should be pink and opaque all the way through, and chicken should have no pink left in the middle.',
      ],
    },
    {
      heading: 'Bring it together',
      items: [
        'If you skipped the protein, simply warm the garlic chili oil back in the pan over low heat.',
        'Add the drained al dente pasta straight into the pan along with a few tablespoons of the reserved pasta water. Toss it vigorously so the oil and starchy water emulsify into a glossy sauce that clings to every strand.',
        'Add more pasta water a splash at a time only if it looks greasy or dry. The flavour comes from the garlic oil, not the water, so it should cling and never turn runny.',
        'Toss the chopped coriander or parsley through the pasta in the last moments of cooking. Warming it in the pan draws out more of its flavour.',
        'Taste, adjust the salt, be generous with the black pepper, and serve straight away while it is hot and glossy.',
      ],
    },
  ],

  nutrition: { calories: 670, protein: 13, carbs: 76, fat: 35 },
  flavorProfile: { sweet: 1, salty: 3, sour: 0, bitter: 1, umami: 2, spicy: 2 },

  isVegetarian: true,
  isVegan: true,
  isGlutenFree: false,
  isDairyFree: true,

  quote: 'The pantry pasta I make when there is nothing in the house: good oil, a lot of garlic, a little chili, and whatever protein keeps the plate balanced.',
  description:
    'Aglio e olio is proof that almost nothing can become dinner. I make it when I have no protein at home: spaghetti tossed in a slow, golden garlic oil with chili and a splash of pasta water. I like mine quite garlicky and spicy. The classic version is meatless, but if I have big prawns in the freezer, I usually add them to keep the plate a little more balanced.',
  attribution: 'A Nieves\'s Kitchen take on a Neapolitan classic',

  headnoteIngredients:
    'The oil is the sauce here, so use an extra virgin you would happily taste on its own, ideally one with a peppery bite. If you can, buy bronze-cut pasta. Its rough, matte surface grips the oil far better than smooth supermarket pasta, so the sauce clings instead of sliding off. Chop the garlic roughly, but quite small: more cut edges give the oil more garlic aroma. Small pieces catch quickly, so keep the heat low.',
  headnoteInstructions:
    'Two things make or break this: do not let the garlic brown, and finish the pasta in the pan with its starchy water so the oil emulsifies instead of sliding off.',

  tips: [
    'Cook the garlic on very low heat for a little longer rather than rushing it on high, and pull it the moment it is pale gold.',
    'Keep tossing the pasta with the oil and starchy water until the two combine, but work quickly so the pasta does not overcook.',
  ],

  notes: [
    'Chili: no fresh chili needed. Dried chili flakes or Italian peperoncino do the work. For more heat, scatter a little extra over at the table.',
    'Bronze-cut pasta: look for "trafilata al bronzo" or "bronze die" on the box. Brands I trust: De Cecco, Rummo and La Molisana.',
    'Prawns: my usual choice. They add about 75 calories and 17g of protein a bowl, which are not in the count here.',
    'Herbs: parsley is the traditional garnish, but I prefer chopped coriander. This is just personal preference, so use whichever you like.',
  ],

  variations: [
    'For a lighter plate, cut the oil back to 3 or 4 tablespoons and lean harder on the starchy pasta water. That is about 550 to 610 calories.',
    'A handful of greens or cherry tomatoes makes it eat fuller.',
  ],

  storage:
    'Best eaten the moment it is tossed. It does not keep well, since the pasta dries as it sits, so make only what you will eat.',

  dropcap: true,

  image: '/recipes/spaghetti-aglio-e-olio-hero-3.webp',
  imageIsStock: false,
};

export default recipe;
