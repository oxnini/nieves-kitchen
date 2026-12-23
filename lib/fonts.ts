import localFont from 'next/font/local';

/**
 * The passport cancellation face (CancellationMark): it needs a real bold
 * weight, and Cutive Mono only ships at 400, so the date/title read at small
 * sizes. Loaded only by the layouts whose pages draw cancellations
 * (app/journal, app/dev), not the root layout, so other pages don't download
 * it (audit F21, spec §4.1). Apply `stampCancel.variable` to a wrapper there.
 */
export const stampCancel = localFont({
  src: [
    { path: '../app/fonts/courier-prime.woff2', weight: '400', style: 'normal' },
    { path: '../app/fonts/courier-prime-bold.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-stamp-cancel',
  display: 'swap',
  adjustFontFallback: false,
});
