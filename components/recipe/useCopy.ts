'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

/** Copies text; false when the browser refuses (no permission, or no
    clipboard at all on an insecure address). */
async function writeClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

/**
 * Copy with an honest answer: `copied` is true for two seconds after it
 * worked, and `blocked` holds the text when it did not, for CopyFallback to
 * show so it can be copied by hand.
 */
export function useCopy() {
  const [copied, setCopied] = useState(false);
  const [blocked, setBlocked] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  const copy = useCallback(async (text: string) => {
    const ok = await writeClipboard(text);
    setCopied(ok);
    setBlocked(ok ? null : text);
    if (timer.current) clearTimeout(timer.current);
    if (ok) timer.current = setTimeout(() => setCopied(false), 2000);
  }, []);
  const dismiss = useCallback(() => setBlocked(null), []);

  return { copied, blocked, copy, dismiss };
}
