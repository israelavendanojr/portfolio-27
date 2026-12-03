import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { labels, site, stack } from "@/content";
import { DUR, EASE, exit } from "@/lib/motion";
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
      <Section id="stack" label={labels.stack}>
        <p className="m-0 font-display text-xl leading-[1.4] tracking-[-0.01em] text-secondary-ink sm:text-2xl">
          {stack.join(" · ")}
        </p>
      </Section>
    </motion.div>
  );
}

const linkCls =
  "inline-flex min-h-11 cursor-pointer items-center border-0 bg-transparent p-0 font-sans text-sm text-background underline underline-offset-4 transition-colors duration-[160ms] hover:text-footer-label";

export function Footer() {
  const reveal = useReveal();
  const reduce = useReducedMotion();
  const [toast, setToast] = useState(false);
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
    setToast(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setToast(false), 2200);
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
            <span
              aria-hidden="true"
              className="inline-block transition-transform duration-[280ms] ease-out-expo group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
            >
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
            <button type="button" onClick={copy} className={linkCls}>
              {labels.copyEmail}
            </button>
            <a href={site.resume} download className={linkCls}>
              {labels.resume}
            </a>
          </div>
        </div>
        <div className="flex basis-full flex-wrap items-center justify-between gap-4 border-t border-secondary-ink pt-4 text-[13px] text-footer-label print:border-hairline print:text-muted-foreground">
          <span>{labels.copyright}</span>
          <a href="#top" className={`${linkCls} text-[13px] print:hidden`}>
            {labels.backToTop} ↑
          </a>
        </div>
      </motion.footer>

      <div aria-live="polite" role="status" className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center print:hidden">
        <AnimatePresence>
          {toast && (
            <motion.div
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0, transition: { duration: DUR.ui, ease: EASE } }}
              exit={{ opacity: 0, transition: { duration: exit(DUR.ui), ease: EASE } }}
              className="rounded-[4px] border border-background bg-foreground px-4 py-2.5 text-[13px] font-medium text-background"
            >
              {labels.emailCopied}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
