import { Star } from 'lucide-react';

/** Five small stars, `value` of them filled. Decorative: say the number in
    words beside it. */
export default function Stars({ value, size = 16 }: { value: number; size?: number }) {
  return (
    <span aria-hidden className="inline-flex gap-0.5 text-turmeric">
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} size={size} strokeWidth={1.5} fill={n <= Math.round(value) ? 'currentColor' : 'none'} />
      ))}
    </span>
  );
}
