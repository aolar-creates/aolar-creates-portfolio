"use client";

import { useLayoutEffect } from "react";
import { LANG_SWITCH_KEY } from "./lang-switch";

/*
  Changing the [lang] segment re-mounts the root layout, which resets <body>.
  LangSwitch stores the scroll position before navigating; this restores it
  and re-applies `body.no-intro` so the hero intro animation is not replayed.
*/
export function LangSwitchRestore() {
  useLayoutEffect(() => {
    let saved: string | null = null;
    try {
      saved = sessionStorage.getItem(LANG_SWITCH_KEY);
      sessionStorage.removeItem(LANG_SWITCH_KEY);
    } catch {}
    if (saved == null) return;
    document.body.classList.add("no-intro");
    const y = Number(saved) || 0;
    window.scrollTo({ top: y, behavior: "instant" });
  }, []);
  return null;
}
