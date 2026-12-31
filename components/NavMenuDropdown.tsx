'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BadgeCheck, Home, Map, Moon, BookOpen, NotebookPen, Info, ShoppingBasket, Wheat } from 'lucide-react';

import { useFavorites } from '@/hooks/useFavorites';
import { Ribbon } from './NavIcons';

// Mirrors the navbar's set (spec §5), plus Home and Saved, which the lg+
// bar carries as the wordmark and the ribbon icon. Journal is a notebook,
// not a bookmark, so it can't be mistaken for the Saved ribbon.
const LINKS = [
  { href: '/',          label: 'Home',      icon: Home       },
  { href: '/recipes',   label: 'Recipes',   icon: BookOpen   },
  { href: '/ramadan',   label: 'Ramadan',   icon: Moon       }, // in season only
  { href: '/atlas',     label: 'Atlas',     icon: Map        },
  { href: '/pantry',    label: 'Pantry',    icon: Wheat      },
  { href: '/journal',   label: 'Journal',   icon: NotebookPen },
  { href: '/saved',     label: 'Saved',     icon: Ribbon     },
  { href: '/shopping',  label: 'Shopping list', icon: ShoppingBasket },
  { href: '/promise',   label: 'The halal promise', icon: BadgeCheck },
  { href: '/about',     label: 'About',     icon: Info       },
] as const;

interface Props {
  open: boolean;
  onClose: () => void;
  /** Show the seasonal Ramadan row. */
  ramadan: boolean;
  /** The trigger button — used to ignore its own clicks for outside-click detection and to return focus on close. */
  triggerRef: React.RefObject<HTMLElement | null>;
}

export default function NavMenuDropdown({ open, onClose, ramadan, triggerRef }: Props) {
  const pathname = usePathname();
  const [favorites] = useFavorites();
  const favCount = favorites.size;

  const firstRowRef = useRef<HTMLAnchorElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  // Tracks whether the menu was open on the previous render, so the
  // close-branch below only fires on a real open→closed transition — not on
  // mount, where `open` also starts false and would otherwise steal focus
  // onto the trigger on every page load.
  const wasOpenRef = useRef(false);

  // Focus first row on open; return focus to trigger only when we're closing
  // (i.e. the menu was actually open a moment ago), never on initial mount.
  useEffect(() => {
    if (open) {
      wasOpenRef.current = true;
      const id = requestAnimationFrame(() => firstRowRef.current?.focus());
      return () => cancelAnimationFrame(id);
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false;
      triggerRef.current?.focus();
    }
  }, [open, triggerRef]);

  // Escape closes; basic focus trap (Tab cycles within card)
  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== 'Tab' || !cardRef.current) return;
      const focusables = cardRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])'
      );
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  // Outside pointerdown closes (ignoring the trigger so its toggle handler isn't double-fired)
  useEffect(() => {
    if (!open) return;
    function onPointerDown(e: PointerEvent) {
      const target = e.target as Node | null;
      if (!target) return;
      if (cardRef.current?.contains(target)) return;
      if (triggerRef.current?.contains(target)) return;
      onClose();
    }
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [open, onClose, triggerRef]);

  return (
    <div
      ref={cardRef}
      role="menu"
      aria-label="Site navigation"
      aria-hidden={!open}
      // Anchored just below the paper nav band: 64px tall on mobile,
      // 80px from sm up (the menu only shows below lg), plus a 6px gap and the
      // safe-area inset the band extends into. Right edge tracks the toggle,
      // which is last in the row (20px / 40px container padding).
      style={{ transformOrigin: 'top right' }}
      className={`fixed right-3 sm:right-8 top-[calc(env(safe-area-inset-top)+70px)] sm:top-[calc(env(safe-area-inset-top)+86px)] z-[55] w-56 rounded-2xl bg-parchment border border-brown-light/30 shadow-[0_4px_12px_rgba(0,0,0,0.10)] p-1 transition-[opacity,transform] duration-150 ease-out motion-reduce:transition-none ${
        open
          ? 'opacity-100 scale-100 pointer-events-auto'
          : 'opacity-0 scale-95 pointer-events-none'
      }`}
    >
      <ul>
        {LINKS.filter((l) => ramadan || l.href !== '/ramadan').map(({ href, label, icon: Icon }, i) => {
          const isActive = href === '/' ? pathname === '/' : pathname.startsWith(href);
          return (
            <li key={href}>
              <Link
                ref={i === 0 ? firstRowRef : undefined}
                href={href}
                // The closed menu is on screen (transparent), so without this
                // every page on the site loads behind the one being read.
                prefetch={open ? null : false}
                onClick={onClose}
                role="menuitem"
                aria-current={isActive ? 'page' : undefined}
                tabIndex={open ? 0 : -1}
                className={`flex items-center gap-2.5 min-h-[40px] px-2.5 rounded-lg transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta ${
                  isActive
                    ? 'bg-brown-light/10 text-brown-dark'
                    : 'text-brown-medium hover:bg-brown-light/5 hover:text-brown-dark'
                }`}
              >
                <Icon
                  size={18}
                  strokeWidth={1.6}
                  className={`shrink-0 transition-colors ${isActive ? 'text-terracotta' : ''}`}
                  aria-hidden="true"
                />
                <span className={`flex-1 text-sm ${isActive ? 'font-semibold' : 'font-medium'}`}>
                  {label}
                </span>
                {href === '/saved' && favCount > 0 && (
                  <span
                    aria-label={`${favCount} saved`}
                    className="text-sm font-semibold text-terracotta nums-tabular"
                  >
                    {favCount > 99 ? '99+' : favCount}
                  </span>
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
