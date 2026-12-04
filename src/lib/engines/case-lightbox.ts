/*
  Lightbox for zoomable case media (`.mf.zoom .mbody`): click, Enter or Space opens a
  full-screen copy (videos get controls and play muted); click or Esc closes it and
  focus returns to the media. The page does not scroll while it is open.
*/
const LABEL = { ru: "Открыть на весь экран", en: "Open full screen" };

export function mountLightbox(root: HTMLElement, lang: "ru" | "en"): () => void {
  const targets = [...root.querySelectorAll<HTMLElement>(".mf.zoom .mbody, .lcover.media, .lcover.shotc .shotf")];
  let closeOpen: (() => void) | null = null;

  const open = (el: HTMLElement) => {
    const m = el.querySelector<HTMLImageElement | HTMLVideoElement>("img, video");
    if (!m || closeOpen) return;
    const lb = document.createElement("div");
    lb.className = "lbx";
    lb.setAttribute("role", "dialog");
    lb.setAttribute("aria-modal", "true");
    lb.tabIndex = -1;
    const c = m.cloneNode(true) as HTMLImageElement | HTMLVideoElement;
    if (c instanceof HTMLVideoElement) {
      c.removeAttribute("data-auto");
      c.controls = true;
      c.muted = true;
      c.play().catch(() => {});
    }
    lb.appendChild(c);
    document.body.appendChild(lb);
    document.body.style.overflow = "hidden";
    const raf = requestAnimationFrame(() => lb.classList.add("on"));
    lb.focus({ preventScroll: true });
    let timer = 0;
    const close = () => {
      cancelAnimationFrame(raf);
      lb.classList.remove("on");
      document.body.style.overflow = "";
      timer = window.setTimeout(() => lb.remove(), 300);
      document.removeEventListener("keydown", onKey);
      lb.removeEventListener("click", close);
      closeOpen = null;
      el.focus({ preventScroll: true });
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    lb.addEventListener("click", close);
    document.addEventListener("keydown", onKey);
    closeOpen = () => {
      close();
      clearTimeout(timer);
      lb.remove();
    };
  };

  const onClick = (e: Event) => open(e.currentTarget as HTMLElement);
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    e.preventDefault();
    open(e.currentTarget as HTMLElement);
  };
  targets.forEach((el) => {
    el.tabIndex = 0;
    el.setAttribute("role", "button");
    el.setAttribute("aria-label", LABEL[lang]);
    el.addEventListener("click", onClick);
    el.addEventListener("keydown", onKeyDown);
  });

  return () => {
    closeOpen?.();
    targets.forEach((el) => {
      el.removeEventListener("click", onClick);
      el.removeEventListener("keydown", onKeyDown);
    });
  };
}
