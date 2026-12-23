'use client';

import { useEffect, useId, useRef } from 'react';
import { X } from 'lucide-react';

/** When the browser blocks copying: the text itself, already selected, so the
    cook can copy it by hand instead of the button failing quietly. */
export default function CopyFallback({ text, onClose }: { text: string; onClose: () => void }) {
  const id = useId();
  const ref = useRef<HTMLTextAreaElement>(null);
  useEffect(() => {
    ref.current?.focus();
    ref.current?.select();
  }, [text]);

  return (
    <div className="mt-3 rounded-[3px] bg-surface p-3 ring-1 ring-line print:hidden">
      <div className="flex items-start justify-between gap-3">
        <label htmlFor={id} className="pt-1 text-[14px] leading-snug text-brown-dark">
          Your browser blocked copying. Select this and copy it yourself.
        </label>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="-mr-2 -mt-2 grid h-11 w-11 shrink-0 place-items-center rounded-full text-brown-medium hover:text-brown-dark focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-teal"
        >
          <X size={18} aria-hidden="true" />
        </button>
      </div>
      <textarea
        ref={ref}
        id={id}
        readOnly
        value={text}
        rows={text.includes('\n') ? 6 : 2}
        onFocus={(e) => e.currentTarget.select()}
        className="mt-1 block w-full resize-none break-all rounded-[3px] bg-parchment p-2 text-[16px] leading-snug text-brown-dark ring-1 ring-line focus-visible:outline-2 focus-visible:outline-teal"
      />
    </div>
  );
}
