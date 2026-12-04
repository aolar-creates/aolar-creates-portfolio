"use client";

import { THEME_COLOR } from "@/lib/site";

/*
  Light/dark switch with the circular "view transition" reveal of the original.
  The theme lives on <html data-theme> (set before paint by themeInitScript),
  so both icons are rendered and CSS shows the right one — no hydration mismatch.
*/

const reduceMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

function applyTheme() {
  const html = document.documentElement;
  const theme = html.dataset.theme === "dark" ? "light" : "dark";
  if (theme === "dark") html.dataset.theme = "dark";
  else html.dataset.theme = "light";
  try {
    localStorage.setItem("theme", theme);
  } catch {}
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", THEME_COLOR[theme]);
  document.querySelectorAll<HTMLElement>("[data-theme-toggle]").forEach((b) => {
    b.classList.remove("spin");
    void b.offsetWidth;
    b.classList.add("spin");
  });
}

function switchTheme(btn: HTMLElement) {
  const html = document.documentElement;
  if (reduceMotion()) return applyTheme();
  if (!document.startViewTransition) {
    html.classList.add("theme-fade");
    applyTheme();
    setTimeout(() => html.classList.remove("theme-fade"), 500);
    return;
  }
  const r = btn.getBoundingClientRect();
  const x = r.left + r.width / 2;
  const y = r.top + r.height / 2;
  const end = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  const vt = document.startViewTransition(applyTheme);
  vt.ready
    .then(() => {
      html.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${end}px at ${x}px ${y}px)`] },
        { duration: 700, easing: "cubic-bezier(.6,.05,.25,1)", pseudoElement: "::view-transition-new(root)" },
      );
    })
    .catch(() => {});
}

export function ThemeToggle({ label }: { label: string }) {
  return (
    <button
      type="button"
      className="themebtn"
      data-theme-toggle=""
      aria-label={label}
      title={label}
      onClick={(e) => switchTheme(e.currentTarget)}
    >
      <svg className="i-moon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />
      </svg>
      <svg className="i-sun" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="4.2" />
        <path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6" />
      </svg>
    </button>
  );
}
