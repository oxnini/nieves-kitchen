// data/recipes/hainanese-chicken-rice.ts
import type { RecipeInput } from './_types';

const recipe: RecipeInput = {
  title: 'Hainanese Chicken Rice',
  country: 'Malaysia',
  featuredIngredients: ['chicken'],
  category: 'main',
  difficulty: 'Medium',
  servings: 2,
  time: { active: 45, total: 70 },
  yield: 'Serves 2, with a bowl of broth each',
  tags: ['high-protein', 'comfort food'],

  region: 'Southeast Asia',
  coordinates: { lat: 3.139, lng: 101.6869 },
  influences: ['Malaysia', 'China'],

  ingredients: [
    {
      heading: 'The chicken',
      items: [
        { name: 'small boneless, skinless chicken thighs, about 500g', amount: 6, unit: '', note: 1 },
        { name: 'fresh ginger, cut into thick coins and smashed', amount: 25, unit: 'g' },
        { name: 'spring onions, halved', amount: 2, unit: '' },
        { name: 'garlic cloves, bashed', amount: 2, unit: '' },
        { name: 'water', amount: 1200, unit: 'ml', note: 2 },
        { name: 'salt, for the poaching water', amount: 1, unit: 'tsp' },
      ],
    },
    {
      heading: 'The rice',
      items: [
        { name: 'jasmine rice', amount: 140, unit: 'g', note: 3 },
        { name: 'chicken fat or neutral oil', amount: 1, unit: 'tbsp', note: 4 },
        { name: 'garlic cloves, finely chopped', amount: 2, unit: '' },
        { name: 'shallot, finely chopped', amount: 1, unit: '' },
        { name: 'fresh ginger, finely grated', amount: 1, unit: 'tsp' },
        { name: 'hot poaching stock (200ml in a rice cooker)', amount: 240, unit: 'ml' },
        { name: 'salt', amount: 0.5, unit: 'tsp' },
        { name: 'pandan leaf, tied in a knot (optional)', amount: 1, unit: '', note: 5 },
      ],
    },
    {
      heading: 'Chili sauce',
      items: [
        { name: 'long red chilies, roughly chopped', amount: 3, unit: '' },
        { name: "bird's eye chili, for more heat (optional)", amount: 1, unit: '' },
        { name: 'garlic cloves', amount: 2, unit: '' },
        { name: 'fresh ginger, peeled and roughly chopped', amount: 15, unit: 'g' },
        { name: 'sugar', amount: 1, unit: 'tsp' },
        { name: 'salt', amount: 0.25, unit: 'tsp' },
        { name: 'lime juice', amount: 1, unit: 'tbsp' },
        { name: 'rice vinegar', amount: 0.5, unit: 'tsp' },
        { name: 'hot poaching stock', amount: 2, unit: 'tbsp' },
      ],
    },
    {
      heading: 'Ginger and spring onion sauce',
      items: [
        { name: 'fresh ginger, peeled and very finely grated', amount: 25, unit: 'g' },
        { name: 'spring onions, very finely chopped', amount: 2, unit: '' },
        { name: 'salt', amount: 0.25, unit: 'tsp' },
        { name: 'neutral oil', amount: 1, unit: 'tbsp' },
      ],
    },
    {
      heading: 'Soy drizzle',
      items: [
        { name: 'light soy sauce', amount: 1, unit: 'tbsp', note: 6 },
        { name: 'dark soy sauce', amount: 2, unit: 'tsp', note: 6 },
        { name: 'honey', amount: 1, unit: 'tsp' },
        { name: 'toasted sesame oil', amount: 1, unit: 'tsp' },
        { name: 'hot poaching stock', amount: 2, unit: 'tbsp' },
      ],
    },
    {
      heading: 'To serve',
      items: [
        { name: 'cucumber, thinly sliced', amount: 0.5, unit: '' },
        { name: 'coriander, a handful', amount: 0, unit: '' },
        { name: 'spring onion, finely sliced, for the broth', amount: 1, unit: '' },
        { name: 'white pepper, for the broth', amount: 0, unit: '' },
      ],
    },
  ],

  steps: [
    {
      heading: 'Before you start',
      items: [
        'Trim any pockets of fat from the thighs, chop them small and keep them for the rice.',
        'Rinse the rice in several changes of cold water until it runs almost clear. Leave it to drain in a sieve for at least 15 minutes.',
      ],
    },
    {
      heading: 'Poach the chicken',
      items: [
        'Put the 1.2 litres of water, smashed ginger, bashed garlic, halved spring onions and teaspoon of salt in a lidded pan of about 20cm. Cover and bring to a full boil over high heat, about 8 minutes.',
        'Lower in the thighs with tongs, making sure they\'re all under the water. Let it come back to a gentle simmer, 2 to 3 minutes, and skim off any grey foam. Turn the heat to its lowest and put the lid on.',
        'Leave for 12 to 15 minutes (18 to 20 on the bone), with steam and the odd lazy bubble but never a boil. It\'s done when the thickest part reads 74°C, or the juices run clear when you cut into it.',
      ],
    },
    {
      heading: 'The sauces, while it poaches',
      items: [
        'Chili sauce: blitz the chilies (bird\'s eye too, if using), 2 garlic cloves, chopped ginger, sugar and quarter teaspoon of salt to a coarse paste in a mini chopper, or pound them in a mortar.',
        'Stir in the lime juice and rice vinegar. The stock goes in later, once the chicken is cooked.',
        'Ginger and spring onion sauce: put the grated ginger, chopped spring onions and quarter teaspoon of salt in a small heatproof bowl.',
        'Heat the tablespoon of oil in a small pan over medium-high heat for about 1 minute, until it shimmers, then pour it over the ginger. It will sizzle. Stir and leave to cool.',
        'Soy drizzle: stir the light and dark soy, honey and sesame oil together. Its stock goes in later too.',
        'Finely chop the garlic and shallot for the rice and grate the ginger, so they\'re ready when the chicken is.',
      ],
    },
    {
      heading: 'The rice',
      items: [
        'Once the chicken is cooked, lift the thighs onto a plate and cover loosely with foil. Keep the stock on the lowest heat, lid on.',
        'Stir 2 tablespoons of the hot stock into the chili sauce, which should taste hot, sharp and only a little sweet. Stir another 2 into the soy drizzle until the honey dissolves.',
        'Melt the chopped fat in a small, heavy saucepan over medium-low heat for about 5 minutes, until the scraps are crisp. Lift them out and top up with oil to about 1 tablespoon. No trimmings? Just use the tablespoon of fat or oil.',
        'Add the garlic, shallot and ginger and fry for 2 minutes, stirring, until soft but not browned. Add the drained rice and stir over medium heat for 2 minutes, until every grain is glossy and smells nutty.',
        'Ladle 240ml of hot stock from the top of the pot, through a sieve, into a jug. Pour it over the rice, add the half teaspoon of salt and the pandan if using, and stir once.',
        'Bring to the boil, put on a tight-fitting lid, turn the heat to its lowest and cook for 12 minutes without lifting it. Take off the heat, leave covered for 10 minutes, then fluff with a fork.',
        'Rice cooker instead? Toast the rice in the pan as above, then tip it into the cooker with 200ml of hot stock, the salt and the pandan. Run the normal white rice setting, then leave on keep warm for 10 minutes before you fluff it.',
      ],
    },
    {
      heading: 'To the table',
      items: [
        'While the rice rests, shred the chicken with two forks, pulling it off the bone if it has one. Toss with a spoonful of the hot stock so it stays juicy.',
        'Bring the rest of the stock to a simmer, taste it and add salt if it needs it. Ladle into small bowls with the sliced spring onion and a pinch of white pepper.',
        'Spoon the rice onto plates and top with the chicken, soy drizzle and coriander. Tuck the cucumber alongside, and serve with both sauces and the broth.',
      ],
    },
  ],

  nutrition: { calories: 780, protein: 58, carbs: 72, fat: 28 },
  flavorProfile: { sweet: 2, salty: 3, sour: 2, bitter: 0, umami: 4, spicy: 2 },

  isVegetarian: false,
  isVegan: false,
  isGlutenFree: false,
  isDairyFree: true,

  quote:
    'Shredded chicken over garlicky, gingery rice, with a soy drizzle and two sharp, hot sauces on the side.',
  description:
    'I saw this on Instagram and remembered trying it when I lived in Hong Kong, so it\'s a very nostalgic one. It\'s one of the great hawker plates of Malaysia and Singapore, and simpler than it looks. The chicken poaches gently, then its stock cooks the rice, which is good enough to eat on its own. It belongs just as much to Singapore, but here it lives under Malaysia.',
  attribution: 'A Nieves\'s Kitchen take on a Hainanese hawker classic',

  headnoteIngredients:
    'Buy the best halal chicken you can. Small thighs are hard to overcook. In the chili sauce, long red chilies bring the colour and the bird\'s eye brings the heat, so use more or less of that one.',
  headnoteInstructions:
    'The sauces fit into the time the chicken takes, and the rice goes on after. The chicken is good warm or at room temperature, so there\'s no rush.',

  equipment: [
    'A meat thermometer, the surest way to check the chicken without cutting into it.',
    'A mini chopper, or a mortar and pestle. A rice cooker is optional: a heavy pan with a tight-fitting lid is just as good.',
  ],

  tips: [
    'Keep the heat low under the chicken. Hard boiling turns it tough and stringy.',
    'For grains that stay separate, drain the rice properly and resist peeking while it cooks.',
    'Take the rice\'s stock from the top because that\'s where the fat floats, and it carries most of the flavour.',
    'Keep any leftover stock. It\'s a good base for congee or noodle soup.',
  ],

  notes: [
    'Thighs: bone-in ones work too and give a fuller stock. Allow about 5 minutes longer, and check them the same way.',
    'Stock: skinless thighs make a light one. For a fuller one, crumble in half a halal chicken stock cube (check the label) and use only half the salt.',
    'Rice: basmati works with the same amount of stock. It\'s less fragrant, but the grains stay beautifully separate.',
    'Fat: without skin, the rice needs some from elsewhere. Thigh trimmings taste richest, fat skimmed from a roast chicken works too, and neutral oil is fine.',
    'Pandan: optional, sold frozen at Asian grocers. It gives the rice a sweet, grassy smell. Without it, you could add a few slices of ginger.',
    'Soy sauce: check both labels. Kecap manis can replace the dark soy and honey. For gluten-free, use tamari and a gluten-free dark soy.',
  ],

  variations: [
    'Skin-on, the classic way: scrub 6 skin-on, bone-in thighs with coarse salt and rinse. Poach for 20 to 25 minutes, until 74°C inside or the juices run clear. Plunge into iced water for 10 minutes to set the skin, then rub with a little sesame oil. Render the skin trimmings for the rice. Richer, at around 900 kcal a plate.',
    'Roast: marinate the 6 thighs in 1 tbsp light soy, 2 tsp dark soy, 2 tsp honey, 1 tsp sesame oil and 1 tsp grated ginger. Roast at 200°C (180°C fan) for 25 to 30 minutes, or air fry at 190°C for about 18, turning halfway, until 74°C inside or the juices run clear. Use 600ml of halal chicken stock wherever the recipe needs stock.',
    'Thai khao man gai sauce, instead of the chili sauce: mix 1 tbsp fermented soybean paste (check the label), 2 tsp grated ginger, 1 crushed garlic clove, 1 sliced bird\'s eye chili, 2 tsp rice vinegar, 1 tsp sugar and a splash of stock.',
    'Hotter: pile on sliced fresh green chili with the coriander, or put a jar of chili crisp on the table.',
  ],

  storage:
    'In the fridge, chicken keeps 2 days (chilled within 2 hours), and the stock and both sauces 3 days. Chill rice within an hour, eat within a day and reheat once, covered, with a splash of stock, until steaming hot. Stock freezes for 3 months.',

  dropcap: true,

  image: '/recipes/hainanese-chicken-rice-hero-3.webp',
  imageIsStock: false,
};

export default recipe;
