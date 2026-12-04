import { prefersReducedMotion } from "@/lib/hooks/use-reduced-motion";

/**
 * Depth effect of the sticky work stack (original `stackUpdate`): a card that
 * the next card slides over shrinks to 96.5 %. Off on mobile (≤ 680 px) and
 * with reduced motion. Returns a cleanup that also resets the transforms.
 */
export function attachStackDepth(root: ParentNode = document): () => void {
  const cards = () => [...root.querySelectorAll<HTMLElement>(".scard")];
  const update = () => {
    const list = cards();
    const reduce = prefersReducedMotion();
    list.forEach((c, i) => {
      const next = list[i + 1];
      if (!next || reduce || innerWidth <= 680 || !c.offsetHeight) {
        c.style.transform = "";
        return;
      }
      const d = next.getBoundingClientRect().top - c.getBoundingClientRect().top;
      const k = Math.min(1, Math.max(0, 1 - d / c.offsetHeight));
      c.style.transform = k ? `scale(${1 - k * 0.035})` : "";
    });
  };
  let raf = 0;
  const onScroll = () => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(update);
  };
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", update);
  update();
  return () => {
    cancelAnimationFrame(raf);
    removeEventListener("scroll", onScroll);
    removeEventListener("resize", update);
    cards().forEach((c) => (c.style.transform = ""));
  };
}
