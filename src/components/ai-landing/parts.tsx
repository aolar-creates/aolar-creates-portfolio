/*
  Small shared pieces of the AI landing: the stroke icon set (`ic()`), section
  pills with chapter numbers, agent tiles and the Darvis sparkle.
*/
import type { CSSProperties, ReactNode } from "react";
import { Ix } from "@/components/ui/iconsax";
import type { AilIcon } from "@/types/ai-landing";

const PATHS: Record<AilIcon, ReactNode> = {
  ok: <path d="M20 6 9 17l-5-5" />,
  doc: (
    <>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
      <path d="M14 2v6h6" />
    </>
  ),
  cal: (
    <>
      <rect x="3" y="4" width="18" height="18" rx="3" />
      <path d="M16 2v4M8 2v4M3 10h18" />
    </>
  ),
  chart: (
    <>
      <path d="M3 3v18h18" />
      <path d="M7 15l4-4 3 3 6-6" />
    </>
  ),
  spark: <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9Z" />,
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  chev: <path d="m9 18 6-6-6-6" />,
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </>
  ),
  folder: <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" />,
  list: <path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01" />,
  coin: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M9 9.5c0-1.4 1.3-2.5 3-2.5s3 1 3 2.3c0 3-6 1.7-6 4.9 0 1.4 1.3 2.3 3 2.3s3-1 3-2.5M12 5v2M12 17v2" />
    </>
  ),
  chat: <path d="M21 12a8.5 8.5 0 0 1-12.4 7.6L3 21l1.4-5.6A8.5 8.5 0 1 1 21 12Z" />,
  users: (
    <>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </>
  ),
  flag: <path d="M4 22V4M4 4h13l-2 4 2 4H4" />,
  route: (
    <>
      <circle cx="6" cy="19" r="3" />
      <circle cx="18" cy="5" r="3" />
      <path d="M6 16V9a4 4 0 0 1 4-4h5M18 8v7a4 4 0 0 1-4 4H9" />
    </>
  ),
};

/** Line icon (original `ic(k, s, w)`). */
export function Ic({ k, s = 18, w = 2 }: { k: AilIcon; s?: number; w?: number }) {
  return (
    <svg
      width={s}
      height={s}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={w}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {PATHS[k]}
    </svg>
  );
}

/** Section pill with its chapter number (`.x-pill` + `.x-chn`). */
export function Pill({ k, n, children }: { k: AilIcon; n?: number; children: ReactNode }) {
  return (
    <span className="x-pill">
      {n ? <b className="x-chn">{String(n).padStart(2, "0")}</b> : null}
      <Ic k={k} s={14} w={2.2} />
      {children}
    </span>
  );
}

/** Agent colours and Iconsax icons, in agent order (Darvis, tasks, reports, expenses, projects). */
export const AGT: [string, string, string][] = [
  ["#E7F0FD", "#2F74D0", "MagicStar"],
  ["#FFF6DA", "#8A6400", "TaskSquare"],
  ["#E3F5EC", "#1B7A4E", "Chart"],
  ["#FFEDE3", "#C2541B", "Wallet2"],
  ["#EEF1F5", "#0E1420", "Folder2"],
];

/** Agent tile (original `xtile(k, z)`). */
export function XTile({ k, z = 36 }: { k: number; z?: number }) {
  const [bg, fg, icon] = AGT[k];
  return (
    <i className="xc-tile" style={{ "--bg": bg, "--fg": fg, width: `${z}px`, height: `${z}px` } as CSSProperties}>
      <Ix name={icon} size={Math.round(z * 0.5)} />
    </i>
  );
}

const SPARK_D =
  "M13.06 3.98L14.55 7.34Q15.20 8.80 16.66 9.45L20.02 10.94Q22.40 12.00 20.02 13.06L16.66 14.55Q15.20 15.20 14.55 16.66L13.06 20.02Q12.00 22.40 10.94 20.02L9.45 16.66Q8.80 15.20 7.34 14.55L3.98 13.06Q1.60 12.00 3.98 10.94L7.34 9.45Q8.80 8.80 9.45 7.34L10.94 3.98Q12.00 1.60 13.06 3.98Z";

/** Blue Darvis sparkle (DSP2 / DS of the original). */
export function DarvisSpark({ size = 12 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="#2F74D0" aria-hidden="true">
      <path d={SPARK_D} />
    </svg>
  );
}

/** "Ask Darvis" bar of the app (`.xap`): plus, label, mic and the round Darvis button. */
export function AskBar({ label, cls, inner }: { label: string; cls: string; inner: "span" | "div" }) {
  const plus = (
    <i>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden="true">
        <path d="M12 5v14M5 12h14" />
      </svg>
    </i>
  );
  const mic = (
    <u>
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="9" y="3.5" width="6" height="11" rx="3" />
        <path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v2.5" />
      </svg>
    </u>
  );
  return (
    <div className={cls}>
      {inner === "span" ? (
        <span>
          {plus}
          {label}
          {mic}
        </span>
      ) : (
        <div className="xc-in">
          {plus}
          <span>{label}</span>
          {mic}
        </div>
      )}
      <b className="xap-o">
        <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
          <path d={SPARK_D} fill="#FFFFFF" />
        </svg>
      </b>
    </div>
  );
}
