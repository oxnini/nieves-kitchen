---
name: searchready
description: Use when a cooked dish or an existing recipe page on nieves-kitchen should be found in Google or by AI assistants, or when deciding which questions, tips, name or links a recipe page needs. Triggered by `/searchready <dish>`, "what do people ask about X", "optimise this recipe for Google", "answer questions on the page", "why doesn't this recipe rank". Also a step inside `writerecipe` and `addcooked`.
---

# searchready

Finds what people really ask about a dish, and answers the few that Nieves can answer from having cooked it.

**Core principle: her experience is the ranking advantage.** Google and AI assistants already have a hundred copies
of the common answer. They have one Nieves. An answer she has nothing to add to is left out, however often it is
searched.

| Thing | Where |
|---|---|
| Answers on the page | `data/questions.ts` |
| Name shown in Google, when it differs from the page's | `data/search-names.ts` |
| Links to other dishes | `COOK_NEXT` in `lib/cook-next.ts` |
| Voice, and never inventing | `.claude/skills/writerecipe/voice.md` |
| Where a page stands now | the `sitecheck` skill (positions are private: never write them in this repo) |

## 1. Collect

All at once, without sub-agents:

- `npm run recipes:asked -- "<dish>" "<main ingredient or technique>"`: Google's own suggestions.
- Chrome: `https://www.google.com/search?q=<dish>&hl=en&gl=uk`. Read **People also ask**, **People also search for**,
  and what the AI Overview says and cites. Close the tab after. If Google asks for a check, leave it and go on.
- Page already live: its searches in Search Console (`sitecheck` has the address). A question it already ranks for
  comes first.
- Reader comments on two big recipes for the dish (Exa; `writerecipe` phase 3 has done this if you came from there).
  Look for what went wrong, and what they swapped.

## 2. Choose three to five

Merge different wordings of one question. Keep a question only if all three are true:

1. It is about cooking, buying, serving or keeping **this** dish. Not "is it healthy", not "near me".
2. The answer is in her notes or recipe, or she can give it in a line, or it is a plain fact from a good source.
3. The page does not already answer it where a reader would look.

First: what goes wrong ("why is my halloumi not browning"), then "can I" (no wok, fresh rice, oven), then what to
serve. Three good ones beat five. None is a fine answer for a simple dish.

**A good question she hasn't answered goes to her**, in the same one message as the other questions: "People ask
whether you need a wok. What do you use?" Two at most.

## 3. Put each answer in one place

| The answer is | It goes in |
|---|---|
| Needed while cooking | the step |
| A swap or label check for one ingredient | `notes` |
| How long it keeps, freezing, reheating | `storage` |
| A different dinner | `variations` |
| Why something goes wrong, can I, what with | `data/questions.ts` |

**Leave her tips alone by default.** Delete one only when the answer says everything in it, every reason and side detail
included, and check that line by line against the old tip. If one detail doesn't fit the answer, the tip stays and the
answer covers something else. Show her each tip you move beside the answer that replaces it. An answer may
repeat a time or temperature from the method, because its reader came from a search. It may not repeat a tip or note.

## 4. Write

- **Question:** the words people type, as a sentence. "Why is my halloumi not browning?"
- **Answer:** the first sentence answers it alone, with the number in it ("Yes, if you dry it first."). Then why, or
  what she does. Two to four sentences, 30 to 70 words.
- Anything with "I" comes from her. Anything she hasn't tried says so or is left out.
- Food safety comes from the Food Standards Agency or the NHS, never a blog. If Nieves does it differently, give the
  advice as the advice and hers as hers, and never print hers as the rule. Halal as in `voice.md`, no rulings.
- Link to another dish only when it really helps: `[congee](/recipes/congee)`.

**Name.** What would someone type who doesn't know the dish? Add an English name for a foreign one, and make sure
the introduction uses those words too. Say what is different if it is true and searched ("without Béchamel"). Under
60 characters. "Halal" and "Recipe" are added by `recipeTitle`.

**Links.** Two or three pairs in `COOK_NEXT`, in both directions, each with a true reason. Every dish needs at least
two others pointing to it.

**Photo.** One of her own. Google shows recipes with pictures, so no photo is the biggest gap on this list.

## 5. Check, show, publish

1. `npm run recipes:search -- <slug>` shows what Google will show and what is missing.
2. `npm run recipes:copy -- <slug>`, `npm run typecheck` and `npm test`.
3. `git diff origin/main -- data/recipes | grep '^-'` prints every line taken out of a recipe. For each tip or note in
   it, point to where each of its details now lives. Anything with no new home goes back before you publish. An empty
   list is the normal result.
4. Show Nieves the questions and answers in full, which tips moved, which lines are from a source and not from
   cooking, and the Google name. Wait for a yes. Coming from `writerecipe` or `addcooked`, this is part of their one
   message.
5. After the yes: code goes live with the push; a changed recipe file also needs `npm run seed:recipes`.
6. Offer to ask Google to read the page again: Search Console, URL inspection, Request indexing.

Look again with `sitecheck` after four weeks. Sooner says nothing.

## Which older recipe next

`/searchready next` means the first batch in `data/questions-waiting.ts` (`npm run recipes:search` prints what is
left). Do the whole batch in one go and send **one** message: for each dish the Google name, the questions and answers,
the tips that move, and any question only Nieves can answer. After the yes, publish, take the dishes off the list, and
say which batch is next. Nothing worth answering for a dish? Give it `[]` in `data/questions.ts`, and say so.

Move a dish up if `sitecheck` shows it at position 5 to 20 for a question. A page past 30 for a famous dish name is
not won by editing it.

## What does not help, so don't do it

Checked January 2027, in Google's own guide to AI search and studies of which pages AI assistants cite.

| Tempting | Why not |
|---|---|
| A page for every question | Google treats it as spam. One good recipe page |
| FAQ markup or an `llms.txt` file | Google doesn't use them for this |
| A questions block for its own sake | Made no difference in the studies. A paragraph that really answers the question did |
| Repeating the search words | Reads badly, and Google says not to |
| Long introductions | Length had little or no effect |
| Invented tests, ratings or mentions | Breaks the one thing readers have to trust |
| Promising her a position | Nobody can. Ratings and links from other sites decide the famous dishes |

## Example

"egg fried rice without day old rice", "can you make egg fried rice with fresh rice":

> **Can you make egg fried rice with fresh rice?**
> Yes, if you dry it first. Cook it with a little less water than usual, spread it on a tray for 10 minutes, then
> chill it uncovered for at least 1 hour. Straight from the pan it's too soft and wet, so it steams and clumps.

The old tip also said a night in the fridge firms and dries the grains. The answer above lost that, so it had to be put
back. Either the answer carries the whole tip, or the tip stays.
