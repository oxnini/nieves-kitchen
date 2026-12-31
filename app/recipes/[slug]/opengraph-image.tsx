import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { getRecipe } from '@/lib/recipes/get';
import { recipeSlugs } from '@/lib/recipes/page-data';
import { cropPhoto } from '@/lib/recipes/photo-crop';

/**
 * The share image for a recipe link: the dish photo, cropped to 1200x630 and
 * re-encoded as JPEG. No text on the photo (paper carries text, not photos);
 * the chat app prints the title and quote beside it.
 *
 * Re-encoded because the photos are WebP, which some link previewers still
 * skip, and which next/og's renderer cannot read. Local photos are read from
 * public/ (traced into this function via outputFileTracingIncludes in
 * next.config.ts); stock photos are fetched. Anything that fails falls back to
 * the site's name card rather than a blank one.
 */
export const size = { width: 1200, height: 630 };
export const contentType = 'image/jpeg';
export const alt = "A dish from Nieves's Kitchen";

/** Drawn ahead and kept on the CDN, like the page itself: chat apps give a
    preview only a moment to load, and drawing one per request was too slow. */
export const revalidate = 300; // = CATALOGUE_REVALIDATE (must be a literal)
export const generateStaticParams = recipeSlugs;

/** The name card every other page shares. A dish with no photo yet would
    otherwise be an unnamed painting. */
const NAME_CARD = path.join(process.cwd(), 'app/opengraph-image.jpg');

async function load(src: string): Promise<Buffer> {
  if (/^https?:\/\//.test(src)) {
    const res = await fetch(src);
    if (!res.ok) throw new Error(`${res.status} for ${src}`);
    return Buffer.from(await res.arrayBuffer());
  }
  return readFile(path.join(process.cwd(), 'public', src));
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }> | { slug: string };
}) {
  const { slug } = await params;
  const data = await getRecipe(slug);

  const src = data?.image_url;
  const nameCard = async () =>
    new Response(new Uint8Array(await readFile(NAME_CARD)), { headers: { 'Content-Type': contentType } });
  if (!src) return nameCard();
  let source: Buffer;
  try {
    source = await load(src);
  } catch (err) {
    console.error('[opengraph-image]', slug, err);
    return nameCard();
  }

  const jpeg = await cropPhoto(source, src, size);

  return new Response(new Uint8Array(jpeg), {
    headers: { 'Content-Type': contentType },
  });
}
