import type { Metadata } from "next";
import { InlineScript } from "@/components/ui/inline-script";
import { NotFoundContent } from "@/components/ui/not-found-content";
import { themeInitScript } from "@/lib/site";
import "./globals.css";

/*
  404 for URLs that match no route (e.g. /ru/cases/unknown). It bypasses the
  [lang] root layout, so it brings its own <html>, styles and theme script.
*/
export const metadata: Metadata = {
  title: "404 — Alina Olar",
  robots: { index: false },
};

export default function GlobalNotFound() {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <InlineScript html={themeInitScript} />
      </head>
      <body>
        <NotFoundContent />
      </body>
    </html>
  );
}
