"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { caseHref, type Locale } from "@/lib/i18n";

/** Old links pointed to "/#case-<slug>": send them to the case page. Renders nothing. */
export function LegacyHashRedirect({ lang, slugs }: { lang: Locale; slugs: string[] }) {
  const router = useRouter();
  useEffect(() => {
    const check = () => {
      const m = location.hash.match(/^#case-(.+)$/);
      const slug = m && decodeURIComponent(m[1]);
      if (slug && slugs.includes(slug)) router.replace(caseHref(lang, slug));
    };
    check();
    addEventListener("hashchange", check);
    return () => removeEventListener("hashchange", check);
  }, [lang, slugs, router]);
  return null;
}
