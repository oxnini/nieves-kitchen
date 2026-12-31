import Link from 'next/link';
import { pageMeta } from '@/lib/seo';
import { CONTACT_EMAIL } from '@/lib/site';

export const metadata = pageMeta('/contact', 'Contact', 'Write to Nieves about a recipe, a halal question, or anything that looks wrong on the site.');

const link = 'text-teal underline decoration-teal/30 underline-offset-2 hover:decoration-teal/60 transition-colors';

const REASONS = [
  { title: 'A recipe went wrong', body: 'Tell me which one, what happened, and anything you changed. A photo helps.' },
  { title: 'A halal question', body: <>If an ingredient or a source looks wrong, I want to know. <Link href="/promise" className={link}>The halal promise</Link> explains how I check them.</> },
  { title: 'Something you wrote', body: <>To have a comment changed or taken down, send me the recipe and the name you used. <Link href="/privacy" className={link}>The privacy page</Link> says what the site keeps.</> },
  { title: 'A dish you wish was here', body: 'Send it over. I am always looking for the next thing to cook.' },
];

export default function ContactPage() {
  return (
    <div className="max-w-5xl mx-auto px-6 sm:px-10 lg:px-16 pt-6 pb-14 sm:pt-10 sm:pb-20">
      <header className="mb-8 sm:mb-10 max-w-3xl">
        <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-normal text-brown-dark tracking-tight leading-[1.1]">
          Write to me
        </h1>
      </header>
      <div className="max-w-[65ch] text-base sm:text-lg leading-relaxed text-brown-dark">
        <p>I&apos;m Nieves, and I run this site myself. The best way to reach me is by email.</p>
        <p className="mt-6">
          <a href={`mailto:${CONTACT_EMAIL}`} className={`font-heading text-2xl sm:text-3xl break-words ${link}`}>
            {CONTACT_EMAIL}
          </a>
        </p>
        <dl className="mt-12 border-t border-line">
          {REASONS.map(({ title, body }) => (
            <div key={title} className="border-b border-line py-5">
              <dt className="font-heading text-xl text-brown-dark">{title}</dt>
              <dd className="mt-1 text-base">{body}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
