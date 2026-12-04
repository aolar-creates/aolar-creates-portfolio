import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The site is fully static (SSG via generateStaticParams). Cache Components is
  // intentionally off: it keeps previous routes mounted but hidden (<Activity>),
  // which conflicts with the page-level global selectors of the original design
  // (e.g. `html:has(#case)`) and with time-based animations.
  experimental: {
    // Styled 404 for unmatched URLs (src/app/global-not-found.tsx); the root layout lives under [lang].
    globalNotFound: true,
  },
  images: {
    qualities: [75, 90],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
