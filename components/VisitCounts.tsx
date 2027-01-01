'use client';

import { useEffect } from 'react';
import { Analytics } from '@vercel/analytics/next';
import { countingOff } from '@/lib/count';

/** Anonymous visit counts, with no cookies. Opening any page with ?count=off
    once leaves that browser out; ?count=on puts it back. */
export default function VisitCounts() {
  useEffect(() => { countingOff(); }, []);
  return <Analytics beforeSend={(event) => (countingOff() ? null : event)} />;
}
