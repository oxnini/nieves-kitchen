// data/recipes/talbina.ts
import type { RecipeInput } from './_types';

const recipe: RecipeInput = {
  title: 'Talbina',
  country: 'Saudi Arabia',
  isSunnah: true,
  featuredIngredients: ['barley', 'milk', 'dates', 'honey'],
  category: 'breakfast',
  difficulty: 'Easy',
  servings: 1,
  time: { active: 10, total: 10 },
  yield: 'Serves 1',
  tags: ['quick', 'vegetarian', 'comfort food', 'budget-friendly'],

  region: 'Middle East',
  coordinates: { lat: 24.4672, lng: 39.6111 },

  ingredients: [
    {
      heading: 'Talbina',
      items: [
        { name: 'finely ground wholegrain barley flour, or Sakina Talbina (amount in the note)', amount: 20, unit: 'g', note: 1 },
        { name: 'cold semi-skimmed milk, plus a splash more to loosen', amount: 200, unit: 'ml', note: 2 },
      ],
    },
    {
      heading: 'To finish',
      items: [
        { name: 'honey, or to taste', amount: 1, unit: 'tsp', note: 3 },
        { name: 'Medjool date, pitted and chopped', amount: 1, unit: '' },
        { name: 'black seed (nigella), a sprinkle', amount: 0, unit: '', note: 4 },
        { name: 'ground cinnamon, a pinch (optional)', amount: 0, unit: '' },
        { name: 'pistachios or almonds, a few, chopped (optional)', amount: 0, unit: '' },
      ],
    },
  ],

  steps: [
    {
      heading: 'Make the talbina',
      items: [
        'Put the barley flour in a small saucepan, off the heat. Pour in the cold milk a little at a time, whisking until it\'s smooth, with no lumps.',
        'Set the pan over a low heat and bring it to a gentle simmer, whisking often and reaching into the corners, where it thickens first.',
        'Keep it at a gentle simmer for 3 minutes, stirring the whole time, until it\'s smooth and creamy and coats the back of a spoon. Take it off the heat while it still looks a little loose, because it thickens as it stands. If it\'s too thick, whisk in a splash of milk.',
      ],
    },
    {
      heading: 'Add your toppings',
      items: [
        'Pour it into a bowl and drizzle over the honey. Scatter over the chopped date and the black seed, plus a pinch of cinnamon or a few nuts if you like. Eat it warm.',
      ],
    },
  ],

  nutrition: { calories: 270, protein: 10, carbs: 48, fat: 5 },
  flavorProfile: { sweet: 3, salty: 1, sour: 0, bitter: 0, umami: 1, spicy: 0 },

  isVegetarian: true,
  isVegan: false,
  isGlutenFree: false,
  isDairyFree: false,

  quote:
    'Barley flour whisked into milk until soft and creamy, with honey, chopped dates and a sprinkle of black seed on top.',
  description:
    'Talbina is my go-to for suhoor during Ramadan, because it\'s so comforting and nourishing. No two bowls have to be the same: I always come back to honey, my favourite and a Sunnah ingredient too, but I also love chopped dates with a sprinkle of black seed, which adds a nice spice. It\'s a soft porridge of barley flour, and a dish the Prophet ﷺ spoke of. Aisha, may Allah be pleased with her, would order talbina for the grieving and the sick, and related that the Prophet ﷺ called it a soother for the sick heart that carries away some of the sorrow (Sahih al-Bukhari 5689). Its name comes from laban, the Arabic for milk, for its pale, milky look.',
  attribution: 'A Nieves\'s Kitchen take on a dish the Prophet ﷺ spoke of',

  headnoteIngredients:
    'All you need is barley flour and milk, and the rest is toppings. Talbina contains gluten and milk.',

  tips: [
    'I sometimes cook the chopped date in the talbina. Add it to the pan with the milk. It goes softer and makes the porridge sweeter, so taste it before you add the honey.',
    'If you\'re using plain barley flour, you can toast it first for a nuttier bowl. Stir it in a dry pan over a medium-low heat for 3 to 4 minutes, until it smells like toasted biscuits and has turned one shade darker. Tip it out and let the pan cool before you start. Stop at light beige, because scorched flour tastes bitter.',
    'For suhoor, measure the flour or mix into the pan the night before. Then all you have to do is whisk in the milk and cook it.',
    'If a few lumps sneak through, take the pan off the heat and whisk hard for 30 seconds, or pour it through a sieve into the bowl.',
  ],

  notes: [
    'Sakina Talbina or barley flour: Sakina is my favourite talbina to use, and it\'s my own family\'s brand. Pre-orders open soon at [sakinafoods.com](https://sakinafoods.com). It\'s a ready mix with dates and black seed already in it, so use 3 heaped tablespoons, about 42g, for each bowl. A good alternative is shop-bought barley flour with your own toppings. Use 20g, about 2 level tablespoons, for each bowl.',
    'Milk: whole milk makes a richer, creamier bowl. Oat, almond or soya milk work too, and make it dairy-free if you\'re using barley flour. Sakina contains milk.',
    'Honey: date syrup works too, and gives a deeper, almost caramel sweetness. Don\'t give honey to babies under one.',
    'Black seed: also sold as nigella seeds or kalonji. It has a peppery taste, so start with a small pinch.',
    'Finding barley flour: health food shops and online grocers sell it, and South Asian shops often stock it as jau ka atta. You can also blitz pearl barley to a fine powder in a spice grinder and sieve it.',
  ],

  variations: [
    'Water only: use 200ml of water and no milk for a lighter talbina, closer to a barley broth. It tastes plainer, so be a little more generous with the honey.',
    'Cardamom and rose water: whisk a pinch of ground cardamom in with the flour, then stir in a few drops of rose water at the end. Go easy on the rose water, a few drops is plenty.',
    'Figs on top: sliced fresh figs, or chopped dried ones, alongside the dates.',
    'Chilled pudding: use 25g of barley flour to the same amount of milk, so it sets firmer. Pour into a small glass, cool, cover and chill for at least 2 hours, then add the toppings just before serving.',
    'To drink: whisk in up to 75ml more warm milk at the end for a pourable talbina you can sip from a cup.',
  ],

  storage:
    'Best eaten warm and fresh. It keeps, covered, in the fridge for up to 2 days, where it sets firm. Eat it cold as a pudding, or warm it gently in a small pan with a splash of milk, whisking until smooth again. Add the toppings after reheating.',

  dropcap: true,

  image: '/recipes/talbina-hero.webp',
  imageIsStock: false,
};

export default recipe;
