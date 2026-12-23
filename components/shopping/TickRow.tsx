'use client';

import { X } from 'lucide-react';

/**
 * One line to buy. The whole row is the target: this is used one-handed, in
 * an aisle. The amount drops under the name when the two don't fit.
 */
export default function TickRow({
  id,
  label,
  amount,
  hint,
  ticked,
  onToggle,
  onRemove,
}: {
  id: string;
  label: string;
  amount?: string;
  hint?: string;
  ticked: boolean;
  onToggle: () => void;
  onRemove?: () => void;
}) {
  return (
    <li className="flex items-center border-b border-line break-inside-avoid">
      <label className="flex min-h-11 min-w-0 flex-1 cursor-pointer items-start gap-3 py-2 print:min-h-0 print:py-1">
        {/* 18px box centred on the first 24px line of text. */}
        <input
          id={id}
          type="checkbox"
          checked={ticked}
          onChange={onToggle}
          className="editorial-check mt-[5px]"
        />
        <span
          className={`flex min-w-0 flex-1 flex-wrap items-baseline justify-between gap-x-4 text-base ${
            ticked ? 'text-brown-medium line-through' : 'text-brown-dark'
          }`}
        >
          <span className="min-w-0 break-words">{label}</span>
          {amount && <span className="font-medium tabular-nums text-brown-medium">{amount}</span>}
          {hint && !ticked && (
            <span className="basis-full text-[13px] leading-snug text-brown-medium">{hint}</span>
          )}
        </span>
      </label>
      {onRemove && (
        <button
          type="button"
          onClick={onRemove}
          aria-label={`Remove ${label}`}
          className="ml-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-brown-medium hover:text-brown-dark focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-teal print:hidden"
        >
          <X size={16} aria-hidden="true" />
        </button>
      )}
    </li>
  );
}
