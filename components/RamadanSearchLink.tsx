import Link from 'next/link';
import { asksAboutRamadan } from '@/lib/ramadan-season';

/** Above the results of a search for Ramadan, iftar or suhoor: the page made for it. */
export default function RamadanSearchLink({ query, className = '', onClick }: { query: string; className?: string; onClick?: () => void }) {
  if (!asksAboutRamadan(query)) return null;
  return (
    <p className={`font-body text-[15px] text-brown-dark ${className}`}>
      <Link
        href="/ramadan"
        onClick={onClick}
        className="inline-flex min-h-11 items-center font-semibold text-teal underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal sm:min-h-8"
      >
        See the Ramadan page
      </Link>
    </p>
  );
}
