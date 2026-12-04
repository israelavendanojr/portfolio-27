export const EASE = [0.22, 1, 0.36, 1] as const;
export const DUR = { micro: 0.16, ui: 0.28, reveal: 0.52, hero: 0.8, bounce: 0.6 } as const;
/** Exits run ~60% as long as entrances. */
export const exit = (d: number) => d * 0.6;
/** Hero scroll depth: extra upward drift of the name (em, line one; line two drifts 55% of it), the opacity it fades
 * to, and the tagline row's drift (px), kept smaller so the hero recedes in layers. */
export const DEPTH = { drift: 0.35, fadeTo: 0.55, lead: 14 } as const;
/** Gap between rows when "Expand all" opens them one after another, in seconds. */
export const CASCADE = 0.06;
/** Touch-only ripple sweep across the hero name once it has risen: start time (s) and time per letter (s). */
export const SWEEP = { at: 1.05, step: 0.04 } as const;
