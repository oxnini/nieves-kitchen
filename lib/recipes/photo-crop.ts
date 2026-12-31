import 'server-only';
import sharp from 'sharp';

/**
 * Where to centre a crop, as a fraction of the photo's height, for photos whose
 * main subject the automatic crop misses. A portrait photo loses most of its
 * height to a wide frame, and 'attention' goes for the most detailed area: on
 * Turkish Eggs that is the bread, not the eggs.
 *
 * Keyed by image path, not slug, so a replacement photo (always a new filename)
 * drops back to the automatic crop instead of inheriting a focus picked for the
 * old one.
 */
const FOCUS_Y: Record<string, number> = {
  '/recipes/turkish-eggs-hero.webp': 0.55,
};

/** A dish photo cut to exactly `size`, as a JPEG. */
export async function cropPhoto(source: Buffer, src: string, size: { width: number; height: number }): Promise<Buffer> {
  const focusY = FOCUS_Y[src];
  const { width = size.width, height = size.height } = await sharp(source).metadata();
  // Losing the sides: keep the middle, where the plate is. 'attention' goes for
  // the busiest spot and cuts the plate in half.
  const cutsSides = width / height > size.width / size.height;
  let image = sharp(source);
  if (focusY === undefined || cutsSides) {
    image = image.resize(size.width, size.height, { fit: 'cover', position: cutsSides ? 'centre' : 'attention' });
  } else {
    const scale = Math.max(size.width / width, size.height / height);
    const w = Math.round(width * scale);
    const h = Math.round(height * scale);
    const top = Math.round(focusY * h - size.height / 2);
    image = image.resize(w, h).extract({
      left: Math.round((w - size.width) / 2),
      top: Math.min(Math.max(top, 0), h - size.height),
      width: size.width,
      height: size.height,
    });
  }
  return image.jpeg({ quality: 82, mozjpeg: true }).toBuffer();
}
