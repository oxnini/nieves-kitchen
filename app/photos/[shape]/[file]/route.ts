import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { cropPhoto } from '@/lib/recipes/photo-crop';
import { SHAPES, type Shape } from '@/lib/recipes/photo-shapes';

/** Dish photos in the shapes Google asks for. All made at build time from the
    files in public/recipes, so a new photo needs nothing extra. */
export const dynamic = 'force-static';
export const dynamicParams = false;

const DIR = path.join(process.cwd(), 'public/recipes');

export async function generateStaticParams() {
  const photos = (await readdir(DIR)).filter((f) => /^[a-z0-9-]+\.webp$/.test(f));
  return Object.keys(SHAPES).flatMap((shape) => photos.map((f) => ({ shape, file: f.replace(/\.webp$/, '.jpg') })));
}

export async function GET(_: Request, { params }: { params: Promise<{ shape: string; file: string }> }) {
  const { shape, file } = await params;
  const photo = file.replace(/\.jpg$/, '.webp');
  const jpeg = await cropPhoto(await readFile(path.join(DIR, photo)), `/recipes/${photo}`, SHAPES[shape as Shape]);
  return new Response(new Uint8Array(jpeg), {
    headers: { 'Content-Type': 'image/jpeg', 'Cache-Control': 'public, max-age=86400' },
  });
}
