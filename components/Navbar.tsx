'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, ShoppingBasket, X } from 'lucide-react';

import { useFavorites } from '@/hooks/useFavorites';
import { useHideOnScroll } from '@/hooks/useHideOnScroll';
import { useJournalPrefetch } from '@/hooks/useJournalPrefetch';
import ThemeToggle from './ThemeToggle';
import { Ribbon } from './NavIcons';
import NavSearch from './NavSearch';
import ShoppingCount, { useShoppingCount } from './shopping/ShoppingCount';
import NavMenuDropdown from './NavMenuDropdown';
import { useToday } from './home/useToday';
import { isRamadanSeason } from '@/lib/ramadan-season';

/**
 * The lg+ inline nav only, in the configurator's order (spec §5). The mobile
 * menu (`NavMenuDropdown`) keeps its own list: the same set plus Home and
 * Saved.
 *
 * Home is absent on purpose: the wordmark to its left already links to `/`.
 * Saved is absent because it is a personal shelf, not an editorial
 * destination; it lives in the icon cluster as the bookmark ribbon with its count. The
 * halal promise lives in the footer. Journal is a plain text link now (the
 * passport-stamp icon left the nav) and keeps the journal asset prefetch.
 */
const LINKS = [
  { href: '/recipes', label: 'Recipes' },
  { href: '/ramadan', label: 'Ramadan' }, // in season only
  { href: '/atlas',   label: 'Atlas'   },
  { href: '/pantry',  label: 'Pantry'  },
  { href: '/journal', label: 'Journal' },
  { href: '/about',   label: 'About'   },
] as const;

/** The shared 36px hit area for the icons at the far end. No hover fill:
    the icons are drawn fine (1.5 stroke), like the type, not as buttons, so
    hover inks them terracotta instead. */
const ICON_BTN =
  'relative inline-flex items-center justify-center min-w-9 h-9 rounded-full text-brown-dark hover:text-terracotta transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal';

/** Icon size and stroke for the tools and the menu toggle (/dev/navbar). */
const ICON = { size: 22, strokeWidth: 1.5 } as const;

/** `builtAt`: when the server made this page, so the seasonal link matches its HTML. */
export default function Navbar({ builtAt }: { builtAt: number }) {
  const ramadan = isRamadanSeason(useToday(builtAt));
  const pathname = usePathname();
  const [favorites] = useFavorites();
  const favCount = favorites.size;
  const shoppingCount = useShoppingCount();
  const [menuOpen, setMenuOpen] = useState(false);
  const [focusWithin, setFocusWithin] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const journalPrefetch = useJournalPrefetch();

  // Hide the band while scrolling down; reveal on scroll-up. Keep it visible
  // whenever the mobile menu is open or *keyboard* focus is inside the nav, so
  // keyboard users can always tab back to it. We gate the focus reveal on
  // :focus-visible — a mouse click on a nav link also fires focus, and since the
  // nav is mounted once in the root layout that focus would otherwise stay
  // pinned across client navigation and stop the bar ever hiding.
  const scrolledAway = useHideOnScroll();
  const hidden = scrolledAway && !menuOpen && !focusWithin;

  // Over the home hero the band goes clear: no paper, hairline or blur, so
  // the painting runs up behind the nav (the hero's own mist keeps the links
  // readable). It turns back into the band once the hero has scrolled out
  // from under it, and whenever the mobile menu is open. Starts clear on the
  // home page so the first paint matches.
  // /recipes and /atlas have their own search box, so the navbar's would be
  // a second one on the same screen (spec §5, audit F12). Exact matches:
  // a recipe page, including the overlay over /recipes, keeps it.
  const hasOwnSearch = pathname === '/recipes' || pathname === '/atlas';

  const isHome = pathname === '/';
  const overHero = useOverHero(isHome);
  const clear = isHome && overHero && !menuOpen;

  // A light paper band: theme-aware `surface` + a hairline `line` shadow (not
  // a border, so it takes no layout space and the band stays 64px/80px), so
  // it reads as the same page as the content beneath it rather than a fixed
  // dark chrome strip. It follows the theme on purpose now — parchment by
  // day, the dark night-teal surface at night — using the same adaptive
  // tokens as the rest of the app instead of the old fixed cobalt/brass/cream
  // literals.

  return (
    <>
      <nav
        aria-label="Primary"
        onFocusCapture={(e) => {
          if (e.target instanceof Element && e.target.matches(':focus-visible')) {
            setFocusWithin(true);
          }
        }}
        onBlurCapture={() => setFocusWithin(false)}
        data-clear={clear ? 'true' : undefined}
        className={`fixed top-0 inset-x-0 z-50 transition-[transform,background-color,box-shadow] duration-300 ease-out motion-reduce:transition-none ${
          clear ? 'bg-transparent' : 'bg-surface shadow-[0_1px_0_var(--color-line)]'
        } ${hidden ? '-translate-y-full' : 'translate-y-0'}`}
        style={{ paddingTop: 'env(safe-area-inset-top)' }}
      >
        {/* The band stays full-bleed; its content sits in the configurator's
            centred container (max 1160px, 40px sides, 20px on phones). The
            inner row carries the band height (64px, 80px from sm up; tuned
            in /dev/navbar 2026-09-29, down from 88); the wrapper's top
            padding extends the band into the safe-area (notch) without
            squeezing it. */}
        <div className="mx-auto max-w-[1160px] px-5 sm:px-10 flex items-center gap-3.5 lg:gap-9 min-h-16 sm:min-h-20">
          {/* Brand wordmark */}
          <Link
            href="/"
            aria-label="Nieves's Kitchen, home"
            className="min-w-0 rounded-sm hover:opacity-90 transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
          >
            <span className="nav-wordmark block truncate font-heading font-[450] text-xl sm:text-[30px] text-brown-dark leading-none tracking-[0.005em]">
              Nieves&#39;s <span className="italic">Kitchen</span>
            </span>
          </Link>

          {/* Inline links (lg+), directly after the wordmark: Hanken small
              capitals, spaced, so they read as a running head under the
              serif wordmark rather than as body copy. The current page is
              terracotta, a step bolder, with a hairline under the word:
              colour alone would be too faint a cue (terracotta and the teal
              ink are about equally dark). The bold weight is reserved by an
              invisible copy in the same grid cell, so the word doesn't
              nudge its neighbours when it becomes active. */}
          <ul className="hidden lg:flex self-stretch items-stretch gap-7 max-[1179px]:data-[full]:gap-5" data-full={ramadan || undefined}>
            {LINKS.filter((l) => ramadan || l.href !== '/ramadan').map(({ href, label }) => {
              // No '/' entry, so a plain prefix test is enough (and correctly
              // marks Recipes active on /recipes/[slug]).
              const active = pathname.startsWith(href);
              return (
                // In season the narrowest bar has no room for all six: About is
                // in the footer too.
                <li key={href} className={`flex ${ramadan && href === '/about' ? 'max-[1179px]:hidden' : ''}`}>
                  <Link
                    href={href}
                    aria-current={active ? 'page' : undefined}
                    {...(href === '/journal' ? journalPrefetch : {})}
                    className={`relative flex items-center font-body text-[13px] uppercase tracking-[0.08em] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-teal ${
                      active ? 'text-terracotta' : 'text-brown-dark'
                    }`}
                  >
                    <span className="inline-grid">
                      <span className={`[grid-area:1/1] ${active ? 'font-[550]' : 'font-medium'}`}>{label}</span>
                      <span aria-hidden="true" className="[grid-area:1/1] invisible font-[550]">{label}</span>
                    </span>
                    {active && (
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-[calc(50%+10px)] h-px bg-terracotta"
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Tools at the far end: search, saved (with count), theme.
              From sm up search is a quiet rounded field, the same pill as the
              recipes search bar and filters; on phones it folds to the loupe
              so all three still fit beside the wordmark and the menu toggle
              at 390px. Left out where the page has its own search. */}
          <div className="ml-auto flex items-center gap-1">
            {!hasOwnSearch && <NavSearch iconClass={ICON_BTN} />}
            {/* Only once something is on it: an empty list is not worth an icon. */}
            {shoppingCount > 0 && (
              <Link
                href="/shopping"
                aria-label={`Shopping list, ${shoppingCount} on it`}
                aria-current={pathname === '/shopping' ? 'page' : undefined}
                title="Shopping list"
                className={ICON_BTN}
              >
                <ShoppingBasket {...ICON} aria-hidden="true" className={pathname === '/shopping' ? 'text-terracotta' : ''} />
                <ShoppingCount />
              </Link>
            )}
            <Link
              href="/saved"
              aria-label={
                favCount > 0
                  ? `Saved recipes, ${favCount} saved`
                  : 'Saved recipes'
              }
              aria-current={pathname.startsWith('/saved') ? 'page' : undefined}
              title="Saved recipes"
              /* The narrowest phones have room for the name and four icons;
                 Saved is in the menu there too, with its count. */
              className={`${ICON_BTN} ${shoppingCount > 0 ? 'max-[389px]:hidden' : ''}`}
            >
              <Ribbon
                {...ICON}
                className={pathname.startsWith('/saved') ? 'fill-terracotta text-terracotta' : ''}
              />
              {/* Count badge. Its text is `parchment`, not `cream`: at night
                  terracotta turns light, and the dark night paper is what
                  reads on it. */}
              {favCount > 0 && (
                <span
                  aria-hidden="true"
                  className="absolute right-0 top-0.5 flex h-[15px] min-w-[15px] items-center justify-center rounded-full bg-terracotta px-1 font-body text-[10px] font-semibold leading-none text-parchment tabular-nums"
                >
                  {favCount > 99 ? '99+' : favCount}
                </span>
              )}
            </Link>
            <ThemeToggle onPod />
          </div>

          {/* Mobile / tablet: menu toggle (☰ ↔ ✕), below lg only. It sits
              last, as in the configurator's left layout at phone width
              (`.menu { order: 3 }`), which also keeps NavMenuDropdown's
              top-right anchoring true. */}
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMenuOpen(v => !v)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-haspopup="menu"
            aria-expanded={menuOpen}
            className={`lg:hidden -ml-3 ${ICON_BTN}`}
          >
            {menuOpen ? (
              <X {...ICON} aria-hidden="true" />
            ) : (
              <Menu {...ICON} aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      <NavMenuDropdown
        open={menuOpen}
        ramadan={ramadan}
        onClose={() => setMenuOpen(false)}
        triggerRef={menuButtonRef}
      />
    </>
  );
}

/** True while the home hero (`[data-hero]`) still runs under the navbar. */
function useOverHero(active: boolean) {
  const [over, setOver] = useState(active);
  useEffect(() => {
    if (!active) { setOver(false); return; }
    const nav = document.querySelector<HTMLElement>('nav[aria-label="Primary"]');
    const update = () => {
      const hero = document.querySelector('[data-hero]');
      const navH = nav?.offsetHeight ?? 80;
      setOver(!!hero && hero.getBoundingClientRect().bottom > navH + 1);
    };
    update();
    // On a client navigation to '/', the hero can mount a frame after this.
    const raf = requestAnimationFrame(update);
    // At most once a frame: phones send several scroll events in one.
    let frame = 0;
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(() => { frame = 0; update(); });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [active]);
  return over;
}
