import { Fragment, useRef, type CSSProperties, type MouseEvent } from "react";
import { motion, useAnimate, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { rows, site } from "@/content";
import { DEPTH, DUR, EASE, SWEEP } from "@/lib/motion";
import { useTouchHover, useTouchSweep } from "@/hooks/use-touch-hover";
import { HoverWords } from "./Panel";
import { SocialLinks } from "./SocialLinks";

/** Clips each name line for its rise; the extra bottom padding keeps descenders. */
const mask = "-mb-[0.12em] block overflow-hidden pb-[0.12em]";

/** Clips each tagline word for its rise; the bottom padding keeps descenders (the negative margin cancels it in layout). */
const wordMask = "-mb-[0.12em] inline-block overflow-hidden pb-[0.12em] align-bottom";

/** Hover feedback on each tagline word: a small grow from its centre that eases back on leave. On touch the same grow
 * comes from `data-grow` (styles.css), set by press-and-hold and the sweep. */
const wordGrow =
  "origin-center transition-[scale] duration-[280ms] ease-out-expo hover:scale-[1.035] motion-reduce:transition-none motion-reduce:hover:scale-100";

/** Tagline words start rising just after the name's dot lands (0.78s), one every 30ms. */
const TAGLINE_DELAY = 0.82;
const TAGLINE_STAGGER = 0.03;
const taglineWords = site.tagline.split(" ");

/** The link icons start dropping in as the tagline's last word settles. */
const LINKS_DELAY = TAGLINE_DELAY + (taglineWords.length - 1) * TAGLINE_STAGGER + DUR.reveal * 0.75;

/** The role line fades in at 0.88s; its "@" pops in just after, echoing the name's dot. */
const ROLE_AT_DELAY = 1.12;

/** Shared by the "@" and the logo: both sit in one grid cell and roll vertically on hover (CSS translate). They travel 1.5em, a full line, so the hidden one clears the cell. */
const slot =
  "col-start-1 row-start-1 block transition-[translate,opacity] duration-[280ms] ease-out-expo motion-reduce:translate-y-0! motion-reduce:transition-none";

/** Grows only the tagline word that `el` sits in (none when `el` is outside the tagline). */
function growWord(tagline: HTMLElement | null, el: Element | null) {
  if (!tagline) return;
  const word = el?.closest<HTMLElement>(".tagline-word");
  tagline.querySelectorAll<HTMLElement>(".tagline-word").forEach((w) => {
    if (w === word && tagline.contains(w)) w.dataset["grow"] = "";
    else delete w.dataset["grow"];
  });
}

/** On touch, the ripple sweeps line one, then line two as line one's wave leaves it. */
const SWEEP_LINE_TWO = SWEEP.at + site.nameLines[0].replace(/ /g, "").length * SWEEP.step;

const roleLogo = rows.find((r) => r.slug === site.role.slug)?.logo;

/** Opens the role's Index row through IndexList's hash handler. A plain link wouldn't fire `hashchange` when the URL
 * already ends in that hash (e.g. the row was opened then closed), so set it without a history entry and announce it. */
function openRole(e: MouseEvent<HTMLAnchorElement>) {
  e.preventDefault();
  window.history.replaceState(window.history.state, "", `#${site.role.slug}`);
  window.dispatchEvent(new HashChangeEvent("hashchange"));
}

/** Reduced motion: fade only. `y: 0` (instant) still matters: the server renders before the motion preference is
 * known, so the first paint can carry the full-motion start position (pushed down inside its mask). */
const reducedReveal = {
  initial: { opacity: 0 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.2, y: { duration: 0 } },
};

export function Hero() {
  const reduce = !!useReducedMotion();
  const [dot, animateDot] = useAnimate<HTMLSpanElement>();
  // The brand dot squashes onto the baseline, springs up, and settles: hover with a mouse, tap on touch.
  const bounce = () => {
    if (reduce || !dot.current) return;
    animateDot(
      dot.current,
      {
        scaleX: [1, 1.3, 0.85, 1.05, 1],
        scaleY: [1, 0.65, 1.2, 0.95, 1],
        y: ["0em", "0em", "-0.16em", "0em", "0em"],
      },
      { duration: DUR.bounce, ease: "easeOut", times: [0, 0.2, 0.5, 0.75, 1] },
    );
  };
  const line = (i: number) =>
    reduce
      ? reducedReveal
      : { initial: { y: "100%" }, animate: { y: 0 }, transition: { duration: DUR.hero, ease: EASE, delay: 0.15 + i * 0.09 } };
  const [l1, l2] = site.nameLines;

  // Touch: press-and-hold grows the word under the finger like the cursor does, and once the tagline has risen each
  // word grows in turn, once.
  const tagline = useRef<HTMLParagraphElement>(null);
  const clearGrow = () => growWord(tagline.current, null);
  const { handlers: taglineTouch, touching } = useTouchHover(tagline, (el) => growWord(tagline.current, el), clearGrow);
  useTouchSweep(tagline, LINKS_DELAY, SWEEP.wordStep, (i) => {
    const words = tagline.current?.querySelectorAll(".tagline-word");
    if (!words || touching() || i >= words.length) {
      if (!touching()) clearGrow();
      return false;
    }
    growWord(tagline.current, words[i]!);
    return true;
  });

  // Scroll depth: as the hero scrolls away, the name drifts up a little faster than the page (line one more than
  // line two) and fades slightly, so it recedes instead of sliding off flat. Progress runs 0 → 1 while the hero
  // travels from the top of the viewport to fully above it.
  const hero = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: hero, offset: ["start start", "end start"] });
  const drift1 = useTransform(scrollYProgress, [0, 1], ["0em", `-${DEPTH.drift}em`]);
  const drift2 = useTransform(scrollYProgress, [0, 1], ["0em", `-${DEPTH.drift * 0.55}em`]);
  const fade = useTransform(scrollYProgress, [0, 1], [1, DEPTH.fadeTo]);
  const driftLead = useTransform(scrollYProgress, [0, 1], ["0px", `-${DEPTH.lead}px`]);

  const wordRise = (i: number) =>
    reduce
      ? reducedReveal
      : {
          initial: { y: "110%" },
          animate: { y: 0 },
          transition: { duration: DUR.reveal, ease: EASE, delay: TAGLINE_DELAY + i * TAGLINE_STAGGER },
        };
  return (
    <section ref={hero} aria-label="Introduction" className="flex flex-col gap-8 pt-14 pb-10">
      <motion.h1
        data-motion
        style={reduce ? {} : { opacity: fade }}
        className="m-0 font-display text-[clamp(40px,13vw,184px)] leading-[0.86] font-semibold tracking-[-0.055em]">
        {/* Each mask also carries the scroll depth: line one drifts up faster than line two as the hero leaves. */}
        <motion.span data-motion className={mask} style={reduce ? {} : { y: drift1 }}>
          <motion.span data-motion className="block" {...line(0)}>
            <HoverWords text={l1} by="letter" sweepAt={SWEEP.at} />
          </motion.span>
        </motion.span>
        <motion.span data-motion className={mask} style={reduce ? {} : { y: drift2 }}>
          <motion.span data-motion className="block" {...line(1)}>
            <HoverWords text={l2} by="letter" sweepAt={SWEEP_LINE_TWO} />
            <motion.span
              data-motion
              className="inline-block origin-bottom text-brand"
              initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.3 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: reduce ? 0.2 : DUR.ui, ease: EASE, delay: reduce ? 0 : 0.78 }}
            >
              {/* Inner span owns the bounce so it never fights the entrance scale above. */}
              <span
                ref={dot}
                className="inline-block origin-bottom"
                onPointerEnter={(e) => e.pointerType === "mouse" && bounce()}
                onPointerDown={(e) => e.pointerType !== "mouse" && bounce()}
              >
                .
              </span>
            </motion.span>
          </motion.span>
        </motion.span>
      </motion.h1>
      {/* The row drifts with the scroll depth too, less than the name, so the hero recedes in layers. */}
      <motion.div
        data-motion
        style={reduce ? {} : { y: driftLead }}
        className="flex flex-wrap items-end justify-between gap-6"
      >
        {/* Each word rises through its own mask, a beat after the one before: the name's line rise, word by word. */}
        {/* The link icons drop in under the tagline once it has risen; hovering the text tucks them away. See .tagline-links. */}
        <div className="relative" style={{ "--links-delay": `${LINKS_DELAY}s` } as CSSProperties}>
          {/* Hover feedback: the word under the cursor grows a touch from its centre and settles back. The mask scales
              (not the word inside it), so the grow is never clipped. */}
          <p ref={tagline} {...taglineTouch} className="tagline-text m-0 max-w-[520px] text-xl leading-[1.45] font-medium">
            {taglineWords.map((word, i) => (
              <Fragment key={i}>
                <span className={`tagline-word ${wordMask} ${wordGrow}`}>
                  <motion.span data-motion className="inline-block" {...wordRise(i)}>
                    {word}
                  </motion.span>
                </span>
                {i < taglineWords.length - 1 ? " " : null}
              </Fragment>
            ))}
          </p>
          <SocialLinks className="tagline-links" />
        </div>
        <motion.p
          data-motion
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduce ? 0.2 : DUR.reveal, ease: EASE, delay: reduce ? 0 : 0.88 }}
          className="m-0 font-display text-[28px] font-medium tracking-[-0.02em]"
        >
          {/* Links to the role's Index row. Hover/focus: the "@" rolls up out of its slot as the company logo rolls in,
              and a brand underline draws under the company name. */}
          <a href={`#${site.role.slug}`} onClick={openRole} className="group/role text-foreground no-underline">
            {site.role.before}{" "}
            <motion.span
              data-motion
              className="inline-block origin-bottom"
              initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.3 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: reduce ? 0.2 : DUR.ui, ease: EASE, delay: reduce ? 0 : ROLE_AT_DELAY }}
            >
              <span className="inline-grid place-items-center overflow-hidden align-bottom text-brand">
                <span className={`${slot} group-hover/role:-translate-y-[1.5em] group-focus-visible/role:-translate-y-[1.5em] motion-reduce:group-hover/role:opacity-0 motion-reduce:group-focus-visible/role:opacity-0`}>
                  {site.role.at}
                </span>
                {roleLogo && (
                  <img
                    src={roleLogo.src}
                    alt=""
                    aria-hidden="true"
                    width={roleLogo.width}
                    height={roleLogo.height}
                    className={`${slot} size-[0.8em] translate-y-[1.5em] group-hover/role:translate-y-0 group-focus-visible/role:translate-y-0 motion-reduce:opacity-0 motion-reduce:group-hover/role:opacity-100 motion-reduce:group-focus-visible/role:opacity-100`}
                  />
                )}
              </span>
            </motion.span>{" "}
            <span className="relative inline-block">
              {site.role.after}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0.5 h-0.5 origin-left scale-x-0 bg-brand transition-[scale] duration-[280ms] ease-out-expo group-hover/role:scale-x-100 group-focus-visible/role:scale-x-100 motion-reduce:transition-none"
              />
            </span>
          </a>
        </motion.p>
      </motion.div>
    </section>
  );
}
