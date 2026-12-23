'use client';

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { animate, motion, useMotionValue, AnimatePresence } from 'framer-motion';
import { X, Maximize2 } from 'lucide-react';
import { ModalScrollContext } from './recipe/ModalScrollContext';
import { useScrollLock } from '@/hooks/useScrollLock';
import { useIsMobile } from '@/hooks/useIsMobile';
import { followOpening, readOpening } from './recipe/OpeningSheet';
import { useFocusTrap } from './passport/hooks/useFocusTrap';

const TRANSITION = {
  duration: 0.25,
  ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number],
};

const DESKTOP_VARIANTS = {
  initial: { opacity: 0, scale: 0.96 },
  animate: { opacity: 1, scale: 1 },
  exit:    { opacity: 0, scale: 0.96 },
};

const MOBILE_VARIANTS = {
  initial: { y: '100%' },
  animate: { y: 0 },
  exit:    { y: '100%' },
};

/** Drag distance, or fling speed, past which releasing dismisses the sheet. */
const DISMISS_DISTANCE_PX = 110;
const DISMISS_VELOCITY_PX_S = 700;

export default function RecipeModal({
  slug,
  children,
}: {
  slug: string;
  children: React.ReactNode;
}) {
  const router = useRouter();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const previousActiveRef = useRef<HTMLElement | null>(null);

  // Freezes the page behind the sheet and disables Chrome Android's
  // pull-to-refresh, which used to reload the route when you dragged the
  // backdrop.
  useScrollLock();

  // One dialog, chosen by viewport. Rendering a desktop card and a mobile
  // sheet side by side (one display:none) mounted the whole recipe twice and
  // left the shared refs (close button, scroll container) pointing at the
  // hidden twin, so on desktop focus never entered the dialog.
  const isMobile = useIsMobile();

  // A tap on a card has usually raised a stand-in already (OpeningSheet). It is
  // still on the page during this first render, so join its slide instead of
  // sliding up a second time. Join it by its clock, not its position: by the
  // time this sheet is painted the stand-in has moved on, and starting from
  // where it was made the sheet drop back and climb again.
  const [opening] = useState(readOpening);
  const backdropRef = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (!opening) return;
    const joined = [
      followOpening(dialogRef.current, opening.sheet),
      followOpening(backdropRef.current, opening.backdrop),
    ];
    return () => joined.forEach((a) => a?.cancel());
  }, [opening]);

  // Escape is handled below (it must close via the router), so the trap only
  // keeps Tab inside.
  useFocusTrap(dialogRef);

  function close() {
    // Modal lives in the @modal parallel slot; closing means popping the slot via
    // router.back(). If history has nothing to pop (e.g. opened in a fresh tab or
    // history was pruned), fall through to the catalog so the user stays on-site
    // with the recipe still reachable.
    if (typeof window !== 'undefined' && window.history.length <= 1) {
      router.push('/recipes');
    } else {
      router.back();
    }
  }

  // Capture the previously focused element on mount and restore on unmount.
  // Focus the close button on open.
  useEffect(() => {
    previousActiveRef.current = document.activeElement as HTMLElement | null;
    // preventScroll: the sheet may still be below the screen, and Safari would
    // scroll to bring the button into view.
    closeButtonRef.current?.focus({ preventScroll: true });
    return () => {
      const prev = previousActiveRef.current;
      if (prev && document.contains(prev)) {
        prev.focus({ preventScroll: true });
      } else {
        document.body.focus();
      }
    };
  }, []);

  // Escape key dismisses
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        e.preventDefault();
        close();
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Swipe-down-to-dismiss.
  //
  // Written by hand rather than with framer-motion's `drag` prop on purpose:
  // `drag="y"` stamps `touch-action: pan-x` onto the sheet, and touch-action is
  // intersected down the ancestor chain, so it would kill vertical scrolling in
  // the recipe content underneath. Driving a motion value from pointer events on
  // two small, deliberately non-scrolling surfaces — the grabber and the
  // backdrop — leaves the content's own scrolling untouched.
  const dragY = useMotionValue(0);
  const dragStartRef = useRef<{ y: number; t: number } | null>(null);
  const lastMoveRef = useRef<{ y: number; t: number } | null>(null);
  // Set once a gesture travels far enough to count as a drag. The backdrop also
  // closes on click, and without this a drag that springs back would be followed
  // by a click that closes anyway.
  const draggedRef = useRef(false);

  const onDragStart = useCallback((e: React.PointerEvent) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    const now = { y: e.clientY, t: e.timeStamp };
    dragStartRef.current = now;
    lastMoveRef.current = now;
    draggedRef.current = false;
    e.currentTarget.setPointerCapture(e.pointerId);
  }, []);

  const onDragMove = useCallback((e: React.PointerEvent) => {
    const start = dragStartRef.current;
    if (!start) return;
    const travelled = e.clientY - start.y;
    if (Math.abs(travelled) > 4) draggedRef.current = true;
    lastMoveRef.current = { y: e.clientY, t: e.timeStamp };
    // Downward only. Dragging up must not lift the sheet off the bottom edge.
    dragY.set(Math.max(0, travelled));
  }, [dragY]);

  const onDragEnd = useCallback((e: React.PointerEvent) => {
    const start = dragStartRef.current;
    if (!start) return;
    dragStartRef.current = null;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    const travelled = e.clientY - start.y;
    // Velocity over the last move only, so a slow drag that ends in a flick
    // still reads as a flick.
    const last = lastMoveRef.current;
    const dt = last ? e.timeStamp - last.t : 0;
    const velocity = dt > 0 ? ((e.clientY - last!.y) / dt) * 1000 : 0;

    if (travelled > DISMISS_DISTANCE_PX || (travelled > 24 && velocity > DISMISS_VELOCITY_PX_S)) {
      close();
      return;
    }
    animate(dragY, 0, { type: 'spring', stiffness: 420, damping: 36 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dragY]);

  const dragHandlers = {
    onPointerDown: onDragStart,
    onPointerMove: onDragMove,
    onPointerUp: onDragEnd,
    onPointerCancel: onDragEnd,
  };

  // While cook mode is on, the sheet's own expand / close pills and grabber
  // hide (`.recipe-sheet:has([data-cook-mode]) .recipe-sheet-chrome` in
  // globals.css), so the ribbon's labelled Exit is the only control up there
  // (audit C5). They come back on exit; Escape still exits, then closes.
  return (
    <ModalScrollContext.Provider value={scrollContainerRef}>
      <AnimatePresence>
        <motion.div
          key="backdrop"
          ref={backdropRef}
          initial={{ opacity: opening ? 1 : 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={TRANSITION}
          onClick={() => { if (!draggedRef.current) close(); }}
          aria-hidden="true"
          {...dragHandlers}
          // touch-action:none claims the vertical gesture for the sheet instead
          // of letting the browser treat it as a page pull.
          style={{ touchAction: 'none' }}
          // No blur on phones: it is redrawn on every frame of the slide.
          className="fixed inset-0 z-[60] bg-brown-dark/55 sm:backdrop-blur-sm"
        />

        {/* Desktop: centered card. The sheet opens on the recipe's title on
            paper; RecipeDetail gives its header extra top room (inModal) so the
            eyebrow clears the close/expand paper pills in the corner. */}
        {!isMobile && (
        <motion.div
          key="dialog-desktop"
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label="Recipe detail"
          variants={DESKTOP_VARIANTS}
          initial="initial"
          animate="animate"
          exit="exit"
          transition={TRANSITION}
          onClick={(e) => e.stopPropagation()}
          className="fixed inset-0 z-[70] flex items-center justify-center p-6 pointer-events-none"
        >
          <div className="recipe-sheet relative bg-parchment border border-brown-light/20 rounded-2xl shadow-2xl w-full max-w-[880px] max-h-[90dvh] overflow-hidden pointer-events-auto">
            <div
              ref={scrollContainerRef}
              className="max-h-[90dvh] overflow-y-auto scrollbar-quiet"
            >
              {children}
            </div>
            <div className="recipe-sheet-chrome absolute top-3 right-4 z-20 flex items-center gap-1.5">
              <ModalControls closeRef={closeButtonRef} slug={slug} onClose={close} />
            </div>
          </div>
        </motion.div>
        )}

        {/* Mobile: bottom sheet. The grabber and the close/expand controls sit
            over the top of the sheet, in the room RecipeDetail leaves above its
            eyebrow in the modal. */}
        {isMobile && (
        <motion.div
          key="dialog-mobile"
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label="Recipe detail"
          variants={MOBILE_VARIANTS}
          initial={opening ? 'animate' : 'initial'}
          animate="animate"
          exit="exit"
          transition={TRANSITION}
          onClick={(e) => e.stopPropagation()}
          className="fixed inset-x-0 bottom-0 z-[70]"
        >
          {/* Separate motion element from the one running the enter/exit
              variants, so the drag offset and the slide animation never fight
              over the same `y`. */}
          <motion.div
            style={{ y: dragY }}
            className="recipe-sheet group/sheet relative bg-parchment border-t border-brown-light/20 rounded-t-2xl shadow-2xl overflow-hidden"
          >
            <div
              ref={scrollContainerRef}
              className="max-h-[92dvh] overflow-y-auto scrollbar-quiet"
            >
              {children}
            </div>
            {/* Overlay line: the close/expand controls only. pointer-events pass
                through to the content except on the controls themselves. */}
            <div className="recipe-sheet-chrome absolute top-0 inset-x-0 z-20 flex items-center justify-end gap-2 px-3 pt-2.5 pb-3 pointer-events-none">
              <div className="flex items-center gap-1.5 shrink-0 pointer-events-auto">
                <ModalControls closeRef={closeButtonRef} slug={slug} onClose={close} />
              </div>
            </div>

            {/* Drag handle. The grabber used to be decoration: it looked
                draggable and did nothing. It is now the real handle, and it is
                positioned independently of the controls row so its hit area can
                be generous without shoving the controls around.

                The visible pill is 6px tall but the target is 144x44 — the whole
                top-centre band of the sheet — because on a device people grab
                near the line, not exactly on it. 144px keeps it clear of the
                controls at the right edge. While the recipe's jump bar is up
                it shrinks to the strip above the bar's links, or it would
                take their taps. */}
            <span
              {...dragHandlers}
              aria-hidden="true"
              style={{ touchAction: 'none' }}
              className="recipe-sheet-chrome absolute top-0 left-1/2 -translate-x-1/2 z-20 w-36 h-11 group-has-[[data-jump-bar]]/sheet:h-4 flex items-start justify-center pt-2 pointer-events-auto cursor-grab active:cursor-grabbing"
            >
              <span className="block h-1.5 w-11 rounded-full bg-brown-light/60" />
            </span>
          </motion.div>
        </motion.div>
        )}
      </AnimatePresence>
    </ModalScrollContext.Provider>
  );
}

// Close + open-full controls, styled as paper pills (surface fill, a hairline
// ring, ink icon). Overlays are paper, never glass: the sheet now opens on the
// title on paper, not on a photograph, so no scrim or blur is needed.
function ModalControls({
  closeRef,
  slug,
  onClose,
}: {
  closeRef: React.RefObject<HTMLButtonElement | null>;
  slug: string;
  onClose: () => void;
}) {
  return (
    <>
      <a
        href={`/recipes/${encodeURIComponent(slug)}`}
        title="Open full recipe"
        aria-label="Open full recipe"
        className="p-2 rounded-full bg-surface ring-1 ring-line text-brown-dark hover:bg-parchment-dark transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
      >
        <Maximize2 size={16} aria-hidden="true" />
      </a>
      <button
        ref={closeRef}
        onClick={onClose}
        aria-label="Close recipe"
        className="p-2 rounded-full bg-surface ring-1 ring-line text-brown-dark hover:bg-parchment-dark transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
      >
        <X size={16} aria-hidden="true" />
      </button>
    </>
  );
}
