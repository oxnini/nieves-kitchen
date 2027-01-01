// data/questions.ts
//
// Questions people really type about a dish, answered at the foot of its
// recipe. Found and written with the `searchready` skill, in Nieves's words,
// and read by Nieves before they go live. Server-side only: it reaches the
// page through lib/recipes/page-data.ts, so it costs other pages nothing.
//
// The first sentence answers the question by itself. A fact that moves here
// from a tip or note leaves the tip or note.
export interface RecipeQuestion {
  /** As people ask it, ending in a question mark. */
  q: string;
  /** Plain text, or [a link](/recipes/slug) to another dish. */
  a: string;
}

export const QUESTIONS: Record<string, RecipeQuestion[]> = {
  'egg-fried-rice': [
    {
      q: 'Can you make egg fried rice with fresh rice?',
      a: "Yes, if you dry it first. Day-old rice fries so well because a night in the fridge firms and dries the grains. For fresh, cook it with a little less water than usual, spread it on a tray for 10 minutes, then chill it uncovered for at least 1 hour. Straight from the pan it's too soft and wet, so it steams and clumps.",
    },
    {
      q: 'Why is my egg fried rice mushy or sticky?',
      a: 'Usually the rice was still warm, or there was too much of it in the pan. 500g is about as much as a home wok or a big frying pan can fry rather than steam. For four people, cook it in two batches.',
    },
    {
      q: 'Can you make egg fried rice without a wok?',
      a: 'Yes, in the widest frying pan you have, 28cm or more. The rice needs room to lie flat against the heat. If the pan is non-stick, keep it at medium-high and never heat it empty.',
    },
    {
      q: 'Does the egg go in before or after the rice?',
      a: 'Before. Scramble it until only just set, take it out, then stir it back in at the very end, so you get soft pieces of egg and the rice stays dry enough to fry.',
    },
    {
      q: 'Is leftover rice safe to fry?',
      a: "Yes, if you cool it quickly. Get it into the fridge within an hour of cooking, and fry it until it's steaming hot all the way through. The UK advice is to use it within a day. I've fried mine after two days in the fridge, but sooner is better.",
    },
  ],
  'hot-honey-halloumi': [
    {
      q: 'How do you keep halloumi soft after cooking?',
      a: 'Soak the slices in very hot water for 10 minutes before you fry them, then eat them straight from the pan. The soak keeps the middle soft instead of rubbery. Halloumi still firms up and turns squeaky as it cools, so cook it last.',
    },
    {
      q: 'Why is my halloumi not browning?',
      a: "It's wet. Even a little water makes the slices spit and steam, and they come out pale. Press each one very dry between sheets of kitchen paper, then leave it alone in the pan for 2 to 3 minutes.",
    },
    {
      q: 'Why is my halloumi sticking to the pan?',
      a: "It isn't ready to turn. Give it another 30 seconds. Once a crust has formed, it lets go by itself.",
    },
    {
      q: 'Can you cook halloumi in the oven?',
      a: 'Yes, at 200°C (180°C fan) for 10 to 15 minutes, brushed with oil and turned halfway. A frying pan is quicker and gets it crisper. Add the hot honey when it comes out, since honey burns easily.',
    },
    {
      q: 'What do you serve with halloumi?',
      a: 'I have it as a quick side, or put it into wraps or a salad. For wraps, go for thick yogurt, tomato, cucumber and herbs: something cool next to the salt and the chili.',
    },
  ],
  'kuraci-rezen': [
    {
      q: 'How do you get schnitzel to puff up?',
      a: "Use fine breadcrumbs, don't press them on, and give the schnitzel about 1cm of hot oil to float in. Swirl the pan or spoon oil over the top, and the steam lifts the crust off the meat. A tablespoon of oil beaten into the egg helps too, because it keeps the coating supple.",
    },
    {
      q: 'Why does the coating fall off my schnitzel?',
      a: 'The chicken was probably salted or coated too early. Salt draws out water, and the crumbs slide off a wet surface. Season it just before coating, shake off the extra flour, and turn it with a fish slice and tongs, never a fork.',
    },
    {
      q: 'Can you prepare schnitzel in advance?',
      a: "Yes. We've breaded them in advance and it works well. The crust doesn't puff up in the same way, but it still tastes great. Keep them in the fridge until you fry. If you want the puff, leave the flour, egg and crumbs until the oil is hot.",
    },
    {
      q: 'Can you use panko for schnitzel?',
      a: 'Yes, we use it a lot of the time. Panko gives you a spikier, crunchier crust that stays flatter, while fine breadcrumbs make the thin, airy shell that puffs. Coat and fry it in the same way.',
    },
    {
      q: 'What is the difference between schnitzel and katsu?',
      a: 'Mostly what comes with them. Katsu is always in panko, and I serve [my chicken katsu](/recipes/chicken-katsu) with rice and curry sauce. Schnitzel is classically in fine breadcrumbs, and this one comes with lemon and a cold potato salad.',
    },
  ],
  'zemiakove-placky': [
    {
      q: 'Why are my potato pancakes falling apart?',
      a: "There's too much water in the batter, or not enough starch. Wring the grated potato harder than feels necessary, then scrape the white starch from the bottom of the bowl back in. Use floury potatoes, and if the first one still breaks, stir in another tablespoon of flour. Well-squeezed potato needs far less of it, and the oil spits less too.",
    },
    {
      q: 'Why are my potato pancakes not crispy?',
      a: "Usually the oil isn't hot enough, or they're too thick. If the batter doesn't sizzle hard the moment it lands, the pancakes drink the oil instead of frying in it. Aim for about 180°C, spread them no thicker than 5mm, and rest them on a rack.",
    },
    {
      q: 'How do you stop grated potato going grey?',
      a: "Don't leave it sitting out. Grated potato goes grey when it meets the air, so squeeze it, mix it and fry it straight away. A bit of grey is harmless, and you won't notice it once they're fried. Green is different: if a potato is green before you grate it, cut those parts away.",
    },
    {
      q: 'Are potato pancakes the same as latkes?',
      a: 'Nearly. Both are grated potato, egg and a little flour or something like it, fried until crisp. Latkes usually have onion in them. Zemiakové placky, the Slovak ones, get their flavour from garlic and a lot of dried marjoram.',
    },
  ],
  'slovak-langos': [
    {
      q: 'Why is my lángos heavy or dense?',
      a: "The dough was too dry, or it was rolled out. It should be sticky and soft, so don't add flour to make it neat. Stretch it by hand and never use a rolling pin, which presses out all the air the dough spent an hour making.",
    },
    {
      q: 'Why is my lángos greasy?',
      a: "The oil wasn't hot enough. At 180 to 190°C the outside crisps before the dough can soak up much oil. Fry one at a time, and let the oil heat back up before the next one goes in.",
    },
    {
      q: 'Can you make lángos in the air fryer?',
      a: "Other cooks do, but it won't taste fried. Shape it the same way, brush both sides with oil and cook it at 200°C for 6 to 8 minutes, until golden. Brush on the garlic water while it's hot.",
    },
    {
      q: 'Is lángos halal?',
      a: "This one is: the dough is flour, yeast and milk, and it's fried in sunflower oil. If you're buying it from a stall, ask what it's fried in. It's mostly vegetable oil now, but it used to be lard. If you want cheese on top, check that too, since some is made with animal rennet.",
    },
  ],
  'slovak-beef-goulash': [
    {
      q: 'Why is my goulash bitter?',
      a: "The paprika burned, or the onions did. Turn the heat off before the paprika goes in, stir it for 30 seconds, then add the beef and stock straight away. With the onions, lift out any black bits as you go. Once paprika is burnt you can't fix it, so start that part again.",
    },
    {
      q: 'Why is the beef in my goulash tough?',
      a: "It needs longer. Shin takes 2½ to 3 hours at a gentle simmer, and it stays chewy until quite near the end. Keep going until it breaks with a spoon, and keep the heat low, because boiling it hard won't get you there faster.",
    },
    {
      q: 'How do you thicken goulash without flour?',
      a: "With onions, and a lot of them. Nearly a kilo cooks down to a paste here and thickens the whole pot. Go easy on the stock at the start too, as it's easier to thin a goulash than to thicken one. Still runny? Simmer it with the lid off for 15 to 20 minutes.",
    },
    {
      q: 'Can you make goulash in a slow cooker?',
      a: "Yes, but do the onions, beef and paprika in a pan first, because a slow cooker won't brown them. Use about 500ml of stock instead of 750ml, since hardly any of it cooks away, and give it 8 to 9 hours on low. Stir in the garlic, vinegar and last of the marjoram at the end.",
    },
  ],
  'uyghur-lamb-polo': [
    {
      q: 'What is Uyghur polo?',
      a: "It's a one-pot lamb pilaf from Xinjiang, with carrots, onions and cumin, and the rice steamed on top in the lamb broth. In Chinese it's called zhuafan (抓饭), which means \"grabbed rice\", because it was traditionally eaten with the hands.",
    },
    {
      q: 'Why is my polo rice mushy?',
      a: "There was too much liquid. Skim the fat off the broth before you measure it, because floating fat makes the jug read wrong, then use 400ml for 350g of jasmine rice. Don't stir once the rice is in, and keep the lid on until it has rested.",
    },
    {
      q: 'Do you need to soak the rice for polo?',
      a: "Not for this one. Rinse it until the water runs clear, then let it drain. The 400ml of broth is measured for rice that hasn't been soaked, so soaked rice would come out too wet.",
    },
    {
      q: 'What do you serve with polo?',
      a: 'A sharp salad of tomato, raw red onion and green chili. The lamb and rice are rich, and they want something bright beside them.',
    },
  ],
  'xinjiang-lamb-dumplings': [
    {
      q: 'How long do you steam lamb dumplings?',
      a: "About 12 minutes over boiling water. From frozen, give them a couple of minutes more, and don't thaw them first. Cut one open to check: there should be no pink left in the middle.",
    },
    {
      q: 'Why is my dumpling filling dry?',
      a: 'The lamb was probably too lean. A little fat in the mince keeps the filling juicy, though leaner mince still tastes good. So does the tablespoon of water, and mixing it all in one direction until it turns slightly sticky and holds together.',
    },
    {
      q: 'Can you make dumpling filling the day before?',
      a: "Yes, it's fine to. Keep it covered in the fridge and wrap when you're ready to cook. Once they're folded, cook or freeze them within about 30 minutes, so the wrappers don't go soggy.",
    },
    {
      q: 'How do you stop dumplings sticking to the steamer?',
      a: 'Line the basket, or brush it with a little oil, and leave a small gap between the dumplings. Skip that and they weld themselves to the basket.',
    },
  ],
  talbina: [
    {
      q: 'Is talbina the same as barley porridge?',
      a: "It's one kind of barley porridge. Talbina is made from finely ground barley flour, so it's smooth and creamy and cooks in minutes. Porridge made from barley flakes or whole grains is chewier and takes longer. There are no oats in it.",
    },
    {
      q: 'How long does talbina take to cook?',
      a: 'About 10 minutes from start to finish, and only 3 of those are simmering. Take it off the heat while it still looks a little loose, because it keeps thickening in the bowl.',
    },
    {
      q: 'Why is my talbina lumpy?',
      a: "The milk was probably hot, or it all went in at once. Start with cold milk and the pan off the heat, and whisk it in a little at a time until it's smooth. Then keep whisking as it warms, and get into the corners, where it thickens first.",
    },
  ],
  congee: [
    {
      q: 'What is the rice to water ratio for congee?',
      a: "For cooked rice, use about four times its weight in liquid: 1.6 litres for 400g here. Raw rice needs more, about 8 parts liquid to 1 part rice by volume. It looks like far too much at first, and it isn't.",
    },
    {
      q: 'Is congee just overcooked rice?',
      a: 'More or less, but on purpose. The rice simmers in so much water that the grains break down and thicken it, so you get something silky that falls off the spoon in a slow ribbon. Overcooked rice is only soft rice.',
    },
    {
      q: 'Why is my congee watery?',
      a: 'It probably needs longer. For the first 25 minutes it looks like rice sitting in water, then it thickens quickly. Keep it at a steady simmer with the lid off, and give it another 5 to 10 minutes before you worry.',
    },
    {
      q: 'Can you make congee in a rice cooker?',
      a: "Yes, I've done it. Use 1 part raw rice to 8 parts water and the porridge or congee setting, and stay below the porridge line, because it bubbles up. It takes 1 to 2 hours, depending on the cooker. Leftover rice works too, with about 4 parts water. With no porridge setting, make a small batch, leave the lid open and stay close by.",
    },
  ],
  'harissa-beef-tagine': [
    {
      q: 'What cut of beef is best for a tagine?',
      a: "Stewing or braising beef, such as chuck or shin. Those cuts start out tough and turn soft with slow cooking, while lean steak just dries out. Cut it into 3 to 4cm chunks, so it's tender at the same time as the sauce is ready.",
    },
    {
      q: 'How long does beef tagine take to cook?',
      a: "About 2 to 2½ hours in the oven at 160°C (140°C fan). In a clay tagine on the hob, allow 2½ to 3 hours, and in a pressure cooker, 35 minutes. If the beef is still tough, it isn't ruined. It needs more time.",
    },
    {
      q: 'Is beef tagine spicy?',
      a: 'Not usually. Most tagines are warmly spiced rather than hot. Mine has harissa in it because I really like it, so start with half a teaspoon if you want it mild, or leave it out.',
    },
  ],
  shakshuka: [
    {
      q: 'How long do the eggs take in shakshuka?',
      a: "About 5 to 10 minutes on a low heat with the lid on. Start checking at 5. They're ready when the whites are solid right up to the yolks and the yolks still wobble. Then take the pan off the heat and leave it for 2 minutes.",
    },
    {
      q: 'Why is my shakshuka watery?',
      a: 'The sauce needed longer before the eggs went in. Simmer it until a spoon dragged across the pan leaves a trail that holds for a second. Fresh tomatoes hold more water than tinned, so they take longer.',
    },
    {
      q: 'Can you make shakshuka in the oven?',
      a: "Yes, for the eggs. Make the sauce on the hob in a pan that can go in the oven, add the eggs, then bake at 190°C (170°C fan) for 8 to 10 minutes, until the whites are just set. They keep cooking once they're out, so take them out early.",
    },
  ],
  'turkish-eggs': [
    {
      q: 'What is the difference between Turkish eggs and shakshuka?',
      a: 'Turkish eggs are poached in water and served on cool garlic yogurt with spiced butter. In [shakshuka](/recipes/shakshuka), the eggs cook in the tomato and pepper sauce itself. Mine has tomatoes too: slow-cooked with onions, and spooned over the yogurt.',
    },
    {
      q: 'Can you use Greek yogurt for Turkish eggs?',
      a: "Yes, a full-fat one works well. It's thicker than plain yogurt, so if it won't spread, stir in a teaspoon or two of water. Whichever you use, let it lose its fridge chill before the hot eggs go on.",
    },
    {
      q: 'How do you stop poached eggs falling apart?',
      a: 'Keep the water at a gentle simmer, because a hard boil tears the whites. Add a tablespoon of vinegar, crack each egg into a cup, and slide it in close to the water. Fresh eggs hold together best.',
    },
  ],
  'potato-corn-soup-grilled-cheese': [
    {
      q: 'Can you make corn chowder without cream or bacon?',
      a: "Yes, and this soup is very close to one. There's milk instead of cream, no bacon, and no flour either, because the mashed potatoes thicken it. If you want it richer, there's a version with cream in the variations.",
    },
    {
      q: 'Why is my potato soup gluey?',
      a: "The potatoes were worked too hard. Mash them by hand, 15 to 20 presses, and stop while you can still see pieces. A blender breaks up too much of the starch, and that's what turns it to glue.",
    },
    {
      q: 'How do you stop milk curdling in soup?',
      a: "Take the pot off the heat and let it stop bubbling before the milk goes in. If you're using lemon, stir it in before the milk, and don't let the soup boil again when you reheat it.",
    },
    {
      q: 'Why put mayonnaise on a grilled cheese?',
      a: 'It browns more evenly than butter and spreads straight from the jar without tearing the bread. It goes on the outside only. The inside gets garlic butter, which keeps the bread from going soft under the filling.',
    },
  ],
  'halal-full-english': [
    {
      q: 'What is in a halal full English breakfast?',
      a: "Turkey or halal beef rashers in place of pork bacon, with eggs, mushrooms, tomatoes, baked beans and toast. Mine has homemade hash browns too. Halal beef sausages or sujuk are extras, and there's no black pudding.",
    },
    {
      q: 'What order do you cook a full English in?',
      a: 'Start with whatever takes longest: sausages and hash browns, then the tomatoes, then the mushrooms and rashers. Those all wait in a low oven, at 100°C (80°C fan), while the beans warm. Eggs and toast go last.',
    },
    {
      q: 'Can you cook a full English in an air fryer?',
      a: "Part of it. The hash browns do best there: 20 to 25 minutes at 200°C, shaken every 5. I'd keep the tomatoes and any sausages in the oven and use a frying pan for the rest, because a crowded basket steams instead of browning.",
    },
  ],
  'beef-doner': [
    {
      q: 'Can you make a doner kebab at home without a spit?',
      a: 'Yes, in an ordinary oven. Roll seasoned beef mince out thin, roll it up inside baking paper and roast it for 20 minutes. It unrolls as thin sheets, which you slice into ribbons and crisp under the grill for 3 to 5 minutes.',
    },
    {
      q: 'What is doner meat made of?',
      a: "In the UK it's usually minced lamb or beef, seasoned and pressed into a big cone. In Turkey it's often stacked slices of meat instead. Mine is beef mince with onion juice, garlic, yogurt, harissa, cumin, coriander, paprika and oregano.",
    },
    {
      q: 'What is the difference between doner, shawarma and gyros?',
      a: 'All three are meat stacked on a turning spit and shaved off as it browns. Döner is Turkish, shawarma comes from the Levant and uses more warm spices, and [gyros](/recipes/chicken-gyros) is Greek, with oregano and tzatziki.',
    },
    {
      q: 'Can you reheat doner meat?',
      a: "Yes, once, until it's steaming hot all the way through. Use a hot, dry pan or the air fryer, because a microwave makes it soft. Homemade döner can go in the freezer too, and straight from there into the pan.",
    },
  ],
  'chicken-katsu': [
    {
      q: 'What is katsu curry sauce made of?',
      a: 'Onion, carrot, garlic and ginger, thickened with Japanese curry roux, which is a block of flour, fat and spices. Some blocks contain animal fat or meat extract, so look for a halal one. You can also make it with flour, curry powder and garam masala, and the amounts are in the variations.',
    },
    {
      q: 'Can you make chicken katsu in an air fryer?',
      a: "Yes, and it's how I usually make it. Toast the panko in a little oil first, because it barely browns in there on its own. Then cook at 200°C for 12 to 15 minutes, turning once, and spray both sides well.",
    },
    {
      q: 'Why does the breadcrumb fall off chicken katsu?',
      a: 'Usually the chicken was wet, or had too much flour on it. Pat it dry, shake off the extra flour and press the panko on firmly. Then leave the cutlets alone for 10 minutes before you cook them, and turn them only once.',
    },
    {
      q: 'What is the difference between katsu and schnitzel?',
      a: 'Mostly the crumb and what goes with it. Katsu is coated in big, flaky panko and served with curry or tonkatsu sauce. Schnitzel usually has a finer crumb, and comes with lemon or potatoes. I make a [Slovak one](/recipes/kuraci-rezen) too.',
    },
  ],
  'korean-smash-burger': [
    {
      q: 'How long do you cook a smash burger?',
      a: "About 3 to 4 minutes in all. Give the first side 2 to 2½ minutes, until the edges are deep brown and frilly, then flip and cook for 1 minute more. Check there's no pink left in the middle.",
    },
    {
      q: 'Do you need a burger press for smash burgers?',
      a: "No. A spatula or the base of a small saucepan does it, with a square of baking parchment between it and the beef. Lean on it for a slow count of ten, so the patty doesn't spring back.",
    },
    {
      q: 'Why do smash burgers stick to the pan?',
      a: "They're meant to, at first. That's the crust forming. Wait until the edges are deep brown, then scrape hard underneath with a stiff metal spatula so the crust comes up with the burger. If you flip too early, it stays behind in the pan.",
    },
    {
      q: 'What is a Korean burger?',
      a: 'A burger with Korean flavours, usually gochujang, kimchi or beef seasoned like bulgogi. Mine is a smash burger with kimchi, charred spring onions, gochujang mayo and a crisp round of mozzarella.',
    },
  ],
  'classic-lasagna': [
    {
      q: 'What can I use instead of béchamel in lasagna?',
      a: "You don't have to replace it. I just use mozzarella, between the layers and on top, and keep the tomato and beef sauce loose enough to cook the pasta. If you miss something creamy, ricotta is the usual swap.",
    },
    {
      q: 'Do you need to boil lasagna sheets first?',
      a: "Usually not. Most dried sheets go in as they are and soften in the sauce, which is why it can't be too dry. Check the packet, because some need a soak in hot water first.",
    },
    {
      q: 'Can you freeze lasagna?',
      a: "Yes, baked or unbaked, for up to 3 months. Let it cool, cover it tightly and freeze it. Defrost it overnight in the fridge, then put it in the oven until it's steaming hot in the middle.",
    },
    {
      q: 'Why is my lasagna watery?',
      a: "Either the sauce was too thin, the fresh mozzarella was wet, or it was cut too soon. Simmer the sauce until it's thick but still loose, pat fresh mozzarella dry, and let the lasagna rest for 10 minutes before you slice it.",
    },
  ],
  'sunday-roast-chicken': [
    {
      q: 'How long does a whole chicken take to roast?',
      a: "At 220°C (200°C fan), about 65 minutes for a 1.6kg chicken and 75 minutes for 1.8kg. In a cooler oven, 200°C (180°C fan), allow about 45 minutes per kilo plus 20 minutes. Either way, it's done when the thickest part of the thigh reads 74°C.",
    },
    {
      q: 'Can you roast chicken and potatoes at the same time?',
      a: 'Yes. The chicken goes in first, and the potatoes join it about 30 minutes later in their own tin, on the shelf above. When the chicken comes out to rest, turn the oven up and give them another 15 to 20 minutes.',
    },
    {
      q: 'How do you make gravy from roast chicken juices?',
      a: 'Leave about 2 tablespoons of fat in the tin with the juices, and stir in 2 tablespoons of flour over a medium heat. Add 500ml of hot stock a little at a time, let it bubble for 5 to 8 minutes, then strain it.',
    },
    {
      q: 'Should you cover a chicken with foil when roasting?',
      a: "Not while it roasts, because foil traps steam and the skin goes soft. If the top is getting too dark before the middle is cooked, lay a piece loosely over it. Once it's out, rest it under loose foil as well.",
    },
  ],
};
