/*
  «Anatomy of the home» (app.js 1819–1846): the callout matching the video's
  current time is highlighted (`.on`, earlier ones `.past`), SVG connector
  lines from each callout to its spot on the phone are redrawn on resize
  (desktop only), a click on a callout seeks the video there, and the video
  plays only while the block is visible.
  Reduced motion: no autoplay — the video starts only from a callout click.
*/
const NS = "http://www.w3.org/2000/svg";

export function mountAiAnatomy(an: HTMLElement, reduced: boolean): () => void {
  const v = an.querySelector<HTMLVideoElement>(".an-ph video");
  const st = an.querySelector<HTMLElement>(".an-st");
  const svg = an.querySelector<SVGSVGElement>(".an-svg");
  if (!v || !st || !svg) return () => {};
  const C = [...an.querySelectorAll<HTMLElement>(".an-c")].sort((a, b) => +(a.dataset.i ?? 0) - +(b.dataset.i ?? 0));
  let cur = -1, raf = 0, vis = false;

  const tick = () => {
    const t = v.currentTime || 0;
    let k = 0;
    C.forEach((el, i) => {
      if (t + 0.05 >= +(el.dataset.t ?? 0)) k = i;
    });
    if (k === cur) return;
    cur = k;
    C.forEach((el, i) => {
      el.classList.toggle("on", i === k);
      el.classList.toggle("past", i < k);
    });
    svg.querySelectorAll<SVGGElement>(".an-g").forEach((g) => {
      const i = +(g.dataset.i ?? 0);
      g.classList.toggle("on", i === k);
      g.classList.toggle("past", i < k);
    });
  };

  const draw = () => {
    const sr = st.getBoundingClientRect(), pr = v.getBoundingClientRect();
    svg.setAttribute("viewBox", `0 0 ${sr.width} ${sr.height}`);
    svg.replaceChildren();
    if (matchMedia("(max-width: 900px)").matches) return;
    C.forEach((el) => {
      const L = el.closest(".an-col.l"), col = el.parentElement as HTMLElement, cr = col.getBoundingClientRect();
      const li = [...el.querySelectorAll<HTMLElement>(".an-ul li")];
      const yOf = (f: number) => pr.top - sr.top + f * pr.height, ty = yOf(+(el.dataset.y ?? 0));
      const want = li.length ? (yOf(+(li[0].dataset.y ?? 0)) + yOf(+(li[li.length - 1].dataset.y ?? 0))) / 2 - el.offsetHeight / 2 : ty - 30;
      el.style.top = Math.max(0, Math.min(cr.height - el.offsetHeight, want - (cr.top - sr.top))) + "px";
      const r = el.getBoundingClientRect(), ex = L ? pr.left - sr.left - 10 : pr.right - sr.left + 10;
      const line = (sx: number, sy: number, ey: number, k: number, cls = "") => {
        const g = document.createElementNS(NS, "g");
        g.setAttribute("class", "an-g" + cls);
        g.dataset.i = el.dataset.i;
        g.style.setProperty("--d", k * 0.22 + "s");
        const path = document.createElementNS(NS, "path");
        path.setAttribute("d", `M${sx} ${sy} C${(sx + ex) / 2} ${sy}, ${(sx + ex) / 2} ${ey}, ${ex} ${ey}`);
        path.setAttribute("pathLength", "100");
        g.appendChild(path);
        ([["an-s", sx, sy, 2.5], ["an-r", ex, ey, 7], ["an-d", ex, ey, 3.5]] as const).forEach(([c0, x0, y0, rr]) => {
          const ci = document.createElementNS(NS, "circle");
          ci.setAttribute("cx", String(x0));
          ci.setAttribute("cy", String(y0));
          ci.setAttribute("r", String(rr));
          ci.setAttribute("class", c0);
          g.appendChild(ci);
        });
        svg.appendChild(g);
      };
      const sx = L ? r.right - sr.left + 8 : r.left - sr.left - 8;
      if (li.length)
        li.forEach((it, k) => {
          const q = (it.querySelector("em") as HTMLElement).getBoundingClientRect();
          line(sx, q.top + q.height / 2 - sr.top, yOf(+(it.dataset.y ?? 0)), k + 1, " sub");
        });
      else line(sx, r.top - sr.top + 22, ty, 0);
    });
    cur = -1;
    tick();
  };

  const loop = () => {
    tick();
    raf = requestAnimationFrame(loop);
  };
  const seek = (t: number) => {
    try {
      v.currentTime = t + 0.05;
      v.play().catch(() => {});
    } catch {}
  };
  const onClick = (e: Event) => seek(+((e.currentTarget as HTMLElement).dataset.t ?? 0));
  C.forEach((el) => el.addEventListener("click", onClick));

  const ro = new ResizeObserver(draw);
  ro.observe(st);
  v.addEventListener("loadeddata", draw);
  draw();
  const io = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        vis = e.isIntersecting;
        cancelAnimationFrame(raf);
        if (vis) {
          raf = requestAnimationFrame(loop);
          if (!reduced) v.play().catch(() => {});
        } else v.pause();
      }),
    { threshold: 0.2 },
  );
  io.observe(an);

  return () => {
    cancelAnimationFrame(raf);
    ro.disconnect();
    io.disconnect();
    v.removeEventListener("loadeddata", draw);
    C.forEach((el) => el.removeEventListener("click", onClick));
    v.pause();
  };
}
