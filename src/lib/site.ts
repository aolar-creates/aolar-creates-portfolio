/**
 * Absolute site URL used for metadata (Open Graph, canonical, sitemap).
 * Set NEXT_PUBLIC_SITE_URL in production (e.g. https://alinaolar.com);
 * on Vercel the production domain is used as a fallback.
 */
export const siteUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000"),
);

export const THEME_COLOR = { light: "#ECEDF1", dark: "#0F1013" } as const;

/**
 * Runs before the first paint: applies the saved dark theme (no flash)
 * and keeps <meta name="theme-color"> in sync with it.
 */
export const themeInitScript = `try{if(localStorage.getItem("theme")==="dark"){document.documentElement.dataset.theme="dark";document.addEventListener("DOMContentLoaded",function(){var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute("content","${THEME_COLOR.dark}")})}}catch(e){}`;
