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
  className = "",
}: {
  id: string;
  label: string;
  aside?: ReactNode;
  children: ReactNode;
  ruleDelay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <section aria-labelledby={`${id}-label`} className={`relative flex flex-wrap gap-x-12 gap-y-6 pt-5 ${className}`}>
      {ruleDelay === undefined ? (
        <div className="absolute inset-x-0 top-0 h-px bg-foreground" aria-hidden="true" />
      ) : (
        <motion.div
          data-motion
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-px origin-left bg-foreground"
          initial={reduce ? { opacity: 0 } : { scaleX: 0 }}
          animate={reduce ? { opacity: 1 } : { scaleX: 1 }}
          transition={{ duration: reduce ? 0.2 : DUR.hero, ease: EASE, delay: reduce ? 0 : ruleDelay }}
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
