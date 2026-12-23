'use client';

import { useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { Printer, Send } from 'lucide-react';
import { Button, Eyebrow } from '@/components/courtyard';
import ListedRecipes from '@/components/shopping/ListedRecipes';
import TickRow from '@/components/shopping/TickRow';
import { useRecipes } from '@/hooks/useRecipes';
import { isHidden, isTicked, shoppingStore, useShoppingList } from '@/hooks/useShoppingList';
import { useUnitPref } from '@/hooks/useUnitPref';
import { buildShoppingList, lineAmount, listAsText, type ShoppingLine } from '@/lib/shopping';

const TEXT_BUTTON =
  'inline-flex min-h-11 sm:min-h-8 items-center gap-1.5 rounded text-sm text-teal hover:text-teal/70 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta';

/** Paper and ink on paper, whatever the room: the theme-stable tokens. */
const PRINT_CSS = `@page { margin: 14mm; }
@media print {
  nav[aria-label="Primary"], footer { display: none !important; }
  #main { padding-top: 0 !important; }
  html, html[data-theme="sepia"] {
    --color-parchment: var(--color-cream);
    --color-surface: var(--color-cream);
    --color-brown-dark: var(--color-ink);
    --color-brown-medium: var(--color-olive);
  }
}`;

/** "for Chicken Gyros", "for all 3 recipes", "for 5 recipes" */
function whoFor(line: ShoppingLine, listed: number): string | undefined {
  const n = line.recipes.length;
  if (listed < 2) return undefined;
  if (n === listed) return n === 2 ? 'for both recipes' : `for all ${n} recipes`;
  return n > 3 ? `for ${n} recipes` : `for ${line.recipes.map((r) => r.name).join(', ')}`;
}

/**
 * The shopping list (findability plan, task 6). Worked out from the recipes
 * on it each time, so a new servings count or a corrected recipe is simply
 * right. No progress count: it is a list, not a task to finish.
 */
export default function ShoppingPage() {
  const list = useShoppingList();
  const { data: catalogue, isError, refetch } = useRecipes();
  const { unit } = useUnitPref();
  const [message, setMessage] = useState('');
  const [undoable, setUndoable] = useState(false);
  const undoRef = useRef<HTMLButtonElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const lastTicked = useRef<string | null>(null);

  const listed = useMemo(
    () => list.recipes.flatMap((r) => {
      const recipe = catalogue?.find((c) => c.id === r.slug);
      return recipe ? [{ recipe, servings: r.servings }] : [];
    }),
    [list.recipes, catalogue],
  );
  const groups = useMemo(() => buildShoppingList(list.recipes, catalogue ?? []), [list.recipes, catalogue]);

  const slugsOf = (l: ShoppingLine) => l.recipes.map((r) => r.slug);
  const ticked = (l: ShoppingLine) => isTicked(list, l.key, slugsOf(l));
  const shown = groups
    .map((g) => {
      const lines = g.lines.filter((l) => !isHidden(list, l.key, slugsOf(l)));
      // Ticked lines sink, so what is left to find stays together at the top.
      return { ...g, lines: [...lines.filter((l) => !ticked(l)), ...lines.filter(ticked)] };
    })
    .filter((g) => g.lines.length > 0);
  const ownShown = list.own.filter((o) => !o.hidden);
  const own = [...ownShown.filter((o) => !o.ticked), ...ownShown.filter((o) => o.ticked)];

  const anyTicked = own.some((o) => o.ticked) || shown.some((g) => g.lines.some(ticked));
  const anyHidden = ownShown.length < list.own.length
    || shown.reduce((n, g) => n + g.lines.length, 0) < groups.reduce((n, g) => n + g.lines.length, 0);
  const waiting = !list.ready || (list.recipes.length > 0 && !catalogue && !isError);
  const failed = isError && !catalogue && list.recipes.length > 0;
  const empty = !waiting && !failed && listed.length === 0 && list.own.length === 0;

  // A ticked row moves, and a moved checkbox drops keyboard focus.
  useEffect(() => {
    const id = lastTicked.current;
    lastTicked.current = null;
    if (id && document.activeElement === document.body) document.getElementById(id)?.focus({ preventScroll: true });
  }, [list]);

  useEffect(() => { if (undoable) undoRef.current?.focus(); }, [undoable]);

  function clearList() {
    shoppingStore.clear();
    setMessage('');
    setUndoable(true);
  }

  async function send() {
    const text = [
      'Shopping list',
      listed.length > 0 ? `For ${listed.map((l) => `${l.recipe.name} (serves ${l.servings})`).join(', ')}` : '',
      listAsText(
        shown.map((g) => ({ ...g, lines: g.lines.filter((l) => !ticked(l)) })),
        own.filter((o) => !o.ticked).map((o) => o.text),
        unit,
      ),
    ].filter(Boolean).join('\n\n');
    setMessage('');
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share({ title: 'Shopping list', text });
        return;
      } catch (e) {
        // They closed the share sheet: nothing to say.
        if (e instanceof DOMException && e.name === 'AbortError') return;
      }
    }
    try {
      await navigator.clipboard.writeText(text);
      setMessage('List copied. Paste it into a message to yourself.');
    } catch {
      setMessage('This browser would not share or copy the list. Printing it still works.');
    }
  }

  let lead = 'Nothing on it yet.';
  if (waiting) lead = 'Everything for the next few cooks, in one place.';
  else if (listed.length > 0) lead = `Everything for ${listed.length === 1 ? 'one recipe' : `${listed.length} recipes`}, in one place.`;
  else if (!empty) lead = 'Everything to pick up, in one place.';

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-8 pt-5 pb-10 sm:pt-7 sm:pb-14 print:p-0">
      <style>{PRINT_CSS}</style>
      <header className="mb-8 max-w-3xl print:mb-4">
        <Eyebrow tone="terracotta" className="print:hidden">For the shops &middot; Nieves&#39;s Kitchen</Eyebrow>
        <h1
          ref={headingRef}
          tabIndex={-1}
          className="mt-2.5 font-heading text-4xl sm:text-5xl lg:text-6xl font-normal text-brown-dark tracking-tight leading-[1.05] outline-none print:text-3xl"
        >
          Shopping list
        </h1>
        <p className="mt-2.5 text-brown-medium text-base sm:text-lg italic leading-relaxed print:hidden">{lead}</p>
        {list.ready && !empty && (
          <p className="mt-1 text-sm text-brown-medium print:hidden">
            {list.kept
              ? 'Kept on this device.'
              : 'This browser is not keeping the list, so it lasts until you close the page. Send it to your phone to be safe.'}
          </p>
        )}
      </header>

      {undoable && (
        <p role="status" className="mb-6 flex flex-wrap items-center gap-x-3 text-base text-brown-dark print:hidden">
          List cleared.
          <button
            ref={undoRef}
            type="button"
            onClick={() => { shoppingStore.undoClear(); setUndoable(false); headingRef.current?.focus(); }}
            className={`${TEXT_BUTTON} underline underline-offset-4`}
          >
            Undo
          </button>
        </p>
      )}

      {waiting ? (
        <div className="grid gap-10 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-14" aria-busy="true">
          <Placeholder rows={2} />
          <Placeholder rows={6} />
        </div>
      ) : empty ? (
        <div className="py-12 text-center sm:py-16">
          <p className="mx-auto mb-5 max-w-md font-heading text-xl leading-snug text-brown-dark">
            Pick a dish you fancy, tap &ldquo;Add to shopping list&rdquo;, and everything you need to buy gathers here.
          </p>
          <Button variant="primary" href="/recipes">Browse recipes</Button>
          <div className="mx-auto mt-10 max-w-sm text-left">
            <AddOwn />
          </div>
        </div>
      ) : (
        <div className="grid gap-10 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-14 print:block">
          <div className="min-w-0">
            {listed.length > 0 && (
              <section aria-labelledby="listed-heading">
                <SectionHeading id="listed-heading">Cooking</SectionHeading>
                <ListedRecipes
                  listed={listed}
                  onRemove={(slug) => { shoppingStore.remove(slug); headingRef.current?.focus({ preventScroll: true }); }}
                />
              </section>
            )}
            <div className={`print:hidden ${listed.length > 0 ? 'mt-6' : ''}`}>
              <AddOwn />
            </div>
          </div>

          <div className="min-w-0 print:mt-4">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1 print:hidden">
              <button type="button" onClick={send} className={TEXT_BUTTON}>
                <Send size={16} aria-hidden="true" />
                Send to my phone
              </button>
              <button type="button" onClick={() => window.print()} className={TEXT_BUTTON}>
                <Printer size={16} aria-hidden="true" />
                Print
              </button>
              {anyTicked && (
                <button type="button" onClick={() => shoppingStore.clearTicked()} className={TEXT_BUTTON}>
                  Clear ticked
                </button>
              )}
              {anyHidden && (
                <button type="button" onClick={() => shoppingStore.showCleared()} className={TEXT_BUTTON}>
                  Show cleared
                </button>
              )}
              <button type="button" onClick={clearList} className={`${TEXT_BUTTON} sm:ml-auto`}>
                Clear list
              </button>
            </div>
            <p role="status" className="text-sm text-brown-dark print:hidden">{message}</p>

            {failed && (
              <div className="py-10">
                <p className="mb-2 font-heading text-xl text-brown-dark">The recipes did not load</p>
                <p className="mb-5 text-base text-brown-medium">Your list is safe on this device. It needs the recipes to work out what to buy.</p>
                <Button variant="primary" onClick={() => refetch()}>Try again</Button>
              </div>
            )}

            <div className="print:columns-2 print:gap-8">
              {own.length > 0 && (
                <Group id="own" title="Your own items">
                  {own.map((o) => (
                    <TickRow
                      key={o.id}
                      id={`own-${o.id}`}
                      label={o.text}
                      ticked={!!o.ticked}
                      onToggle={() => { lastTicked.current = `own-${o.id}`; shoppingStore.toggleOwn(o.id); }}
                      onRemove={() => { shoppingStore.removeOwn(o.id); headingRef.current?.focus({ preventScroll: true }); }}
                    />
                  ))}
                </Group>
              )}
              {shown.map((g) => (
                <Group key={g.aisle} id={g.aisle.replace(/\W+/g, '-')} title={g.aisle}>
                  {g.lines.map((l) => {
                    const id = `line-${l.key.replace(/\W+/g, '-')}`;
                    return (
                      <TickRow
                        key={l.key}
                        id={id}
                        label={`${l.label}${l.optional ? ' (optional)' : ''}`}
                        amount={lineAmount(l, unit)}
                        hint={whoFor(l, listed.length)}
                        ticked={ticked(l)}
                        onToggle={() => { lastTicked.current = id; shoppingStore.toggleLine(l.key, slugsOf(l)); }}
                      />
                    );
                  })}
                </Group>
              ))}
              {anyHidden && shown.length === 0 && own.length === 0 && (
                <p className="py-10 font-heading text-xl text-brown-dark">That is everything. Enjoy the cooking.</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function SectionHeading({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h2 id={id} className="mb-2 font-heading text-[22px] font-normal leading-snug text-brown-dark print:text-lg print:break-after-avoid">
      {children}
    </h2>
  );
}

function Group({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={`group-${id}`} className="mt-7 print:mt-4">
      <SectionHeading id={`group-${id}`}>{title}</SectionHeading>
      <ul className="border-t border-brown-dark">{children}</ul>
    </section>
  );
}

/** 16px text: anything smaller makes iOS zoom the page on focus. */
function AddOwn() {
  const [text, setText] = useState('');
  function submit(e: FormEvent) {
    e.preventDefault();
    shoppingStore.addOwn(text);
    setText('');
  }
  return (
    <form onSubmit={submit}>
      <label htmlFor="own-item" className="mb-1.5 block text-sm text-brown-dark">Add something of your own</label>
      <div className="flex gap-2">
        <input
          id="own-item"
          value={text}
          onChange={(e) => setText(e.target.value)}
          maxLength={120}
          autoComplete="off"
          enterKeyHint="done"
          placeholder="Kitchen roll"
          className="h-11 min-w-0 flex-1 rounded-full bg-surface px-4 text-base text-brown-dark ring-1 ring-inset ring-line placeholder:text-brown-medium focus:outline-2 focus:outline-offset-2 focus:outline-teal"
        />
        <Button type="submit" variant="secondary" className="h-11">Add</Button>
      </div>
    </form>
  );
}

function Placeholder({ rows }: { rows: number }) {
  return (
    <div className="animate-pulse motion-reduce:animate-none">
      <div className="mb-3 h-5 w-32 rounded bg-parchment-dark" />
      <div className="border-t border-brown-dark">
        {Array.from({ length: rows }, (_, i) => (
          <div key={i} className="flex h-12 items-center border-b border-line">
            <div className="h-4 w-2/3 rounded bg-parchment-dark" />
          </div>
        ))}
      </div>
    </div>
  );
}
