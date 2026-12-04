import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { DUR, EASE } from "@/lib/motion";

/** Section with a 1px ink top rule, a ~200px label column and a content column. */
export function Section({
  id,
  label,
  aside,
  children,
  ruleDelay,
  ruleOnView = false,
  className = "",
}: {
  id: string;
  label: string;
  aside?: ReactNode;
  children: ReactNode;
  /** Draws the top rule in from the left after this many seconds from page load. */
  ruleDelay?: number;
  /** Draws the top rule in when the section scrolls into view instead (ruleDelay then counts from that moment). */
  ruleOnView?: boolean;
  className?: string;
}) {
  const reduce = useReducedMotion();
  // Reduced motion still snaps scaleX to 1: the server's first paint can carry the full-motion scaleX: 0.
  const drawn = reduce ? { opacity: 1, scaleX: 1 } : { scaleX: 1 };
  return (
    <section aria-labelledby={`${id}-label`} className={`relative flex flex-wrap gap-x-12 gap-y-6 pt-5 ${className}`}>
      {ruleDelay === undefined && !ruleOnView ? (
        <div className="absolute inset-x-0 top-0 h-px bg-foreground" aria-hidden="true" />
      ) : (
        <motion.div
          data-motion
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-px origin-left bg-foreground"
          initial={reduce ? { opacity: 0 } : { scaleX: 0 }}
          {...(ruleOnView ? { whileInView: drawn, viewport: { once: true, amount: 0.3 } } : { animate: drawn })}
          transition={{
            duration: reduce ? 0.2 : DUR.hero,
            ease: EASE,
            delay: reduce ? 0 : (ruleDelay ?? 0),
            ...(reduce ? { scaleX: { duration: 0 } } : {}),
          }}
        />
      )}
      <div className="flex flex-[1_1_200px] flex-col items-start gap-1">
        <h2 id={`${id}-label`} className="m-0 text-[13px] font-semibold tracking-[0.08em] uppercase">
          {label}
        </h2>
        {aside}
      </div>
      <div className="min-w-0 flex-[999_1_640px]">{children}</div>
    </section>
  );
}
