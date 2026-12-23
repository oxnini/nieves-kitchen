// The authored recipe files as `Recipe[]`, so tests run on the real catalogue
// without a network or a database.
import { readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import type { Recipe } from '../lib/types';
import type { RecipeInput } from '../data/recipes/_types';

const DIR = resolve(__dirname, '../data/recipes');

export function catalogue(): Recipe[] {
  return readdirSync(DIR)
    .filter((f) => f.endsWith('.ts') && !f.startsWith('_') && f !== 'index.ts')
    .sort()
    .map((f) => {
      const r = require(resolve(DIR, f)).default as RecipeInput;
      return {
        ...r,
        id: f.replace(/\.ts$/, ''),
        name: r.title,
        country: r.country ?? null,
        region: r.region ?? null,
        coordinates: r.coordinates ?? null,
        influences: r.influences ?? (r.country ? [r.country] : []),
        isSunnah: r.isSunnah ?? false,
        featuredIngredients: r.featuredIngredients ?? [],
        createdAt: '2026-01-01T00:00:00Z',
        isFusion: r.isFusion ?? false,
        image: r.image ?? '',
        yieldText: r.yield,
        isVegetarian: r.isVegetarian ?? false,
        isVegan: r.isVegan ?? false,
        isGlutenFree: r.isGlutenFree ?? false,
        isDairyFree: r.isDairyFree ?? false,
        instructions: r.steps,
      } as unknown as Recipe;
    });
}
