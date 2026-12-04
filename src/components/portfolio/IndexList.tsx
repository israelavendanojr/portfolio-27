import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { labels, rows, type Row } from "@/content";
import { CASCADE, DUR, EASE, exit } from "@/lib/motion";
import { PanelContent, preloadPhotos } from "./Panel";
import { Section } from "./Section";

const ROWS_DELAY = 1.1;
const SCROLL_OFFSET = 24;

function scrollToRow(slug: string, smooth: boolean, onlyIfOffscreen: boolean) {
  const el = document.getElementById(`row-${slug}`);
  if (!el) return;
  const top = el.getBoundingClientRect().top;
  if (onlyIfOffscreen && top >= 0 && top < window.innerHeight - 80) return;
  window.scrollTo({ top: top + window.scrollY - SCROLL_OFFSET, behavior: smooth ? "smooth" : "auto" });
}

export function IndexList() {
  const reduce = !!useReducedMotion();
  const [open, setOpen] = useState<string[]>([]);
  const [multi, setMulti] = useState(false);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  // Warm the award photos once the page is idle so their reveal never starts on a blank frame.
  useEffect(() => {
    const run = () => preloadPhotos(rows);
    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(run, { timeout: 2000 });
      return () => window.cancelIdleCallback(id);
    }
    const t = setTimeout(run, 500);
    return () => clearTimeout(t);
  }, []);

  // Deep links: open the row named in the hash and bring it into view.
  useEffect(() => {
    const fromHash = () => {
      const slug = window.location.hash.slice(1);
      if (!rows.some((r) => r.slug === slug)) return;
      setOpen((prev) => (prev.includes(slug) ? prev : multi ? [...prev, slug] : [slug]));
      window.setTimeout(() => scrollToRow(slug, !reduce, false), 60);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const setHash = (slug: string | null) => {
    const url = slug ? `#${slug}` : window.location.pathname + window.location.search;
    window.history.replaceState(window.history.state, "", url);
  };

  // Pending "Expand all" openings; any other toggle cancels them so no row opens late.
  const cascade = useRef<number[]>([]);
  // While cascading the toggle already reads "Collapse all", so a click mid-cascade collapses.
  const [cascading, setCascading] = useState(false);
  const allOpen = cascading || open.length === rows.length;
  const stopCascade = useCallback(() => {
    cascade.current.forEach((t) => window.clearTimeout(t));
    cascade.current = [];
    setCascading(false);
  }, []);
  useEffect(() => stopCascade, [stopCascade]);

  const toggle = useCallback(
    (slug: string) => {
      stopCascade();
      const isOpen = open.includes(slug);
      const next = isOpen ? open.filter((s) => s !== slug) : multi ? [...open, slug] : [slug];
      setOpen(next);
      setHash(isOpen ? (next.at(-1) ?? null) : slug);
      if (!isOpen) window.setTimeout(() => scrollToRow(slug, !reduce, true), reduce ? 0 : 360);
    },
    [open, multi, reduce, stopCascade],
  );

  const toggleAll = () => {
    stopCascade();
    if (allOpen) {
      setOpen([]);
      setMulti(false);
      setHash(null);
      return;
    }
    setMulti(true);
    if (reduce) {
      setOpen(rows.map((r) => r.slug));
      return;
    }
    // Open the closed rows one after another so each runs its own open choreography.
    const closed = rows.filter((r) => !open.includes(r.slug));
    setCascading(true);
    closed.forEach((r, i) => {
      const add = () => {
        setOpen((prev) => (prev.includes(r.slug) ? prev : [...prev, r.slug]));
        if (i === closed.length - 1) setCascading(false);
      };
      if (i === 0) add();
      else cascade.current.push(window.setTimeout(add, i * CASCADE * 1000));
    });
  };

  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const last = rows.length - 1;
    const target = { ArrowDown: Math.min(i + 1, last), ArrowUp: Math.max(i - 1, 0), Home: 0, End: last }[e.key];
    if (target === undefined) return;
    e.preventDefault();
    buttons.current[target]?.focus();
  };

  return (
    <Section
      id="index"
      label={labels.index}
      ruleDelay={0.98}
      aside={
        <button
          type="button"
          onClick={toggleAll}
          aria-controls={rows.map((r) => `panel-${r.slug}`).join(" ")}
          className="-ml-1 inline-flex min-h-11 cursor-pointer items-center px-1 text-[13px] text-muted-foreground underline decoration-hairline underline-offset-4 transition-colors duration-[160ms] hover:text-foreground hover:decoration-foreground active:text-foreground active:decoration-foreground print:hidden"
        >
          {allOpen ? labels.collapseAll : labels.expandAll}
        </button>
      }
    >
      <ol className="m-0 flex list-none flex-col p-0">
        {rows.map((row, i) => (
          <IndexRow
            key={row.slug}
            row={row}
            index={i}
            open={open.includes(row.slug)}
            reduce={reduce}
            onToggle={() => toggle(row.slug)}
            onKeyDown={(e) => onKey(e, i)}
            buttonRef={(el) => {
              buttons.current[i] = el;
            }}
          />
        ))}
      </ol>
    </Section>
  );
}

function IndexRow({
  row,
  index,
  open,
  reduce,
  onToggle,
  onKeyDown,
  buttonRef,
}: {
  row: Row;
  index: number;
  open: boolean;
  reduce: boolean;
  onToggle: () => void;
  onKeyDown: (e: KeyboardEvent<HTMLButtonElement>) => void;
  buttonRef: (el: HTMLButtonElement | null) => void;
}) {
  const delay = reduce ? 0 : ROWS_DELAY + index * 0.04;
  const headerId = `row-${row.slug}`;
  const panelId = `panel-${row.slug}`;
  return (
    <motion.li
      data-motion
      id={row.slug}
      className="group/row print-avoid relative scroll-mt-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: reduce ? 0.2 : DUR.reveal, ease: EASE, delay }}
    >
      <h3 className="m-0">
        <button
          ref={buttonRef}
          id={headerId}
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          onKeyDown={onKeyDown}
          className="group grid w-full cursor-pointer grid-cols-[32px_minmax(0,1fr)_24px] items-baseline gap-x-3 gap-y-1 border-0 bg-transparent py-4 text-left font-sans text-foreground sm:grid-cols-[48px_minmax(0,1fr)_auto_24px] sm:gap-x-4"
        >
          <span
            className={`text-[13px] font-normal transition-colors duration-[160ms] group-hover:text-brand group-focus-visible:text-brand group-active:text-brand ${open ? "text-brand" : "text-muted-foreground"}`}
          >
            {row.number}
          </span>
          <span className="font-display text-xl font-medium tracking-[-0.02em] transition-transform duration-[280ms] ease-out-expo group-hover:translate-x-1.5 group-focus-visible:translate-x-1.5 group-active:translate-x-1.5 motion-reduce:transition-none motion-reduce:translate-x-0! sm:text-2xl">
            {row.title}
          </span>
          <span
            className={`col-start-2 row-start-2 text-[13px] font-normal transition-colors duration-[280ms] group-hover:text-foreground group-active:text-foreground sm:col-start-3 sm:row-start-1 ${open ? "text-foreground" : "text-muted-foreground"}`}
          >
            {row.date}
          </span>
          <span className="col-start-3 row-start-1 flex justify-end self-center sm:col-start-4 print:hidden" aria-hidden="true">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              // Closed: hover/focus/press turns the + a quarter (still a +). Open: 135° makes the ×, continuing the same spin.
              className={`transition-transform duration-[280ms] ease-out-expo motion-reduce:transition-none ${open ? "rotate-135" : "group-hover:rotate-90 group-focus-visible:rotate-90 group-active:rotate-90"}`}
            >
              <path d="M12 5v14M5 12h14" />
            </svg>
          </span>
        </button>
      </h3>

      <div id={panelId} role="region" aria-labelledby={headerId} className="print:hidden">
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              key="panel"
              className="overflow-hidden"
              initial={{ height: reduce ? "auto" : 0 }}
              animate={{ height: "auto", transition: { duration: reduce ? 0 : DUR.reveal, ease: EASE } }}
              exit={{
                height: reduce ? "auto" : 0,
                opacity: reduce ? 0 : 1,
                transition: { duration: reduce ? 0.1 : exit(DUR.reveal), ease: EASE, delay: reduce ? 0 : 0.08 },
              }}
            >
              <motion.div initial="closed" animate="open" exit="closed">
                <PanelContent row={row} reduce={reduce} />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Static copy for printing: every row prints expanded. */}
      <div className="hidden print:block">
        <motion.div initial={false} animate="open">
          <PanelContent row={row} reduce />
        </motion.div>
      </div>

      <motion.div
        data-motion
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-px origin-left bg-hairline"
        initial={reduce ? { opacity: 0 } : { scaleX: 0 }}
        // Reduced motion still snaps scaleX to 1: the server's first paint can carry the full-motion scaleX: 0.
        animate={reduce ? { opacity: 1, scaleX: 1 } : { scaleX: 1 }}
        transition={{ duration: reduce ? 0.2 : DUR.reveal, ease: EASE, delay, ...(reduce ? { scaleX: { duration: 0 } } : {}) }}
      />
      {/* State rule over the hairline: hover/keyboard focus/press draws an ink line from the left; open turns it brand. */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left transition-[scale,background-color] duration-[280ms] ease-out-expo motion-reduce:transition-none print:hidden ${
          open
            ? "scale-x-100 bg-brand"
            : "scale-x-0 bg-foreground group-hover/row:scale-x-100 group-has-[button:focus-visible]/row:scale-x-100 group-has-[button:active]/row:scale-x-100"
        }`}
      />
    </motion.li>
  );
}
