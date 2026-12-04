import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { labels, site, stack } from "@/content";
import { DUR, EASE, exit } from "@/lib/motion";
import { HoverWords } from "./Panel";
import { Section } from "./Section";

function useReveal() {
  const reduce = useReducedMotion();
  return {
    initial: reduce ? { opacity: 0 } : { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.3 },
    transition: { duration: reduce ? 0.2 : DUR.reveal, ease: EASE },
  };
}

export function StackSection() {
  const reveal = useReveal();
  return (
    <motion.div data-motion {...reveal} className="mt-10">
      <Section id="stack" label={labels.stack} ruleOnView ruleDelay={0.1}>
        <p className="m-0 font-display text-xl leading-[1.4] tracking-[-0.01em] text-secondary-ink sm:text-2xl">
          <HoverWords text={stack.join(" · ")} />
        </p>
      </Section>
    </motion.div>
  );
}

/** Footer link base without the underline: links with an arrow or swapping label underline only their text span. */
const linkBase =
  "group inline-flex min-h-11 cursor-pointer items-center gap-1 border-0 bg-transparent p-0 font-sans text-sm text-background transition-colors duration-[160ms] hover:text-footer-label";
const linkCls = `${linkBase} underline underline-offset-4`;

/** Small arrow that nudges along its direction when its link is hovered or focused. */
const nudge = (dir: "up" | "down" | "right") =>
  `inline-block transition-transform duration-[280ms] ease-out-expo motion-reduce:transition-none motion-reduce:translate-x-0! motion-reduce:translate-y-0! ${
    {
      up: "group-hover:-translate-y-0.5 group-focus-visible:-translate-y-0.5",
      down: "group-hover:translate-y-0.5 group-focus-visible:translate-y-0.5",
      right: "group-hover:translate-x-1 group-focus-visible:translate-x-1",
    }[dir]
  }`;

/** Copy-email label that swaps in place to a confirmation: the old label leaves up through a mask while the new one
 * rises in (reverse on revert). Both share one grid cell so the button keeps the wider label's width. */
function CopyLabel({ copied, reduce }: { copied: boolean; reduce: boolean }) {
  const state = (shown: boolean, away: string) =>
    reduce
      ? { opacity: shown ? 1 : 0, transition: { duration: 0.15 } }
      : { y: shown ? "0%" : away, transition: { duration: shown ? DUR.ui : exit(DUR.ui), ease: EASE } };
  const cell = "col-start-1 row-start-1 inline-flex items-center gap-1 py-1 underline underline-offset-4";
  return (
    <span className="grid overflow-hidden">
      <motion.span className={cell} aria-hidden={copied} initial={false} animate={state(!copied, "-100%")}>
        {labels.copyEmail}
      </motion.span>
      <motion.span className={cell} aria-hidden={!copied} initial={false} animate={state(copied, "100%")}>
        {labels.copied}
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 12.5 10 17 19 7" />
        </svg>
      </motion.span>
    </span>
  );
}

export function Footer() {
  const reveal = useReveal();
  const reduce = !!useReducedMotion();
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
    } catch {
      const t = document.createElement("textarea");
      t.value = site.email;
      document.body.appendChild(t);
      t.select();
      document.execCommand("copy");
      t.remove();
    }
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 2200);
  };

  return (
    <>
      <motion.footer
        data-motion
        {...reveal}
        className="mt-16 mb-8 flex flex-wrap items-end justify-between gap-8 rounded-[4px] bg-foreground p-6 text-background sm:p-10 print:mt-6 print:border print:border-foreground print:bg-background print:p-4 print:text-foreground"
      >
        <div className="flex max-w-[520px] flex-col gap-3">
          <h2 className="m-0 text-[13px] font-semibold tracking-[0.08em] text-footer-label uppercase print:text-muted-foreground">
            {labels.sayHi}
          </h2>
          <p className="m-0 text-lg leading-normal">{labels.footerLine}</p>
          <p className="m-0 hidden text-sm print:block">
            {site.email} · {site.linkedin.replace("https://", "")} · {site.github.replace("https://", "")}
          </p>
        </div>
        <div className="flex flex-col items-start gap-2 print:hidden">
          <a
            href={`mailto:${site.email}`}
            className="group font-display text-[clamp(28px,4vw,48px)] font-semibold tracking-[-0.03em] text-background no-underline"
          >
            {labels.letsTalk}{" "}
            <span aria-hidden="true" className={nudge("right")}>
              →
            </span>
          </a>
          <div className="flex flex-wrap gap-x-5">
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className={linkCls}>
              {labels.linkedin}
            </a>
            <a href={site.github} target="_blank" rel="noopener noreferrer" className={linkCls}>
              {labels.github}
            </a>
            <button type="button" onClick={copy} className={linkBase}>
              <CopyLabel copied={copied} reduce={reduce} />
            </button>
            <a href={site.resume} download className={linkBase}>
              <span className="underline underline-offset-4">{labels.resume}</span>
              <span aria-hidden="true" className={nudge("down")}>
                ↓
              </span>
            </a>
          </div>
        </div>
        <div className="flex basis-full flex-wrap items-center justify-between gap-4 border-t border-secondary-ink pt-4 text-[13px] text-footer-label print:border-hairline print:text-muted-foreground">
          <span>{labels.copyright}</span>
          <a href="#top" className={`${linkBase} text-[13px] print:hidden`}>
            <span className="underline underline-offset-4">{labels.backToTop}</span>
            <span aria-hidden="true" className={nudge("up")}>
              ↑
            </span>
          </a>
        </div>
      </motion.footer>

      {/* The confirmation is visual in the button; this announces it to screen readers. */}
      <div aria-live="polite" role="status" className="sr-only">
        {copied ? labels.emailCopied : ""}
      </div>
    </>
  );
}
