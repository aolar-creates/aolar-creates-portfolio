import type { ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import { docsIllustrations } from "./decision-docs";
import { projectsIllustrations } from "./decision-projects";
import { audienceIllustrations } from "./audience";
import { painIllustrations } from "./pains";

/*
  Mini interface illustrations, ported from the original ILL (decision cards and the
  «chaos» Q&A scene), UILL (audience cards) and PNV (pains) template maps.
*/

type IllMap = Record<string, (lang: Locale) => ReactNode>;

const maps: Record<"decision" | "audience" | "pain", IllMap> = {
  decision: { ...docsIllustrations, ...projectsIllustrations },
  audience: audienceIllustrations,
  pain: painIllustrations,
};

export function Illustration({ set, name, lang }: { set: keyof typeof maps; name: string; lang: Locale }) {
  const render = maps[set][name];
  return render ? render(lang) : null;
}
