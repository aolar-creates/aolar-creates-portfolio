"use client";

import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

/** Non-hook check for imperative code (effects, engines). */
export const prefersReducedMotion = () => typeof window !== "undefined" && matchMedia(QUERY).matches;

/** `true` when the user asked the OS to reduce motion. `false` during SSR. */
export function useReducedMotion() {
  return useSyncExternalStore(
    (cb) => {
      const mq = matchMedia(QUERY);
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => matchMedia(QUERY).matches,
    () => false,
  );
}
