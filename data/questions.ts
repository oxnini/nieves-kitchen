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
      a: "Yes, if you dry it first. Cook it with a little less water than usual, spread it on a tray for 10 minutes, then chill it uncovered for at least 1 hour. Straight from the pan it's too soft and wet, so it steams and clumps.",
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
};
