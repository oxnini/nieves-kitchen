// npm run recipes:search -- <slug>   is this recipe ready to be found?
// npm run recipes:search             one line per recipe, a report only
import { QUESTIONS } from '../data/questions';
import { WAITING } from '../data/questions-waiting';
import { cookNext, COOK_NEXT } from '../lib/cook-next';
import { recipeDescription, recipeTitle, TITLE_MAX } from '../lib/seo';
import { catalogue } from '../tests/catalogue';

const all = catalogue();
const wanted = process.argv.slice(2);
for (const s of wanted) if (!all.some((r) => r.id === s)) { console.error(`✗ no such recipe: ${s}`); process.exitCode = 1; }

for (const r of all.filter((x) => !wanted.length || wanted.includes(x.id))) {
  const title = recipeTitle(r);
  const from = all.filter((o) => o.id !== r.id && cookNext(all, o.id).some((p) => p.recipe.id === r.id)).map((o) => o.id);
  const questions = QUESTIONS[r.id] ?? [];
  const todo = [
    title.length > TITLE_MAX && `title is ${title.length} characters, over ${TITLE_MAX}: shorten it in data/search-names.ts`,
    !r.image && 'no photo of our own yet',
    !(r.id in QUESTIONS) && 'no questions answered (data/questions.ts)',
    !COOK_NEXT[r.id] && 'no hand-written links to other dishes (lib/cook-next.ts)',
    from.length < 2 && `only ${from.length} dish links here (lib/cook-next.ts)`,
  ].filter(Boolean);
  console.log(`${todo.length ? '○' : '✓'} ${r.id}${wanted.length ? '' : `: ${todo.length} to do`}`);
  if (!wanted.length) continue;
  console.log(`    Google title: ${title}\n    Google text:  ${recipeDescription(r)}\n    Linked from:  ${from.join(', ') || 'nowhere'}`);
  for (const { q } of questions) console.log(`    Answers:      ${q}`);
  for (const t of todo) console.log(`    To do:        ${t}`);
}

if (!wanted.length) {
  console.log(`\nQuestions done: ${Object.keys(QUESTIONS).length} of ${all.length}. Still to do, in order:`);
  WAITING.filter((b) => b.slugs.length).forEach((b, i) => console.log(`  ${i + 1}. ${b.batch}: ${b.slugs.join(', ')}`));
}
