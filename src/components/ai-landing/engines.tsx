"use client";

import { useEffect } from "react";
import type { Locale } from "@/lib/i18n";
import { prefersReducedMotion } from "@/lib/hooks/use-reduced-motion";
import { mountAiHero } from "@/lib/engines/ai-hero";
import { mountAiAnatomy } from "@/lib/engines/ai-anatomy";
import { mountAiTimeline } from "@/lib/engines/ai-timeline";

/*
  Imperative behaviour of the AI landing that works on the server-rendered
  markup (mounted once, after the content): hero tunnel + fly loop, anatomy
  video sync, timeline typing, the small "go" reveals, the scroll reveal of
  sections (`.x-rv` → `.in`) and the rails offset (`--rt`).
*/

/** Adds `cls` to `el` once it is `threshold` visible. */
function onceVisible(el: Element | null, threshold: number, fn: () => void, cleanups: (() => void)[]) {
  if (!el) return;
  const io = new IntersectionObserver(
    (es) => {
      if (!es[0].isIntersecting) return;
      io.disconnect();
      fn();
    },
    { threshold },
  );
  io.observe(el);
  cleanups.push(() => io.disconnect());
}

export function AiLandingEngines({ lang }: { lang: Locale }) {
  useEffect(() => {
    const c = document.getElementById("case");
    if (!c) return;
    const rm = prefersReducedMotion();
    const cleanups: (() => void)[] = [];

    const hero = c.querySelector<HTMLElement>(".x-hero");
    if (hero) cleanups.push(mountAiHero(hero, lang, rm));

    // rails: vertical hairlines start under the hero
    const xx = c.querySelector<HTMLElement>(".x");
    if (xx && hero) {
      const rt = () => xx.style.setProperty("--rt", `${hero.offsetTop + hero.offsetHeight}px`);
      rt();
      const ro = new ResizeObserver(rt);
      ro.observe(hero);
      cleanups.push(() => ro.disconnect());
    }

    const an = c.querySelector<HTMLElement>(".an");
    if (an) cleanups.push(mountAiAnatomy(an, rm));

    const yr = c.querySelector<HTMLElement>(".x-yr");
    if (yr && !rm) cleanups.push(mountAiTimeline(yr));

    // quick facts: reveal + count-up 5 → 40 %
    const qfn = c.querySelector<HTMLElement>(".x-qfn");
    let raf = 0;
    onceVisible(qfn, 0.5, () => {
      qfn?.classList.add("go");
      const n = qfn?.querySelector<HTMLElement>(".x-qm-n");
      if (rm || !n) return;
      const t0 = performance.now(), D = 1400;
      const f = (now: number) => {
        const p = Math.min(1, (now - t0 - 500) / D);
        if (p > 0) n.textContent = String(Math.round(5 + 35 * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(f);
      };
      n.textContent = "5";
      raf = requestAnimationFrame(f);
    }, cleanups);
    cleanups.push(() => cancelAnimationFrame(raf));

    const xq = c.querySelector(".xq-wrap");
    onceVisible(xq, 0.4, () => xq?.classList.add("go"), cleanups);
    const xr = c.querySelector(".xr2");
    onceVisible(xr, 0.25, () => xr?.classList.add("go"), cleanups);

    // section reveal
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("in");
          io.unobserve(e.target);
        }),
      { threshold: 0.15 },
    );
    c.querySelectorAll(".x-rv").forEach((el) => io.observe(el));
    cleanups.push(() => io.disconnect());

    return () => cleanups.forEach((fn) => fn());
  }, [lang]);
  return null;
}
