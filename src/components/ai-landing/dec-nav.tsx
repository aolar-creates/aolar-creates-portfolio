"use client";

import type { MouseEvent } from "react";

/* Arrows of the decisions row: scroll the track by one card (app.js 1769–1770). */
const scroll = (e: MouseEvent<HTMLButtonElement>, dir: 1 | -1) => {
  const tr = e.currentTarget.closest("section")?.querySelector<HTMLElement>(".xd-track");
  if (!tr) return;
  const step = (tr.querySelector<HTMLElement>(".xd-c")?.offsetWidth || 360) + 16;
  tr.scrollBy({ left: dir * step, behavior: "smooth" });
};

export function DecNav() {
  return (
    <div className="x-bh-r xd-nav">
      <button type="button" className="xd-prev" aria-label="←" onClick={(e) => scroll(e, -1)}>
        ←
      </button>
      <button type="button" className="xd-next" aria-label="→" onClick={(e) => scroll(e, 1)}>
        →
      </button>
    </div>
  );
}
