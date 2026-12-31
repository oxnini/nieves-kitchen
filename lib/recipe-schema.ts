import { z } from 'zod';
import type { FlavorProfile, Ingredient, IngredientGroup, Nutrition, RecipeImage, StepGroup } from './types';

/* ─────────────────────────────────────────────────────────────────────────── *
 * Zod validators for Supabase rows
 *
 * Defines runtime parsers that mirror `DbRecipe`. Used at the Supabase
 * boundary (`getRecipe`, `getCatalogue`) so a malformed
 * jsonb cell can't crash a page.
 *
 * Kept out of lib/types.ts so that no page sends zod to the browser: rows are
 * checked on the server (and by the seed script), never in client code.
 *
 * `passthrough()` on objects accepts unknown extra keys (forwards
 * compatibility with new columns). Lists drop invalid rows; single-row
 * fetches return `null` on parse failure.
 * ─────────────────────────────────────────────────────────────────────────── */

const IngredientSchema: z.ZodType<Ingredient> = z.object({
  name: z.string(),
  amount: z.number(),
  unit: z.string(),
  metricAmount: z.number().optional(),
  metricUnit: z.string().optional(),
  note: z.number().int().positive().optional(),
});

const IngredientGroupSchema: z.ZodType<IngredientGroup> = z.object({
  heading: z.string().optional(),
  items: z.array(IngredientSchema),
});

const RecipeImageSchema: z.ZodType<RecipeImage> = z.object({
  url: z.string(),
  caption: z.string().optional(),
  width: z.number(),
  height: z.number(),
});

const StepGroupSchema: z.ZodType<StepGroup> = z.object({
  heading: z.string().optional(),
  headnote: z.string().optional(),
  items: z.array(z.string()),
});

const NutritionSchema: z.ZodType<Nutrition> = z.object({
  calories: z.number(),
  protein: z.number(),
  carbs: z.number(),
  fat: z.number(),
});

const FlavorProfileSchema: z.ZodType<FlavorProfile> = z.object({
  sweet: z.number(),
  salty: z.number(),
  sour: z.number(),
  bitter: z.number(),
  umami: z.number(),
  spicy: z.number(),
});

const CulinaryRegionSchema = z.enum([
  'Western Europe',
  'Eastern Europe',
  'East Asia',
  'Southeast Asia',
  'South Asia',
  'Middle East',
  'North Africa',
  'Sub-Saharan Africa',
  'North America',
  'South America',
  'Oceania',
]);

const CoordinatesSchema = z.object({
  lat: z.number(),
  lng: z.number(),
});

/** Full row from `public.recipes`. */
export const DbRecipeSchema = z.object({
  id: z.string(),
  slug: z.string(),
  title: z.string(),
  country: z.string().nullable(),
  region: CulinaryRegionSchema.nullable(),
  description: z.string().nullable(),
  attribution: z.string().nullable(),
  ingredients: z.array(IngredientGroupSchema),
  steps: z.array(StepGroupSchema),
  tags: z.array(z.string()),
  // `image_url` is nullable at the DB level (schema.sql:12). Consumers see
  // `Recipe.image: string` via the empty-string fallback in `dbToRecipe`.
  image_url: z.string().nullable(),
  // Optional + nullable so a row predating the `images` column still parses
  // (the key is simply absent until the migration adds it).
  images: z.array(RecipeImageSchema).nullable().optional(),
  time_active: z.number(),
  time_total: z.number(),
  time_resting: z.number().nullable(),
  yield: z.string().nullable(),
  equipment: z.array(z.string()).nullable(),
  is_vegetarian: z.boolean(),
  is_vegan: z.boolean(),
  is_gluten_free: z.boolean(),
  is_dairy_free: z.boolean(),
  servings: z.number(),
  difficulty: z.enum(['Easy', 'Medium', 'Hard']),
  category: z.enum(['main', 'breakfast', 'dessert', 'drink', 'side']),
  coordinates: CoordinatesSchema.nullable(),
  is_fusion: z.boolean(),
  // Optional + nullable so rows predating the influences migration still parse.
  influences: z.array(z.string()).nullable().optional(),
  is_sunnah: z.boolean().nullable().optional(),
  featured_ingredients: z.array(z.string()).nullable().optional(),
  inspired_by: z.array(z.string()).nullable(),
  quote: z.string(),
  nutrition: NutritionSchema,
  flavor_profile: FlavorProfileSchema,
  headnote_ingredients: z.string().nullable(),
  headnote_instructions: z.string().nullable(),
  tips: z.array(z.string()).nullable(),
  notes: z.array(z.string()).nullable().optional(),
  substitutions: z.array(z.string()).nullable(),
  variations: z.array(z.string()).nullable(),
  storage: z.string().nullable(),
  dropcap: z.boolean(),
  created_at: z.string(),
});
