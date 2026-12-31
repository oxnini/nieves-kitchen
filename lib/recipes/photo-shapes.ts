/* The three shapes Google asks for of every dish, cut from its photo at
   build time by app/photos/[shape]/[file]/route.ts. */

export const SHAPES = {
  '16x9': { width: 1200, height: 675 },
  '4x3': { width: 1200, height: 900 },
  '1x1': { width: 1000, height: 1000 },
} as const;

export type Shape = keyof typeof SHAPES;

const LOCAL = /^\/recipes\/([a-z0-9-]+)\.webp$/;

/** Site paths of a dish photo in each shape. One from elsewhere is given as it is. */
export function photoShapes(src: string): string[] {
  const name = LOCAL.exec(src)?.[1];
  if (!name) return src ? [src] : [];
  return Object.keys(SHAPES).map((shape) => `/photos/${shape}/${name}.jpg`);
}
