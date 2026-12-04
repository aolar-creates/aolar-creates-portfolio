/*
  Case table of contents (original caseMedia()): smooth scroll to a section,
  `.stuck` when the bar sticks to the top, and the active link follows the
  section in view (centred in the horizontally scrollable bar).
*/
export function mountCaseToc(root: HTMLElement, reducedMotion: boolean): () => void {
  const toc = root.querySelector<HTMLElement>(".ctoc");
  if (!toc) return () => {};
  const links = [...toc.querySelectorAll<HTMLAnchorElement>("a[data-to]")];

  const onClick = (e: MouseEvent) => {
    const a = (e.target as Element).closest<HTMLAnchorElement>("a[data-to]");
    if (!a) return;
    e.preventDefault();
    const el = document.getElementById(a.dataset.to || "");
    if (el) el.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
  };
  toc.addEventListener("click", onClick);

  const stuck = () => toc.classList.toggle("stuck", toc.getBoundingClientRect().top <= 11 && scrollY > 200);
  stuck();
  addEventListener("scroll", stuck, { passive: true });

  let io: IntersectionObserver | undefined;
  if (links.length && "IntersectionObserver" in window) {
    io = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          links.forEach((a) => {
            const on = a.dataset.to === en.target.id;
            a.classList.toggle("on", on);
            if (on) toc.scrollTo({ left: a.offsetLeft - toc.clientWidth / 2 + a.offsetWidth / 2, behavior: "smooth" });
          });
        }),
      { rootMargin: "-30% 0px -60% 0px" },
    );
    links.forEach((a) => {
      const el = document.getElementById(a.dataset.to || "");
      if (el) io!.observe(el);
    });
  }

  return () => {
    toc.removeEventListener("click", onClick);
    removeEventListener("scroll", stuck);
    io?.disconnect();
  };
}
