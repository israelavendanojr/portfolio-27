import { Fragment, useEffect, useLayoutEffect, useRef, useState, type PointerEvent } from "react";
import { motion, type Variants } from "framer-motion";
import type { Photo, Publication, Row } from "@/content";
import { labels } from "@/content";
import { DUR, EASE, SWEEP, exit } from "@/lib/motion";
import { cn } from "@/lib/utils";

/** Press timing for the cards and chips: 200ms on the site's EASE curve, so the press feels like a button click.
 * Tailwind's translate-* sets the `translate` property, so that is what transitions. */
const CARD_PRESS_EASE = "duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none";

/** How far a press card's base sits down-right of the card, in px (matches translate-*-1.5 below). */
const PRESS_OFFSET = 6;

/** Logo height (48px) + gap to the grid (16px): far enough down that the closed logo sits fully behind the grid. */
const LOGO_TRAVEL = 64;

/** Builds the stagger variants. Every child shares the "open"/"closed" names so the parent drives them. */
export function panelVariants(reduce: boolean) {
  const fade = { duration: reduce ? 0.15 : DUR.reveal, ease: EASE };
  const out = { duration: reduce ? 0.1 : exit(DUR.micro), ease: EASE };
  const group = (stagger: number, delay = 0): Variants => ({
    open: { transition: reduce ? {} : { staggerChildren: stagger, delayChildren: delay } },
    closed: {},
  });
  const item: Variants = {
    open: { opacity: 1, y: 0, transition: fade },
    closed: { opacity: 0, y: reduce ? 0 : 8, transition: out },
  };
  const mask: Variants = {
    open: { y: 0, opacity: 1, transition: fade },
    closed: { y: reduce ? 0 : "100%", opacity: reduce ? 0 : 1, transition: out },
  };
  const chip: Variants = {
    open: { opacity: 1, y: 0, transition: { duration: reduce ? 0.15 : DUR.ui, ease: EASE } },
    closed: { opacity: 0, y: reduce ? 0 : 4, transition: out },
  };
  // The framed photo opens outward from its horizontal center line (clip-path), while the image settles from a slight zoom.
  // Insets end slightly negative so the clip edge never lands on the 1px border: at fractional positions Chrome snaps
  // that edge differently when the animation hands off from the compositor, shaving the border for a frame.
  const photoFrame: Variants = {
    open: { clipPath: "inset(-2% -2% -2% -2%)", opacity: 1, transition: fade },
    closed: {
      clipPath: reduce ? "inset(-2% -2% -2% -2%)" : "inset(50% -2% 50% -2%)",
      opacity: reduce ? 0 : 1,
      transition: out,
    },
  };
  const photo: Variants = {
    open: { scale: 1, transition: fade },
    closed: { scale: reduce ? 1 : 1.06, transition: out },
  };
  // The publication card's hairline draws in from the left, like the index row rules.
  const rule: Variants = {
    open: { scaleX: 1, opacity: 1, transition: fade },
    closed: { scaleX: reduce ? 1 : 0, opacity: reduce ? 0 : 1, transition: out },
  };
  // The logo rises out from behind the tile grid while the grid settles down onto its line, both on the same beat.
  const logoRise: Variants = {
    open: { y: 0, opacity: 1, transition: fade },
    closed: { y: reduce ? 0 : LOGO_TRAVEL, opacity: reduce ? 0 : 1, transition: out },
  };
  // Once the logo has risen, the name slides out from behind its right edge (clipped by a mask) and sweeps right;
  // hovering the logo tucks it back behind. Driven by its own "shown"/"hidden" states, not the panel's open/closed.
  const wordSweep: Variants = {
    shown: { x: 0, opacity: 1, transition: { duration: reduce ? 0.15 : DUR.reveal, ease: EASE } },
    hidden: { x: reduce ? 0 : "-100%", opacity: reduce ? 0 : 1, transition: { duration: reduce ? 0.1 : exit(DUR.reveal), ease: EASE } },
  };
  const gridDrop: Variants = {
    open: { y: 0, opacity: 1, transition: reduce ? fade : { ...fade, staggerChildren: 0.05 } },
    closed: { y: reduce ? 0 : -16, opacity: reduce ? 0 : 1, transition: out },
  };
  // Press cards open flat: the card reveals sitting on its base (shifted onto it, base hidden), then once the reveal
  // has nearly settled the base switches on underneath and the card lifts up-left off it, so the bevel emerges.
  const liftAt = reduce ? 0 : DUR.reveal * 0.85;
  const pressBase: Variants = {
    open: { opacity: 1, transition: { duration: reduce ? 0.15 : 0, delay: liftAt } },
    closed: { opacity: 0, transition: out },
  };
  const pressLift: Variants = {
    open: { x: 0, y: 0, transition: { duration: reduce ? 0 : DUR.ui, ease: EASE, delay: liftAt } },
    closed: { x: reduce ? 0 : PRESS_OFFSET, y: reduce ? 0 : PRESS_OFFSET, transition: out },
  };
  return {
    root: group(0.08, 0.06),
    pair: group(0),
    logoRise,
    wordSweep,
    // Seconds after the logo starts rising before the name sweeps out: just before the rise fully settles.
    wordDelay: reduce ? 0 : DUR.reveal * 0.75,
    gridDrop,
    tiles: group(0.05),
    chips: group(0.02, 0.1),
    card: group(0.07, 0.04),
    item,
    mask,
    chip,
    photoFrame,
    photo,
    rule,
    pressBase,
    pressLift,
  };
}

/** Downloads and decodes every panel photo ahead of time so opening a row never waits on the network or decoder. */
export function preloadPhotos(rows: Row[]) {
  for (const r of rows) {
    for (const src of [r.photo?.src, r.logo?.src]) {
      if (!src) continue;
      const img = new Image();
      img.src = src;
      img.decode().catch(() => {});
    }
  }
}

/** Button-style press: a solid block sits fixed behind the card, offset down-right, and hovering slides the card onto
 * it. mr-1.5 reserves the 6px offset so the panel's overflow clip never cuts the block or the pressed card's edge.
 * Hover lives on the static outer div so the hit area never moves. The entrance lift runs on framer's transform while
 * the hover runs on CSS `translate`; the two are separate properties, so they compose instead of fighting. */
function PressCard({
  v,
  className,
  lift = true,
  baseVariants = v.pressBase,
  baseRadius,
  style,
  children,
}: {
  v: ReturnType<typeof panelVariants>;
  className?: string;
  /** Open flat and lift off the base as the panel opens. Off for photos, whose base opens with the photo instead. */
  lift?: boolean;
  /** Entrance for the base block; defaults to switching on as the lift starts. */
  baseVariants?: Variants;
  /** Corner radius for the base block, to match a rounded card. */
  baseRadius?: string | undefined;
  style?: React.CSSProperties;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("group/press relative isolate mr-1.5", className)} style={style}>
      <motion.span
        variants={baseVariants}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 translate-x-1.5 translate-y-1.5 bg-foreground print:hidden"
        style={baseRadius ? { borderRadius: baseRadius } : {}}
      />
      <motion.div
        data-motion
        {...(lift && { variants: v.pressLift })}
        className={`h-full transition-[translate] ${CARD_PRESS_EASE} group-hover/press:translate-x-1.5 group-hover/press:translate-y-1.5 group-active/press:translate-x-1.5 group-active/press:translate-y-1.5 group-focus-within/press:translate-x-1.5 group-focus-within/press:translate-y-1.5 motion-reduce:translate-x-0! motion-reduce:translate-y-0!`}
      >
        {children}
      </motion.div>
    </div>
  );
}

/** Citation card for a published paper: venue line, title (masked rise), drawn rule, authors, then the link. */
function PublicationCard({ pub, v }: { pub: Publication; v: ReturnType<typeof panelVariants> }) {
  return (
    <PressCard v={v} className="max-w-[720px]">
    <motion.article
      data-motion
      variants={v.card}
      className="print-avoid flex w-full flex-col gap-5 border border-foreground bg-background p-6 sm:p-8"
    >
      <motion.div
        data-motion
        variants={v.item}
        className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 text-xs tracking-[0.08em] uppercase"
      >
        <span className="font-semibold">
          {pub.venue} · {pub.kind}
        </span>
        <span className="text-[13px] tracking-normal text-muted-foreground normal-case">
          {labels.doi} {pub.doi}
        </span>
      </motion.div>
      <div className="overflow-hidden pb-1">
        <motion.p
          data-motion
          variants={v.mask}
          className="m-0 font-display text-[24px] leading-[1.15] font-semibold tracking-[-0.02em] text-balance sm:text-[32px]"
        >
          {pub.title}
        </motion.p>
      </div>
      <motion.div data-motion variants={v.rule} aria-hidden="true" className="h-px origin-left bg-hairline" />
      <motion.p data-motion variants={v.item} className="m-0 text-[15px] leading-[1.6] text-secondary-ink">
        {pub.authors.map((a, i) => (
          <span key={a}>
            {a === pub.self ? <span className="font-medium text-foreground">{a}</span> : a}
            {i < pub.authors.length - 1 && ", "}
          </span>
        ))}
      </motion.p>
      <motion.div data-motion variants={v.item}>
        <a
          href={pub.href}
          target="_blank"
          rel="noopener noreferrer"
          className="group -ml-1 inline-flex min-h-11 items-center gap-1.5 px-1 text-[15px] font-medium underline decoration-hairline underline-offset-4 transition-colors duration-[160ms] hover:decoration-foreground active:decoration-foreground"
        >
          {pub.linkLabel}
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className="transition-transform duration-[280ms] ease-out-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-focus-visible:translate-x-0.5 group-focus-visible:-translate-y-0.5 group-active:translate-x-0.5 group-active:-translate-y-0.5 motion-reduce:transition-none motion-reduce:translate-x-0! motion-reduce:translate-y-0! print:hidden"
          >
            <path d="M7 17 17 7M8 7h9v9" />
          </svg>
        </a>
      </motion.div>
    </motion.article>
    </PressCard>
  );
}

/** The four-tile grid. With a logo, the logo sits behind the opaque grid and rises out of it as the grid drops into place.
 * `vertical` stacks the tiles into one column (from md up) that stretches to its parent's height, for beside a photo. */
function TileGrid({ row, v, vertical = false }: { row: Row; v: ReturnType<typeof panelVariants>; vertical?: boolean }) {
  const [risen, setRisen] = useState(false);
  const riseTimer = useRef<number>(undefined);
  useEffect(() => () => window.clearTimeout(riseTimer.current), []);
  const [hovered, setHovered] = useState(false);
  if (!row.tiles) return null;
  const grid = (
    <PressCard v={v} className={cn("z-10", vertical && "w-full md:w-[265px] md:shrink-0")}>
    <motion.ul
      data-motion={row.logo ? true : undefined}
      variants={row.logo ? v.gridDrop : v.tiles}
      className={cn(
        "print-avoid m-0 grid list-none grid-cols-2 gap-px border border-foreground bg-foreground p-0",
        vertical ? "md:h-full md:grid-cols-1 md:grid-rows-4" : "md:grid-cols-4",
      )}
    >
      {row.tiles.map((t) => (
        <li key={t.title} className={cn("overflow-hidden bg-background", vertical ? "flex flex-col justify-center p-4" : "p-5")}>
          <motion.div data-motion variants={v.mask} className="flex flex-col gap-2">
            <span
              className={cn(
                "font-display text-[22px] leading-none font-semibold tracking-[-0.025em]",
                vertical ? "md:text-[22px] sm:text-[24px]" : "sm:text-[28px]",
              )}
            >
              {t.title}
            </span>
            <span className="text-[13px] leading-[1.45] text-secondary-ink">{t.caption}</span>
          </motion.div>
        </li>
      ))}
    </motion.ul>
    </PressCard>
  );
  if (!row.logo) return grid;
  return (
    <motion.div variants={v.pair} className="relative flex flex-col items-start gap-4">
      <motion.div
        data-motion
        variants={v.logoRise}
        onAnimationStart={(def) => {
          if (def !== "open") return;
          window.clearTimeout(riseTimer.current);
          riseTimer.current = window.setTimeout(() => setRisen(true), v.wordDelay * 1000);
        }}
        className="relative z-0 flex items-center will-change-transform">
        <img
          src={row.logo.src}
          alt={row.logo.name ? "" : row.logo.alt}
          width={row.logo.width}
          height={row.logo.height}
          loading="eager"
          decoding="sync"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          className="relative z-10 block h-12 w-12"
        />
        {row.logo.name && (
          <span className="block overflow-hidden py-1">
            <motion.span
              data-motion
              variants={v.wordSweep}
              initial="hidden"
              animate={risen && !hovered ? "shown" : "hidden"}
              className="block pl-3 font-display text-[26px] leading-none font-semibold tracking-[-0.025em] will-change-transform sm:text-[30px]"
            >
              {row.logo.name}
            </motion.span>
          </span>
        )}
      </motion.div>
      {grid}
    </motion.div>
  );
}

/** The framed panel photo: opens outward from its center line on a press-card base. */
function PhotoCard({ photo, v }: { photo: Photo; v: ReturnType<typeof panelVariants> }) {
  const round = photo.radius ? { borderRadius: photo.radius } : {};
  return (
    <PressCard
      v={v}
      lift={false}
      baseVariants={v.photoFrame}
      baseRadius={photo.radius}
      className="w-full max-w-[650px]"
      style={photo.maxWidth ? { maxWidth: photo.maxWidth } : {}}
    >
    <motion.figure
      data-motion
      variants={v.photoFrame}
      className="print-avoid relative m-0 aspect-[16/10] w-full overflow-hidden bg-background will-change-[clip-path] sm:aspect-[16/9]"
      style={{ ...round, ...(photo.aspect ? { aspectRatio: photo.aspect } : {}) }}
    >
      {/* Eager + sync decode: photos are preloaded (see preloadPhotos), so the first painted frame already has the image. */}
      <motion.img
        variants={v.photo}
        src={photo.src}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        loading="eager"
        decoding="sync"
        className="block h-full w-full object-cover transition-[scale] duration-500 ease-out-expo will-change-transform group-hover/press:scale-103 motion-reduce:scale-100!"
        style={{ objectPosition: photo.position ?? "center" }}
      />
      {/* Border sits above the image so the zooming image's own layer can never paint over it. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 border border-foreground"
        style={round}
      />
    </motion.figure>
    </PressCard>
  );
}

/** How many words either side of the hovered one join the ripple. */
const WAVE_REACH = 2;

/** Layout effect in the browser, plain effect on the server (where there is no layout to measure). */
const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/** Splitting text into one inline-block per letter drops the font's kerning pairs (e.g. "Av" opens up).
 * Puts them back: lays the same text out invisibly as one run, and gives each letter a margin-left (in em, so it
 * scales with the font) equal to how far its gap from the previous letter drifted. Letters that wrapped onto a new
 * line are skipped. */
function restoreKerning(root: HTMLElement) {
  const letters = Array.from(root.querySelectorAll<HTMLElement>(".wave-letter"));
  if (letters.length < 2) return;
  letters.forEach((l) => (l.style.marginLeft = ""));
  const text = root.textContent ?? "";
  const probe = document.createElement("span");
  probe.setAttribute("aria-hidden", "true");
  probe.style.cssText = "position:absolute;left:0;top:0;visibility:hidden;white-space:pre;pointer-events:none";
  probe.textContent = text;
  root.appendChild(probe);
  const node = probe.firstChild;
  const range = document.createRange();
  const plainX: number[] = [];
  if (node) {
    for (let i = 0; i < text.length; i++) {
      if (text[i] === " ") continue;
      range.setStart(node, i);
      range.setEnd(node, i + 1);
      plainX.push(range.getBoundingClientRect().left);
    }
  }
  probe.remove();
  if (plainX.length !== letters.length) return;
  const splitX = letters.map((l) => l.getBoundingClientRect().left);
  const fontSize = parseFloat(getComputedStyle(root).fontSize) || 16;
  letters.forEach((l, i) => {
    if (i === 0 || l.offsetTop !== letters[i - 1]!.offsetTop) return;
    const drift = plainX[i]! - plainX[i - 1]! - (splitX[i]! - splitX[i - 1]!);
    if (Math.abs(drift) > 0.05) l.style.marginLeft = `${(drift / fontSize).toFixed(4)}em`;
  });
}

/** Lifts the pieces within WAVE_REACH of index `at` (which may sit past either end, for a sweep entering or leaving),
 * setting `data-lift` = distance, but only on the same visual line as the nearest piece, so the ripple never jumps a
 * line break. */
function liftAround(root: HTMLElement, at: number) {
  const els = Array.from(root.querySelectorAll<HTMLElement>(".wave-word"));
  const anchor = els[Math.max(0, Math.min(els.length - 1, at))];
  els.forEach((el, i) => {
    const d = Math.abs(i - at);
    if (anchor && d <= WAVE_REACH && el.offsetTop === anchor.offsetTop) el.dataset["lift"] = String(d);
    else delete el.dataset["lift"];
  });
}

function clearLifts(root: HTMLElement | null) {
  root?.querySelectorAll<HTMLElement>("[data-lift]").forEach((el) => delete el.dataset["lift"]);
}

/** Splits a line into words (or letters) that ripple on hover (lift heights in `.wave-word`, styles.css).
 * Spaces stay plain text so wrapping and selection are unchanged.
 * `by="letter"` adds `.wave-letter`, whose lifts are in em so they scale with display type.
 * `touch` lets a finger dragging sideways across the text drive the ripple (vertical drags still scroll).
 * `sweepAt` (seconds) runs one ripple across the text on touch-only devices, which never see the hover. */
export function HoverWords({
  text,
  by = "word",
  touch = false,
  sweepAt,
}: {
  text: string;
  by?: "word" | "letter";
  touch?: boolean;
  sweepAt?: number;
}) {
  const words = text.split(" ");
  const ref = useRef<HTMLSpanElement>(null);

  // Letter mode: restore kerning now, and again once web fonts finish loading (metrics change).
  useIsoLayoutEffect(() => {
    if (by !== "letter" || !ref.current) return;
    const root = ref.current;
    restoreKerning(root);
    let live = true;
    void document.fonts?.ready.then(() => live && restoreKerning(root));
    return () => {
      live = false;
    };
  }, [by, text]);

  // Touch sweep: the lift centre walks from just before the first piece to just past the last, one piece per step.
  useEffect(() => {
    const root = ref.current;
    if (sweepAt === undefined || !root) return;
    if (!window.matchMedia("(hover: none) and (prefers-reduced-motion: no-preference)").matches) return;
    const last = root.querySelectorAll(".wave-word").length - 1 + WAVE_REACH;
    let at = -WAVE_REACH;
    const step = () => {
      if (at > last) return clearLifts(root);
      liftAround(root, at++);
      timer = window.setTimeout(step, SWEEP.step * 1000);
    };
    let timer = window.setTimeout(step, sweepAt * 1000);
    return () => window.clearTimeout(timer);
  }, [sweepAt, text]);

  const clear = () => clearLifts(ref.current);

  /** Lifts around the piece `el` belongs to; clears when `el` is outside this text. */
  const liftAt = (el: Element | null) => {
    const root = ref.current;
    const target = el?.closest<HTMLElement>(".wave-word");
    if (!root) return;
    if (!target || !root.contains(target)) return clear();
    liftAround(root, Array.from(root.querySelectorAll(".wave-word")).indexOf(target));
  };

  const onPointerOver = (e: PointerEvent<HTMLSpanElement>) => {
    if (e.pointerType === "mouse") liftAt(e.target as Element);
  };

  // A touch pointer stays captured by the piece it landed on, so find the piece under the finger by position.
  const onFinger = (e: PointerEvent<HTMLSpanElement>) => {
    if (e.pointerType !== "mouse") liftAt(document.elementFromPoint(e.clientX, e.clientY));
  };
  const onFingerUp = (e: PointerEvent<HTMLSpanElement>) => {
    if (e.pointerType !== "mouse") clear();
  };
  const fingerHandlers = touch
    ? { onPointerDown: onFinger, onPointerMove: onFinger, onPointerUp: onFingerUp, onPointerCancel: onFingerUp }
    : {};

  return (
    <span ref={ref} className={touch ? "wave-touch" : undefined} onPointerOver={onPointerOver} onPointerLeave={clear} {...fingerHandlers}>
      {words.map((word, i) => (
        <Fragment key={i}>
          {by === "letter" ? (
            // Letters of one word stay in a nowrap group so the word never breaks mid-way.
            <span className="whitespace-nowrap">
              {[...word].map((ch, j) => (
                <span key={j} className="wave-word wave-letter">
                  {ch}
                </span>
              ))}
            </span>
          ) : (
            <span className="wave-word">{word}</span>
          )}
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </span>
  );
}

export function PanelContent({ row, reduce }: { row: Row; reduce: boolean }) {
  const v = panelVariants(reduce);
  return (
    <motion.div variants={v.root} className="flex flex-col gap-7 pt-2 pb-9 sm:pl-16">
      <motion.div data-motion variants={v.item} className="flex flex-wrap gap-x-6 gap-y-2 text-[13px] text-muted-foreground">
        {row.meta.map((m) => (
          <span key={m}>{m}</span>
        ))}
      </motion.div>
      <motion.p
        data-motion
        variants={v.item}
        className="m-0 max-w-[720px] font-display text-[22px] leading-[1.3] tracking-[-0.015em] sm:text-[26px]"
      >
        <HoverWords text={row.summary} />
      </motion.p>
      {row.photo && row.tiles ? (
        <motion.div variants={v.pair} className="flex flex-col gap-6 md:flex-row md:items-stretch">
          <PhotoCard photo={row.photo} v={v} />
          <TileGrid row={row} v={v} vertical />
        </motion.div>
      ) : row.photo ? (
        <PhotoCard photo={row.photo} v={v} />
      ) : row.publication ? (
        <PublicationCard pub={row.publication} v={v} />
      ) : (
        row.tiles && (
          <TileGrid row={row} v={v} />
        )
      )}
      <div className="flex flex-wrap gap-x-12 gap-y-6">
        <motion.div data-motion variants={v.item} className="flex flex-[3_1_380px] flex-col gap-2.5">
          <h4 className="m-0 text-xs font-semibold tracking-[0.08em] uppercase">{row.bodyHeading}</h4>
          {row.body.map((p) => (
            <p key={p.slice(0, 24)} className="m-0 max-w-[68ch] text-base leading-[1.65] text-body">
              {p}
            </p>
          ))}
        </motion.div>
        {row.chips && (
          <motion.div data-motion variants={v.item} className="flex flex-[2_1_240px] flex-col gap-2.5">
            <h4 className="m-0 text-xs font-semibold tracking-[0.08em] uppercase">{labels.workingWith}</h4>
            <motion.ul variants={v.chips} className="m-0 flex list-none flex-wrap gap-2 p-0">
              {row.chips.map((c) => (
                <motion.li data-motion key={c} variants={v.chip} className="flex">
                  {/* The cards' press reversed: flat at rest, hovering lifts the chip 3px up-left off a solid base that
                      stays put, revealing the bevel. Lives inside the li because framer-motion owns its transform. */}
                  <span className="group/press relative isolate inline-block cursor-default">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 -z-10 rounded-full bg-foreground print:hidden"
                    />
                    <span
                      className={`block rounded-full border border-foreground bg-background px-3 py-1.5 text-[13px] transition-[translate] ${CARD_PRESS_EASE} group-hover/press:-translate-x-0.75 group-hover/press:-translate-y-0.75 group-active/press:-translate-x-0.75 group-active/press:-translate-y-0.75 motion-reduce:translate-x-0! motion-reduce:translate-y-0!`}
                    >
                      {c}
                    </span>
                  </span>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
