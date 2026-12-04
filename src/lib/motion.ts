export const EASE = [0.22, 1, 0.36, 1] as const;
export const DUR = { micro: 0.16, ui: 0.28, reveal: 0.52, hero: 0.8, bounce: 0.6 } as const;
/** Exits run ~60% as long as entrances. */
export const exit = (d: number) => d * 0.6;
/** Hero scroll depth: extra upward drift of the name (em, line one; line two drifts 55% of it), the opacity it fades
 * to, and the tagline row's drift (px), kept smaller so the hero recedes in layers. */
export const DEPTH = { drift: 0.35, fadeTo: 0.55, lead: 14 } as const;
/** Gap between rows when "Expand all" opens them one after another, in seconds. */
export const CASCADE = 0.06;
/** Touch-only sweeps (seconds, counted from when the text comes into view): the hero name's start, the summary's and
 * the stack line's starts, and the time per letter and per word. */
export const SWEEP = { at: 0.5, summary: 0.35, view: 0.4, step: 0.04, wordStep: 0.07 } as const;
/** Touch press-and-hold acting as hover: how long (s) a finger must stay within `slop` px before the page stops
 * scrolling under it. */
export const HOLD = { after: 0.14, slop: 8 } as const;
