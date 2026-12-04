"use client";

/*
  Inline <script> that runs only from the server-rendered HTML (before paint).
  On the client it is rendered inert (type="text/plain"), which avoids React's
  "script tag while rendering" warning when the layout re-renders.
  Pattern from the Next.js guide "Preventing flash before hydration".
*/
export function InlineScript({ html }: { html: string }) {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
