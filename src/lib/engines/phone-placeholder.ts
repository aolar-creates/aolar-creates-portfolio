import { prefersReducedMotion } from "@/lib/hooks/use-reduced-motion";

/**
 * Rotating hint inside the empty phone input (original `alType`):
 * each question stays 2.6 s, then fades out (0.38 s) and the next one fades in.
 * `data-full` keeps the current hint: submitting an empty input asks it.
 * Reduced motion → the first hint, static. Returns a cleanup.
 */
export function startPlaceholderRotation(el: HTMLElement, list: string[]): () => void {
  if (!list.length) return () => {};
  if (prefersReducedMotion()) {
    el.textContent = list[0];
    el.dataset.full = list[0];
    return () => {};
  }
  let k = 0;
  let timer: ReturnType<typeof setTimeout>;
  const show = () => {
    const q = list[k % list.length];
    k++;
    el.textContent = q;
    el.dataset.full = q;
    el.classList.remove("out", "in");
    void el.offsetWidth;
    el.classList.add("in");
    timer = setTimeout(hide, 2600);
  };
  const hide = () => {
    el.classList.remove("in");
    el.classList.add("out");
    timer = setTimeout(show, 380);
  };
  show();
  return () => clearTimeout(timer);
}
