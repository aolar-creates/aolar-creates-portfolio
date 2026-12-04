"use client";

import { useEffect } from "react";
import { countUp } from "@/lib/engines/count-up";
import { prefersReducedMotion } from "@/lib/hooks/use-reduced-motion";

/*
  Scroll reveal + count-up, ported from the original `observe()`.
  Elements opt in by having the `reveal` class in their server-rendered markup
  (so there is no flash before hydration). When an element enters the viewport
  it gets `.in`, and the numbers inside (`.res b, .rstats b, .bnums b`) count up.
  Mount once per page, after the content.
*/
export function RevealObserver({ countSelector = ".res b, .rstats b, .bnums b", extraCount }: { countSelector?: string; extraCount?: string }) {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".reveal");
    if (extraCount) document.querySelectorAll<HTMLElement>(extraCount).forEach(countUp);
    if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          const target = en.target as HTMLElement;
          target.classList.add("in");
          target.querySelectorAll<HTMLElement>(countSelector).forEach(countUp);
          io.unobserve(target);
        }),
      { rootMargin: "0px 0px -10% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [countSelector, extraCount]);
  return null;
}
