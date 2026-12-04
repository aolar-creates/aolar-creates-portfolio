/*
  Decision carousel (`.dcar`): the arrows scroll by one card; an arrow is disabled at the edge.
  Also the «four tools → one project» arrow (`.cvh`) that draws itself once visible.
*/
export function mountCarousels(root: HTMLElement, reducedMotion: boolean): () => void {
  const cleanups: (() => void)[] = [];
  root.querySelectorAll<HTMLElement>(".dcar").forEach((car) => {
    const sec = car.closest("section");
    const prev = sec?.querySelector<HTMLButtonElement>(".dprev");
    const next = sec?.querySelector<HTMLButtonElement>(".dnext");
    if (!prev || !next) return;
    const step = () => (car.firstElementChild ? car.firstElementChild.getBoundingClientRect().width + 20 : 400);
    const upd = () => {
      prev.disabled = car.scrollLeft < 8;
      next.disabled = car.scrollLeft + car.clientWidth > car.scrollWidth - 8;
    };
    const behavior: ScrollBehavior = reducedMotion ? "auto" : "smooth";
    const goPrev = () => car.scrollBy({ left: -step(), behavior });
    const goNext = () => car.scrollBy({ left: step(), behavior });
    prev.addEventListener("click", goPrev);
    next.addEventListener("click", goNext);
    car.addEventListener("scroll", upd, { passive: true });
    addEventListener("resize", upd);
    upd();
    cleanups.push(() => {
      prev.removeEventListener("click", goPrev);
      next.removeEventListener("click", goNext);
      car.removeEventListener("scroll", upd);
      removeEventListener("resize", upd);
    });
  });

  root.querySelectorAll<HTMLElement>(".cvh").forEach((cv) => {
    const io = new IntersectionObserver(
      (es) => {
        if (es[0].isIntersecting) {
          cv.classList.add("go");
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(cv);
    cleanups.push(() => io.disconnect());
  });

  return () => cleanups.forEach((c) => c());
}
