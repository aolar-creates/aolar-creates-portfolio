"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

/*
  Sticky chapter navigation of the AI landing (`.ctoc.x-toc`, app.js 1571–1581):
  smooth-scrolls to a section, gets `.stuck` once pinned, and highlights the
  section in the middle of the viewport (scrolling itself to keep it in view).
*/
export function AiToc({ label, backHref, backLabel, back, items }: { label: string; backHref: string; backLabel: string; back: string; items: [string, string][] }) {
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    const links = [...nav.querySelectorAll<HTMLAnchorElement>("a[data-to]")];
    const st = () => nav.classList.toggle("stuck", nav.getBoundingClientRect().top <= 11 && scrollY > 200);
    st();
    addEventListener("scroll", st, { passive: true });
    const io = new IntersectionObserver(
      (ens) =>
        ens.forEach((en) => {
          if (!en.isIntersecting) return;
          links.forEach((a) => {
            const on = a.dataset.to === en.target.id;
            a.classList.toggle("on", on);
            if (on) nav.scrollTo({ left: a.offsetLeft - nav.clientWidth / 2 + a.offsetWidth / 2, behavior: "smooth" });
          });
        }),
      { rootMargin: "-40% 0px -55% 0px" },
    );
    items.forEach(([id]) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => {
      removeEventListener("scroll", st);
      io.disconnect();
    };
  }, [items]);

  return (
    <nav className="ctoc x-toc" aria-label={label} ref={navRef}>
      <Link href={backHref} className="ctoc-back" aria-label={backLabel}>
        <span aria-hidden="true">←</span>
        {back}
      </Link>
      {items.map(([id, lb]) => (
        <a
          href={`#${id}`}
          data-to={id}
          key={id}
          onClick={(e) => {
            e.preventDefault();
            const t = document.getElementById(id);
            if (t) scrollTo({ top: t.getBoundingClientRect().top + scrollY - 76, behavior: "smooth" });
          }}
        >
          {lb}
        </a>
      ))}
    </nav>
  );
}
