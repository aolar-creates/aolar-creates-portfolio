import { prefersReducedMotion } from "@/lib/hooks/use-reduced-motion";

/**
 * Animates a number inside an element from 0 to its value (900 ms, ease-out),
 * keeping prefix/suffix and a decimal comma. Ported from the original `countUp()`.
 */
export function countUp(el: HTMLElement) {
  if (el.querySelector(".ndash")) return;
  const raw = el.dataset.v || el.textContent || "";
  el.dataset.v = raw;
  const m = raw.match(/^(\D*)(\d+(?:[.,]\d+)?)(.*)$/);
  if (!m || prefersReducedMotion()) return;
  const [, pre, num, post] = m;
  const dec = num.includes(",") || num.includes(".") ? 1 : 0;
  const target = parseFloat(num.replace(",", "."));
  const t0 = performance.now();
  const dur = 900;
  const step = (now: number) => {
    const k = Math.min(1, (now - t0) / dur);
    const e = 1 - Math.pow(1 - k, 3);
    let v = (target * e).toFixed(dec);
    if (num.includes(",")) v = v.replace(".", ",");
    el.textContent = pre + v + post;
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
