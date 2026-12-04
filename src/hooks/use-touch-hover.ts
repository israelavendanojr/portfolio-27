import { useEffect, useRef, type PointerEvent, type RefObject } from "react";
import { HOLD } from "@/lib/motion";

type Target = { at: (el: Element | null) => void; clear: () => void };

/** Every mounted touch-hover root, so a held finger acts like one cursor across all of them (the hero name's two
 * lines, the tagline, …): whichever root is under the finger gets `at`, and the one it left gets `clear`. */
const targets = new Map<HTMLElement, Target>();

/** The one finger currently acting as a cursor, and the root it is over (if any). */
let finger: { id: number; x: number; y: number; held: boolean; timer: number; over: Target | null } | null = null;

function ownerOf(el: Element | null) {
  for (let n = el; n; n = n.parentElement) {
    const t = targets.get(n as HTMLElement);
    if (t) return t;
  }
  return null;
}

function point(x: number, y: number) {
  if (!finger) return;
  const el = document.elementFromPoint(x, y);
  const owner = ownerOf(el);
  if (finger.over && finger.over !== owner) finger.over.clear();
  finger.over = owner;
  owner?.at(el);
}

function release() {
  if (!finger) return;
  window.clearTimeout(finger.timer);
  finger.over?.clear();
  finger = null;
}

/** Press-and-hold on touch behaves like a mouse hover: `at` gets the element under the finger as soon as it lands and
 * as it moves, and `clear` runs when the finger leaves this root or lifts (the mouse leaving). A finger that travels
 * more than HOLD.slop before HOLD.after is a scroll: the effect clears and the page scrolls as usual. Once held, the
 * page stops scrolling so the finger can roam in any direction, across every touch-hover root. A touch pointer stays
 * captured by the element it landed on, so targets are found by position. Returns the pointer handlers for the root
 * and whether a finger is down anywhere (sweeps stop for it). */
export function useTouchHover(
  ref: RefObject<HTMLElement | null>,
  at: (el: Element | null) => void,
  clear: () => void,
) {
  const latest = useRef({ at, clear });
  latest.current = { at, clear };

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const target: Target = { at: (el) => latest.current.at(el), clear: () => latest.current.clear() };
    targets.set(root, target);
    // Non-passive, on the element itself: a touch's moves always go to where it started, and the browser only
    // honours preventDefault from a listener it knew about when the touch began.
    const block = (e: TouchEvent) => {
      if (finger?.held && e.cancelable) e.preventDefault();
    };
    const menu = (e: Event) => {
      if (finger) e.preventDefault();
    };
    root.addEventListener("touchmove", block, { passive: false });
    root.addEventListener("contextmenu", menu);
    return () => {
      targets.delete(root);
      if (finger?.over === target) finger.over = null;
      root.removeEventListener("touchmove", block);
      root.removeEventListener("contextmenu", menu);
    };
  }, [ref]);

  const handlers = {
    onPointerDown: (e: PointerEvent<HTMLElement>) => {
      if (e.pointerType === "mouse") return;
      release();
      const f = { id: e.pointerId, x: e.clientX, y: e.clientY, held: false, timer: 0, over: null };
      f.timer = window.setTimeout(() => (f.held = true), HOLD.after * 1000);
      finger = f;
      point(e.clientX, e.clientY);
    },
    onPointerMove: (e: PointerEvent<HTMLElement>) => {
      if (!finger || e.pointerId !== finger.id) return;
      if (!finger.held && Math.hypot(e.clientX - finger.x, e.clientY - finger.y) > HOLD.slop) return release();
      point(e.clientX, e.clientY);
    },
    onPointerUp: (e: PointerEvent<HTMLElement>) => {
      if (finger?.id === e.pointerId) release();
    },
    onPointerCancel: (e: PointerEvent<HTMLElement>) => {
      if (finger?.id === e.pointerId) release();
    },
  };
  return { handlers, touching: () => finger !== null };
}

/** On touch-only devices (which never see the hover), plays an effect once: when `ref` is mostly in view, waits
 * `delay` seconds, then calls `run(0)`, `run(1)`, … every `step` seconds until `run` returns false. */
export function useTouchSweep(
  ref: RefObject<HTMLElement | null>,
  delay: number | undefined,
  step: number,
  run: (i: number) => boolean,
) {
  const runRef = useRef(run);
  runRef.current = run;
  useEffect(() => {
    const root = ref.current;
    if (delay === undefined || !root) return;
    if (!window.matchMedia("(hover: none) and (prefers-reduced-motion: no-preference)").matches) return;
    let timer = 0;
    let i = 0;
    const tick = () => {
      if (runRef.current(i++)) timer = window.setTimeout(tick, step * 1000);
    };
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        io.disconnect();
        timer = window.setTimeout(tick, delay * 1000);
      },
      { threshold: 0.6 },
    );
    io.observe(root);
    return () => {
      io.disconnect();
      window.clearTimeout(timer);
    };
  }, [ref, delay, step]);
}
