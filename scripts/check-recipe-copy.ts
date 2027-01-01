// npm run recipes:copy -- <slug | path.ts> [...]   details for those recipes, exit 1 on any issue
// npm run recipes:copy                             one line per recipe, a report only
import { existsSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { QUESTIONS } from '../data/questions';
import { checkCopy, words } from './lib/copy-check';
import type { RecipeInput } from '../data/recipes/_types';

const DIR = resolve(process.cwd(), 'data/recipes');
const load = async (file: string) => (await import(pathToFileURL(file).href)).default as RecipeInput;

async function main() {
  const args = process.argv.slice(2);
  const files = args.length
    ? args.map((a) => (a.endsWith('.ts') ? resolve(a) : resolve(DIR, `${a}.ts`)))
    : readdirSync(DIR).filter((f) => f.endsWith('.ts') && !f.startsWith('_')).sort().map((f) => resolve(DIR, f));
  let failed = false;
  for (const file of files) {
    if (!existsSync(file)) {
      console.error(`✗ no such recipe: ${file}`);
      failed = true;
      continue;
    }
    const r = await load(file);
    const method = words(r.steps.flatMap((g) => g.items).join(' '));
    const name = file.split('/').pop()!.replace(/\.ts$/, '');
    const issues = checkCopy(r, QUESTIONS[name]);
    console.log(`${issues.length ? '✗' : '✓'} ${name}: ${issues.length} issue(s), method ${method} words`);
    if (args.length) for (const i of issues) console.log(`    ${i.rule.padEnd(7)} ${i.where}: ${i.detail}`);
    if (issues.length) failed = true;
  }
  if (args.length && failed) process.exit(1);
}
main();
