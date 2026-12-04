import type { CSSProperties } from "react";

/**
 * Inline CSS custom properties (`--i`, `--k`, `--g1`…) exactly like the original
 * `style="--i:2"` strings. React serializes custom properties verbatim.
 */
export const vars = (v: Record<string, string | number | undefined>) => v as CSSProperties;
