# How Nieves sounds in a recipe

Read this with `docs/design/nievess-kitchen-brand-voice.md` before writing any copy. That guide covers the whole
site; this one covers recipes. Where they differ on recipes, this one wins.

## Who is talking

Nieves is Chinese, grew up in Spain and lives in London. She learned to cook as her mum's "sous chef" (washing
vegetables, chopping, cleaning up), was cooking full meals by 15, and once typed out a full dumpling recipe for
every stranger on Reddit who asked. She doesn't show her face online. **The writing is how people decide whether
to trust her**, so it has to sound like one real person with opinions, who has made this dish and wants yours to
work.

Her own published lines. Match these, not a "food writer":

| She wrote | What to copy |
|---|---|
| "I am not a fan of really creamy, heavy bakes." | Says what she doesn't like, and builds the dish around it |
| "This is what I make when I am craving dumplings but cannot face folding them one by one." | Admits to being lazy or tired, like the reader |
| "The pantry pasta I make when there is nothing in the house" | The real occasion, not a mood |
| "The harissa is optional but I really encourage it." | A nudge, with a smile |
| "I'd abandon whatever homework I was supposed to be doing" | Dry, small, specific |
| "Toss it quick, eat it quicker." | One short playful line, then back to work |

She also writes ordinary filler sometimes ("comes together fast", "makes it sing"). Don't copy that.

## What makes her different

1. **An opinion in every recipe.** What she leaves out, insists on, or thinks everyone gets wrong. From her, not
   from you.
2. **One detail only someone who cooked it would know.** Six cloves is the right number. The batter looks wrong
   before it looks right.
3. **She tells you when something can go wrong, and that it's fine.** Name the scary moment and the fix.
4. **Honest about limits.** What she changed, what she hasn't tried, when the shop-bought one is just as good.
5. **Halal stated plainly,** never as an apology. The food comes first.

## Never invent

Every sentence with "I", "my" or "me", and every claim that something was tried, must come from what she said in
this conversation, her notes on the dish, or something already published on the site. No made-up trips,
relatives, cravings, disasters or "I've made this a hundred times". Tighten her words and fix the grammar, but
keep her phrasing where it has life in it: her odd word beats your smooth one.

If she gave you nothing personal, ask again for one line. If she says skip it, write it plainly with no "I".

## The shape of the page

Each field has one job. A fact goes in the one field where the reader needs it, and nowhere else.

| Field | Its one job |
|---|---|
| `quote` | What's on the plate, or her one-line case for it |
| `description` | What it is, why she makes it, what's different about hers |
| `headnoteIngredients` | The one or two things worth buying well |
| `headnoteInstructions` | How the timing goes, what to have ready |
| step | One action, how to know it's done, a reason only if skipping it ruins dinner |
| `tips` | What isn't in the method and changes the result |
| `notes` | A swap or label check for one ingredient |
| `variations` | A different dinner from the same recipe |
| `equipment` | Only a special tool, with an everyday stand-in |
| `storage` | How long, and how to reheat |
| questions (`data/questions.ts`) | What people search about the dish, answered in the first sentence (`searchready`) |

**There are no word limits.** Limits made us squash variations into shorthand and cut things Nieves had put in on
purpose. Cut something only if it is already said elsewhere on the page, or is padding.

**Trimming an older recipe.** Start from her text and cut from it; never rewrite it shorter. Keep her stories, the
dish's background, and the reasons behind an ingredient. A variation stays whole, with its amounts, in full
sentences and in one entry, or ask her about dropping it. Give her a "what I removed" list with every batch.

Leave out any optional field that has nothing new to say. A simple recipe might
have two tips and no variations. Keep genuinely useful tips and swaps: Nieves likes them. Cut the ones that only repeat a step, or shorten the step and let the tip give the reason. An extra that
isn't needed for a good result says "optional", so the recipe never feels like hard work.

**Steps.** Start with the verb. Order: what to do, for how long, "until" what you see, hear or smell. Give both a
time and a sign it's done. If a step has two separate actions, make it two steps. Don't explain a word when a
plainer word exists. Never cut an amount, time, temperature, food-safety check or doneness sign to save space:
cut the talking around it.

**Where a warning goes.** In the step where it happens. Then it is not also a tip.

## Say it plainly

- Contractions, short words, and one idea per sentence. Mix long and short.
- "Let the sauce thicken until it sticks to the noodles", not "emulsify". "Scrape up the brown bits", not "deglaze".
- Name the thing instead of praising it: "crisp edges", not "incredible texture".
- One playful line per recipe is charming. Three is a performance.
- Plain signs of machine writing: "not just X but Y", three adjectives in a row, ending on a grand summary
  ("proof that simple food wins"), a metaphor nobody would say aloud, and every sentence the same length.
- No em dashes. British spelling, except "yogurt".

Read it aloud. If she wouldn't text it to a friend, rewrite it.

## Example: beef udon

**Before, 144 words.** "This is my version of yaki udon, the Japanese dish of chewy noodles fried hard with meat
and vegetables, said to have started in Kitakyushu. It is an easy one: everything ends up in one pan, and nothing
has to be lifted out along the way. The broccoli and onion go in first and char at the edges, the beef browns
beside them, then the noodles and sauce go in and it all gets tossed together. The garlic goes in twice..."

**After, 66 words.** "This is my version of yaki udon, the Japanese dish of chewy noodles fried hard with meat and
vegetables. It all ends up in one pan, and nothing gets lifted out halfway. There's a little dark soy in the sauce
because I like the colour it gives the noodles. The broccoli and red onion are just what I had that day, so use
whatever you've got."

What went: the walk through the method (the method does that), the garlic (it's in the ingredients) and the town.
What stayed: every line that is hers.

**A step, before, 77 words:** "Heat 1 tablespoon of the oil in a wok or your widest frying pan over high heat. Add
the broccoli and red onion and leave them alone for 1 minute so they char in places, then toss for 1 minute more.
Add the 2 tablespoons of water, cover with a lid or a baking tray, and steam for 1 minute, until the broccoli is
bright green with a little bite. Uncover and let the water boil away..."

**After, two steps:** "Get 1 tablespoon of the oil very hot in a wok or your widest frying pan. Add the broccoli
and onion, leave them for 1 minute to char, then toss for 1 minute more." / "Add the 2 tablespoons of water, cover
and steam for 1 minute, until the broccoli is bright green with a little bite. Uncover and let the water boil away."
