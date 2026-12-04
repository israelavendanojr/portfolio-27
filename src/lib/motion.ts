export const EASE = [0.22, 1, 0.36, 1] as const;
export const DUR = { micro: 0.16, ui: 0.28, reveal: 0.52, hero: 0.8, bounce: 0.6 } as const;
/** Exits run ~60% as long as entrances. */
export const exit = (d: number) => d * 0.6;
/** Gap between rows when "Expand all" opens them one after another, in seconds. */
export const CASCADE = 0.06;
