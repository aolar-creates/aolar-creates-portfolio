"use client";

import { useSyncExternalStore } from "react";

const noop = () => () => {};
const buildYear = new Date().getFullYear();

/** Current year, read in the browser so a static build never shows a stale one. */
export function CurrentYear() {
  const year = useSyncExternalStore(noop, () => new Date().getFullYear(), () => buildYear);
  return <span>© {year}</span>;
}

/** «To top ↑». */
export function ToTopButton({ label }: { label: string }) {
  return (
    <button type="button" className="totop" data-top="" onClick={() => scrollTo(0, 0)}>
      {label}
    </button>
  );
}
