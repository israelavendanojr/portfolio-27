import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { site } from "@/content";
import { DUR, EASE } from "@/lib/motion";

const fmt = () =>
  new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Los_Angeles",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date()) + " PT";

function Clock() {
  const [time, setTime] = useState("");
  useEffect(() => {
    setTime(fmt());
    const id = window.setInterval(() => setTime(fmt()), 10_000);
    return () => window.clearInterval(id);
  }, []);
  return (
    <span className="inline-block min-w-[8ch] text-right tabular-nums" aria-label={time ? `Pacific time ${time}` : undefined}>
      {time || "\u00A0"}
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
