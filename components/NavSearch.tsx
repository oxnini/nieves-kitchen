'use client';

import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { X } from 'lucide-react';
import { useCountMiss } from '@/hooks/useCountMiss';
import { useRecipes } from '@/hooks/useRecipes';
import { formatMinutes } from '@/lib/recipes/format';
import { searchRecipes } from '@/lib/search/search';
import { SearchLoupe } from './NavIcons';
import RamadanSearchLink from './RamadanSearchLink';

/** What to offer before anything is typed. Each is a real search. */
const STARTERS = ['Quick', 'No meat', 'Spicy', 'Comforting', 'Breakfast', 'Something sweet'];
const SHOWN = 5;

/**
 * The navbar's search: dishes as you type, from any page. From `sm` it is a
 * field in the band; on phones the loupe opens the same field on its own row
 * under the band. Enter goes to the full list on /recipes.
 */
export default function NavSearch({ iconClass }: { iconClass: string }) {
  const { data: recipes = [] } = useRecipes();
  const router = useRouter();
  const pathname = usePathname();
  const listId = useId();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(-1);
  const rootRef = useRef<HTMLDivElement>(null);
  const fieldRef = useRef<HTMLInputElement>(null);
  const phoneFieldRef = useRef<HTMLInputElement>(null);
  const loupeRef = useRef<HTMLButtonElement>(null);

  const typed = query.trim();
  const result = useMemo(() => (typed ? searchRecipes(recipes, typed) : null), [recipes, typed]);
  // "No eggs" is never kept: what someone cannot eat is their own business.
  useCountMiss(typed, recipes.length > 0 && !!result && result.hits.length === 0 && !result.leftOut);
  const rows = useMemo(
    () => (result ? (result.hits.length ? result.hits : result.closest.map((recipe) => ({ recipe, why: null }))) : []).slice(0, SHOWN),
    [result],
  );

  const close = () => {
    setOpen(false);
    setQuery('');
    setActive(-1);
    fieldRef.current?.blur();
  };

  // Any navigation puts the search away.
  useEffect(() => {
    setOpen(false);
    setQuery('');
    setActive(-1);
  }, [pathname]);
  useEffect(() => setActive(-1), [typed]);

  useEffect(() => {
    if (!open) return;
    const outside = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', outside);
    return () => document.removeEventListener('pointerdown', outside);
  }, [open]);

  const listHref = (q: string) => `/recipes?q=${encodeURIComponent(q)}`;

  /* On a full recipe page a client navigation to another recipe would open the
     overlay on top of it, so that one step is a plain page load (as RecipeNav). */
  const onRecipePage = /^\/recipes\/./.test(pathname);
  const goToRecipe = (id: string) => {
    if (onRecipePage) window.location.assign(`/recipes/${id}`);
    else router.push(`/recipes/${id}`);
    close();
  };

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Escape') {
      e.stopPropagation();
      const phone = e.currentTarget === phoneFieldRef.current;
      close();
      if (phone) loupeRef.current?.focus();
    } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      if (rows.length === 0) return;
      e.preventDefault();
      const step = e.key === 'ArrowDown' ? 1 : -1;
      setActive((i) => (i === -1 && step === -1 ? rows.length - 1 : (i + step + rows.length) % rows.length));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (active >= 0 && rows[active]) goToRecipe(rows[active].recipe.id);
      else if (typed) {
        router.push(listHref(typed));
        close();
      }
    }
  }

  const field = (ref: React.RefObject<HTMLInputElement | null>, className: string) => (
    <input
      ref={ref}
      type="text"
      enterKeyHint="search"
      autoComplete="off"
      value={query}
      onChange={(e) => { setQuery(e.target.value); setOpen(true); }}
      onFocus={() => setOpen(true)}
      onKeyDown={onKeyDown}
      placeholder="Search recipes"
      role="combobox"
      aria-label="Search recipes"
      aria-expanded={open && rows.length > 0}
      aria-controls={listId}
      aria-autocomplete="list"
      aria-activedescendant={open && active >= 0 ? `${listId}-${active}` : undefined}
      className={className}
    />
  );

  const total = result?.hits.length ?? 0;

  return (
    <div
      ref={rootRef}
      className="flex items-center sm:relative sm:mr-2"
      onBlur={(e) => {
        // Tabbing out of the panel closes it; a click inside keeps it.
        if (e.relatedTarget && !rootRef.current?.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <div className="relative hidden sm:block">
        <SearchLoupe size={17} strokeWidth={1.5} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-brown-medium" />
        {field(fieldRef, `h-9 w-[210px] rounded-full pl-10 pr-3.5 font-body text-[14px] text-brown-dark placeholder:text-brown-medium ring-1 ring-line transition-shadow hover:ring-brown-light focus:outline-none focus:ring-2 focus:ring-teal ${open ? 'bg-surface' : 'bg-surface/60'}`)}
      </div>

      <button
        ref={loupeRef}
        type="button"
        aria-label={open ? 'Close search' : 'Search recipes'}
        aria-expanded={open}
        onClick={() => {
          if (open) close();
          else {
            // iOS opens the keyboard only for a focus inside the tap itself, so
            // the field has to be on screen before this handler ends.
            flushSync(() => setOpen(true));
            phoneFieldRef.current?.focus();
          }
        }}
        className={`${iconClass} sm:hidden`}
      >
        {open ? <X size={22} strokeWidth={1.5} aria-hidden="true" /> : <SearchLoupe size={22} strokeWidth={1.5} />}
      </button>

      <div
        hidden={!open}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-var(--nav-h))] overflow-y-auto border-t border-line bg-surface px-5 pb-5 pt-3 shadow-[0_24px_40px_-24px_rgba(0,0,0,0.45)] sm:inset-x-auto sm:right-0 sm:mt-2 sm:w-[380px] sm:rounded-[3px] sm:border-t-0 sm:px-4 sm:ring-1 sm:ring-line"
      >
        <div className="relative sm:hidden">
          <SearchLoupe size={18} strokeWidth={1.5} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-brown-medium" />
          {field(phoneFieldRef, 'h-12 w-full rounded-full bg-surface pl-11 pr-4 font-body text-base text-brown-dark placeholder:text-brown-medium ring-1 ring-line focus:outline-none focus:ring-2 focus:ring-teal')}
        </div>

        <p role="status" className={typed ? 'mt-3 text-[14px] text-brown-medium sm:mt-0' : 'sr-only'}>
          {!result
            ? ''
            : result.corrected && total > 0
              ? <>Showing results for <span className="font-semibold text-brown-dark">{result.corrected}</span></>
              : total > 0
                ? `${total} ${total === 1 ? 'recipe' : 'recipes'}`
                : rows.length > 0
                  ? `Nothing for “${typed}” yet. These come closest.`
                  : result.leftOut
                    ? `Search can’t leave out “${result.leftOut}” yet. Please check each recipe’s ingredients.`
                    : `Nothing for “${typed}” yet. Try an ingredient or a country.`}
        </p>

        <RamadanSearchLink query={typed} onClick={close} />

        <ul id={listId} role="listbox" aria-label="Recipes" className="mt-1">
          {rows.map(({ recipe, why }, i) => (
            <li
              key={recipe.id}
              id={`${listId}-${i}`}
              role="option"
              aria-selected={i === active}
              onPointerEnter={() => setActive(i)}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => goToRecipe(recipe.id)}
              className={`flex cursor-pointer items-center gap-3.5 border-b border-line py-2.5 last:border-b-0 ${i === active ? 'bg-parchment-dark' : ''}`}
            >
              <span className="relative h-12 w-[72px] shrink-0 overflow-hidden bg-parchment-dark">
                {recipe.image && <Image src={recipe.image} alt="" fill sizes="72px" className="object-cover" />}
              </span>
              <span className="min-w-0">
                <span className="block truncate font-heading text-[18px] leading-tight text-brown-dark">{recipe.name}</span>
                <span className="mt-0.5 block truncate text-[13px] text-brown-medium">
                  {[why ?? recipe.country, formatMinutes(recipe.time.total), recipe.difficulty].filter(Boolean).join(' · ')}
                </span>
              </span>
            </li>
          ))}
        </ul>

        {typed && total > SHOWN && (
          <Link href={listHref(typed)} onClick={close} className="mt-3 inline-flex min-h-11 items-center text-[15px] font-semibold text-teal underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal sm:min-h-8">
            See all {total}
          </Link>
        )}

        {!typed && (
          <div className="mt-4 sm:mt-0">
            <p className="text-[14px] text-brown-medium">What do you feel like?</p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {STARTERS.map((s) => (
                <Link key={s} href={listHref(s.toLowerCase())} onClick={close} className="inline-flex min-h-10 items-center rounded-full px-[15px] text-[14px] text-brown-dark shadow-[inset_0_0_0_1px_var(--color-line)] transition-shadow hover:shadow-[inset_0_0_0_1.5px_var(--color-brown-light)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal sm:min-h-8">
                  {s}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
