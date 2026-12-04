import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { labels, site } from "@/content";
import { DUR, EASE, exit } from "@/lib/motion";

const fmt = () =>
  new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Los_Angeles",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date()) + " PT";

/** One character of the clock. When it changes, the new character rises in through a mask as the old one leaves up. */
function ClockChar({ char, reduce }: { char: string; reduce: boolean }) {
  const glyph = char === " " ? "\u00A0" : char;
  if (reduce) return <span className="inline-block">{glyph}</span>;
  return (
    <span className="relative inline-block overflow-hidden align-bottom">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={char}
          className="inline-block"
          initial={{ y: "100%" }}
          animate={{ y: 0, transition: { duration: DUR.ui, ease: EASE } }}
          exit={{ y: "-100%", transition: { duration: exit(DUR.ui), ease: EASE } }}
        >
          {glyph}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function Clock() {
  const reduce = !!useReducedMotion();
  const [time, setTime] = useState("");
  useEffect(() => {
    setTime(fmt());
    const id = window.setInterval(() => setTime(fmt()), 10_000);
    return () => window.clearInterval(id);
  }, []);
  const chars = [...time];
  return (
    <span className="inline-block min-w-[8ch] text-right tabular-nums">
      {time ? <span className="sr-only">{`${labels.clockPrefix} ${time}`}</span> : null}
      <span aria-hidden="true">
        {/* Keyed by position from the right, so " PM PT" stays put and only the changed digits roll. */}
        {time ? chars.map((c, i) => <ClockChar key={chars.length - i} char={c} reduce={reduce} />) : "\u00A0"}
      </span>
    </span>
  );
}

export function StatusDot() {
  return (
    <span className="relative inline-flex size-2 shrink-0" aria-hidden="true">
      <span className="status-ring absolute inset-0 rounded-full bg-brand" />
      <span className="relative size-2 rounded-full bg-brand" />
    </span>
  );
}

export function TopBar() {
  const reduce = useReducedMotion();
  const [first, rest] = site.topbarLeft.split(" — ");
  return (
    <motion.header
      data-motion
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: reduce ? 0.2 : DUR.reveal, ease: EASE }}
      className="flex items-center justify-between gap-3 border-b border-foreground py-5 text-[13px] font-medium"
    >
      <span>
        {first}
        <span className="hidden sm:inline"> — {rest}</span>
      </span>
      <span className="inline-flex items-center gap-2">
        <StatusDot />
        <span className="sr-only sm:not-sr-only">{site.status}</span>
        <span className="hidden text-muted-foreground sm:inline print:hidden" aria-hidden="true">·</span>
        <span className="hidden sm:inline print:hidden">
          <Clock />
        </span>
      </span>
    </motion.header>
  );
}
