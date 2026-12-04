"use client";

import { useEffect } from "react";
import type { Locale } from "@/lib/i18n";
import { prefersReducedMotion } from "@/lib/hooks/use-reduced-motion";
import { mountCarousels } from "@/lib/engines/case-carousel";
import { mountLightbox } from "@/lib/engines/case-lightbox";
import { mountMobilePhone } from "@/lib/engines/case-mobile-phone";
import { mountPaperFly } from "@/lib/engines/case-paper";
import { mountRevealWords } from "@/lib/engines/case-reveal-words";
import { mountCaseToc } from "@/lib/engines/case-toc";
import { mountCaseVideos } from "@/lib/engines/case-video";

/*
  Post-render behaviors of a long-read case page (original caseMedia() and the tail of
  renderCase()). They work on the server-rendered DOM of `#case`; every engine returns
  its own cleanup. Renders nothing.
*/
export function CaseEngines({ slug, lang }: { slug: string; lang: Locale }) {
  useEffect(() => {
    const root = document.getElementById("case");
    if (!root) return;
    const rm = prefersReducedMotion();
    const stops = [
      mountCaseToc(root, rm),
      mountPaperFly(root, rm),
      mountCarousels(root, rm),
      mountMobilePhone(root, rm),
      mountRevealWords(root, rm),
      mountCaseVideos(root, rm),
      mountLightbox(root, lang),
    ];
    return () => stops.forEach((stop) => stop());
  }, [slug, lang]);
  return null;
}
