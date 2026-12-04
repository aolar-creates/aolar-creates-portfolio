import type { ReactNode } from "react";

/* Line icons of the hero phone mini app (original `aic()` + `AP` registry). */
export const PHONE_ICONS = {
  arr: <path d="M7 17 17 7M8 7h9v9" />,
  up: <path d="m5 12 7-7 7 7M12 19V5" />,
  spark: <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9Z" />,
  back: <path d="m15 18-6-6 6-6" />,
  send: (
    <>
      <path d="m22 2-7 20-4-9-9-4Z" />
      <path d="M22 2 11 13" />
    </>
  ),
  in: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="4" />
      <path d="M8 11v5M8 8v.01M12 16v-5M16 16v-3a2 2 0 0 0-4 0" />
    </>
  ),
  mail: (
    <>
      <rect x="2" y="4" width="20" height="16" rx="3" />
      <path d="m22 7-10 6L2 7" />
    </>
  ),
} satisfies Record<string, ReactNode>;

export type PhoneIconName = keyof typeof PHONE_ICONS;

export function PhoneIcon({ name, size = 20, stroke = 1.9 }: { name: PhoneIconName; size?: number; stroke?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {PHONE_ICONS[name]}
    </svg>
  );
}

/** Icon + brand colour for a contact link (original `linkIcon()`). */
export function linkIcon(url: string): [PhoneIconName, string] {
  return url.startsWith("mailto:")
    ? ["mail", "#FF9F0A"]
    : /t\.me/.test(url)
      ? ["send", "#2AABEE"]
      : /linkedin/.test(url)
        ? ["in", "#0A66C2"]
        : ["arr", "#5E5CE6"];
}
