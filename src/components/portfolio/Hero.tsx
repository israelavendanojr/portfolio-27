import { motion, useReducedMotion } from "framer-motion";
import { site } from "@/content";
import { DUR, EASE } from "@/lib/motion";

export function Hero() {
  const reduce = !!useReducedMotion();
  const line = (i: number) =>
    reduce
      ? { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 0.2 } }
      : { initial: { y: "100%" }, animate: { y: 0 }, transition: { duration: DUR.hero, ease: EASE, delay: 0.15 + i * 0.09 } };
  const [l1, l2] = site.nameLines;
  return (
    <section aria-label="Introduction" className="flex flex-col gap-8 pt-14 pb-10">
      <h1 className="m-0 font-display text-[clamp(64px,13vw,184px)] leading-[0.86] font-semibold tracking-[-0.055em]">
        <span className="-mb-[0.12em] block overflow-hidden pb-[0.12em]">
          <motion.span data-motion className="block" {...line(0)}>
            {l1}
          </motion.span>
        </span>
        <span className="-mb-[0.12em] block overflow-hidden pb-[0.12em]">
          <motion.span data-motion className="block" {...line(1)}>
            {l2}
            <motion.span
              data-motion
              className="inline-block origin-bottom text-brand"
              initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.3 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: reduce ? 0.2 : DUR.ui, ease: EASE, delay: reduce ? 0 : 0.78 }}
            >
              .
            </motion.span>
          </motion.span>
        </span>
      </h1>
      <motion.div
        data-motion
        initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduce ? 0.2 : DUR.reveal, ease: EASE, delay: reduce ? 0 : 0.88 }}
        className="flex flex-wrap items-end justify-between gap-6"
      >
        <p className="m-0 max-w-[520px] text-xl leading-[1.45] font-medium">{site.tagline}</p>
        <p className="m-0 font-display text-[28px] font-medium tracking-[-0.02em]">
          {site.role.before} <span className="text-brand">{site.role.at}</span> {site.role.after}
        </p>
      </motion.div>
    </section>
  );
}
