// data/recipes/potato-corn-soup-grilled-cheese.ts
import type { RecipeInput } from './_types';

const recipe: RecipeInput = {
  title: 'Potato, Leek and Corn Soup',
  country: 'France',
  category: 'main',
  difficulty: 'Medium',
  servings: 4,
  time: { active: 25, total: 40 },
  yield: 'Serves 4. A deep bowl each on its own, or dinner with a grilled cheese alongside',
  tags: ['vegetarian', 'comfort food', 'budget-friendly', 'one-pot'],

  region: 'Western Europe',
  coordinates: { lat: 48.8566, lng: 2.3522 },
  influences: ['France', 'United States of America'],

  ingredients: [
    {
      heading: 'Soup',
      items: [
        { name: 'leeks, trimmed and sliced 1cm', amount: 3, unit: '' },
        { name: 'floury potatoes, peeled, 3cm chunks', amount: 800, unit: 'g', note: 1 },
        { name: 'corn on the cob, each cut into 4 rounds', amount: 2, unit: '', note: 2 },
        { name: 'onion, chopped', amount: 1, unit: '' },
        { name: 'garlic cloves, crushed', amount: 2, unit: '' },
        { name: 'butter', amount: 50, unit: 'g' },
        { name: 'vegetable stock', amount: 800, unit: 'ml', note: 3 },
        { name: 'bay leaf', amount: 1, unit: '' },
        { name: 'dried thyme', amount: 0.5, unit: 'tsp' },
        { name: 'white pepper', amount: 0.5, unit: 'tsp' },
        { name: 'salt, plus more at the end', amount: 1, unit: 'tsp' },
        { name: 'whole milk', amount: 150, unit: 'ml' },
        { name: 'lemon juice, to taste (optional)', amount: 0, unit: '' },
        { name: 'chives, chopped', amount: 2, unit: 'tbsp' },
      ],
    },
    {
      heading: 'Optional pairing: chorizo and caramelised onion grilled cheese',
      items: [
        { name: 'large sourdough slices, about 80g each, halved', amount: 4, unit: '' },
        { name: 'shredded mozzarella, out of the fridge 15 minutes beforehand', amount: 400, unit: 'g' },
        { name: 'halal chorizo, sliced thin or diced small', amount: 160, unit: 'g', note: 4 },
        { name: 'onions, halved and sliced thin', amount: 2, unit: '' },
        { name: 'mayonnaise (full fat)', amount: 4, unit: 'tbsp' },
        { name: 'butter, softened', amount: 40, unit: 'g' },
        { name: 'garlic cloves, crushed', amount: 2, unit: '' },
        { name: 'dried oregano', amount: 0.5, unit: 'tsp' },
        { name: 'black pepper', amount: 0.5, unit: 'tsp' },
        { name: 'olive oil, if needed', amount: 2, unit: 'tsp' },
      ],
    },
  ],

  steps: [
    {
      heading: 'The soup base',
      items: [
        'Slice the leeks, then dump them into a bowl of cold water and swish hard, so the grit sinks to the bottom. Lift them out with your hands rather than pouring, or the grit comes straight back with them. Drain.',
        'Melt the butter in a large heavy pot over medium-low heat, then add the leeks, onion and salt. Ten minutes, stirring now and then, until completely soft and collapsed but not browned. A splash of water if they start to colour.',
        'Add the garlic, thyme and white pepper and give it one minute.',
        'Tip in the potatoes, stock and bay leaf. Bring it up to a boil, then drop it to a gentle simmer and put the lid on (see note 5).',
      ],
    },
    {
      heading: 'The simmer',
      items: [
        'Simmer covered for 10 minutes, then tuck the corn rounds in among the potatoes and give it another 8 to 10, until a knife goes into a chunk of potato with no resistance at all. The corn goes in late on purpose, as it turns bland and papery if it cooks from the start.',
        'If the grilled cheese is happening, do its prep now: the chorizo, the onions and the garlic butter.',
      ],
    },
    {
      heading: 'Finish the soup',
      items: [
        'Lift the corn rounds out with tongs onto a plate and fish out the bay leaf.',
        'Mash by hand, straight in the pot, 15 to 20 presses. Stop while there are still recognisable pieces of potato, because it turns gluey if you overwork it. For a silkier soup, push one ladleful through a sieve and stir it back in.',
        'Take the pot off the heat. If you are using lemon, stir a small squeeze in now, before the milk, or it can curdle. Let it stop bubbling, then stir in the milk. Taste and salt it properly: potato soaks salt up, so it needs more than feels reasonable.',
        'Slide the corn rounds back in and scatter with chives. That is the soup done.',
      ],
    },
    {
      heading: 'Optional: the chorizo grilled cheese',
      items: [
        'Render the chorizo. Dry frying pan on medium, 3 to 4 minutes, until the edges crisp and the fat runs out red. Scoop it onto kitchen paper and leave the fat in the pan.',
        'Caramelise the onions in that chorizo fat with a pinch of salt, adding the olive oil only if the pan looks dry. Medium-low, 12 to 15 minutes, until soft and jammy. Tip them onto a plate, then wipe the pan clean, as the leftover red fat burns bitter.',
        'Mash the garlic into the softened butter with a pinch of salt. Separately, toss the mozzarella with the oregano and black pepper, then set a large handful of cheese aside for the pan.',
        'Spread the garlic butter thinly on the inside face of every slice. It keeps the bread from going soft under the filling.',
        'Onto four of the halves, layer half the cheese, then the onions, then the chorizo, then the rest of the cheese. The cheese on both sides holds the filling in place. Close each one and press with your palm.',
        'Spread the mayonnaise over the outside top face, edge to edge.',
        'Clean pan, medium-low, no fat at all. Scatter the reserved cheese in patches the size of the bread, wait 30 seconds until it starts to melt, then set each sandwich mayo side down onto a patch. Mayo the faces now looking up. Cover with a lid and leave it 4 minutes without moving anything. Work in batches if the pan will not take them all with room to spare.',
        'Flip, then press down with a spatula. Not before, or the filling squeezes out. Lid back on for 3 to 4 minutes, to deep golden.',
        'One minute on a board to settle, then cut on the diagonal and dip it in the soup.',
      ],
    },
  ],

  nutrition: { calories: 380, protein: 9, carbs: 57, fat: 12 },
  flavorProfile: { sweet: 3, salty: 2, sour: 0, bitter: 0, umami: 2, spicy: 0 },

  isVegetarian: true,
  isVegan: false,
  isGlutenFree: false,
  isDairyFree: false,

  quote:
    'A potato and leek soup with corn left on the cob, so you pick it out of the bowl with your fingers. Grilled cheese for dipping, if you like.',
  description:
    'I was craving something warming and had corn in the fridge I needed to use, so this was perfect. It starts like a French potage parmentier, potato and leek softened in butter until sweet. The corn goes in as cob rounds, so it leaks a milky sweetness into the broth, and it is mashed by hand, so you still get pieces of potato. I dip a chorizo and caramelised onion grilled cheese in to make it richer. The crisp sourdough soaks up the soup without going soggy.',
  attribution: "A Nieves's Kitchen original",

  headnoteIngredients:
    'Floury potatoes are not negotiable here. Maris Piper or King Edward break down under the masher and give the soup its body. The soup is vegetarian as written, but the grilled cheese is not, unless you leave out the chorizo. Most halal chorizo is lean and gives out very little fat, so reach for the olive oil when you cook the onions.',
  headnoteInstructions:
    'The soup stands on its own, and the first three sections are all you need for it. If you are making the grilled cheese, prep it while the soup simmers, so both are ready together.',

  equipment: [
    'A potato masher. No blender needed',
    'For the grilled cheese only, a frying pan with a lid. The trapped heat melts the cheese through before the crust goes too far',
  ],

  tips: [
    'Leave the soup looser than seems right. It thickens as it sits, and thick soup clinging to corn you are eating with your fingers is a mess.',
    'Cutting cob rounds: snap the pointed tip off first, stand the cob on its end, then rock a heavy knife through rather than pressing straight down.',
    'The soup is about 380 calories a bowl. A full grilled cheese adds around 870, and half adds around 435.',
    'Do not skip frying the sandwich onto a scattered patch of cheese. It gives you a crisp, lacy crust that a plain buttered slice never will.',
    'Take the mozzarella out of the fridge 15 minutes early. It makes a visible difference to how it pulls.',
    'Light mayonnaise does not brown well. If that is all you have, butter the outside instead.',
  ],

  notes: [
    'Potatoes: waxy ones stay whole under the masher and the soup ends up watery around them.',
    'Frozen sweetcorn: it can replace the cobs, though the broth will be less sweet. Stir it in after mashing, before the milk, and give it 3 to 4 minutes over a low heat.',
    'Stock: halal chicken stock gives a rounder, meatier base, if you do not need it vegetarian.',
    'Chorizo: halal salami, pepperoni or a Turkish sucuk all do the same job. Sucuk and soft cooking chorizo render far more fat than most halal chorizo, so pour some off before the onions go in, keep about a tablespoon, and hold back the olive oil.',
    'Pressure cooker: sweat the leeks on the saute setting as written, then add the potatoes, stock, bay leaf and the corn rounds straight away. Cook for 5 minutes on high, let it come down on its own for about 15 minutes, and do not leave it on keep-warm, which softens the corn. Then lift the corn out and mash as written.',
  ],

  variations: [
    'Harissa, a teaspoon swirled into your bowl with a little olive oil.',
    'Cream instead of milk, 100ml single cream in place of the 150ml. Richer, and far less likely to split when you reheat it.',
    'Skip the sandwich and serve the soup with plain buttered sourdough, around 210 calories a slice.',
    'A thin smear of ketchup on one inner slice of the sandwich. Tomato, chorizo and mozzarella all agree with each other.',
    'The sandwich with no chorizo at all: garlic butter, oregano, pepper and the caramelised onions are still very good.',
  ],

  storage:
    'The soup keeps 4 days in the fridge. Reheat it gently until steaming hot, without boiling, because the milk splits, and loosen it with a splash of stock or milk. To freeze, do it before the milk goes in and take the corn out first. The grilled cheese does not keep, so eat it straight away.',

  dropcap: true,

  image: '/recipes/potato-corn-soup-grilled-cheese-hero.webp',
  imageIsStock: false,
  images: [
    {
      url: '/recipes/potato-corn-soup-grilled-cheese-soup.webp',
      caption: 'Corn left as cob rounds so it sits up out of the bowl, chives over the top',
      width: 1086,
      height: 1448,
    },
  ],
};

export default recipe;
