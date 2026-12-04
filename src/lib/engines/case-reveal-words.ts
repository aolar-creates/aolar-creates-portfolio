/*
  Text that lights up word by word while scrolling (`[data-reveal]` with `.rw` words
  rendered on the server). Reduced motion → everything lit at once (`.done`).
*/
export function mountRevealWords(root: HTMLElement, reducedMotion: boolean): () => void {
  const cleanups: (() => void)[] = [];
  root.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
    if (reducedMotion) {
      el.classList.add("done");
      return;
    }
    const ws = [...el.querySelectorAll<HTMLElement>(".rw")];
    const upd = () => {
      const r = el.getBoundingClientRect();
      const vh = innerHeight;
      const k = Math.max(0, Math.min(1, (vh * 0.82 - r.top) / (r.height + vh * 0.25)));
      const n = Math.round(k * ws.length);
      ws.forEach((w, i) => w.classList.toggle("lit", i < n));
    };
    upd();
    addEventListener("scroll", upd, { passive: true });
    addEventListener("resize", upd);
    cleanups.push(() => {
      removeEventListener("scroll", upd);
      removeEventListener("resize", upd);
    });
  });
  return () => cleanups.forEach((c) => c());
}
