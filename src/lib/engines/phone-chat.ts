import type { Locale } from "@/lib/i18n";
import type { PhoneIntent } from "@/types/home";

/*
  Pure helpers of the hero phone mini app, ported from the original
  `alIntent`, the "exp" branch of `alAnswer`, `alAsk` and `alConfetti`.
*/

/** Free-text question → intent: first intent (in object order) with a matching substring. */
export function matchIntent(text: string, keys: [PhoneIntent, string[]][]): PhoneIntent | null {
  const s = " " + text.toLowerCase() + " ";
  for (const [k, ws] of keys) if (ws.some((w) => s.includes(w))) return k;
  return null;
}

const ruPlural = (n: number, a: string, b: string, c: string) => {
  const k = n % 100;
  const d = n % 10;
  return k > 10 && k < 20 ? c : d === 1 ? a : d > 1 && d < 5 ? b : c;
};

/** Time since `start` (ISO date) as "1 год 6 месяцев" / "1 year 6 months". */
export function experienceDuration(start: string, lang: Locale, now = new Date()): string {
  const st = new Date(start + "T00:00:00");
  let m = (now.getFullYear() - st.getFullYear()) * 12 + now.getMonth() - st.getMonth();
  if (now.getDate() < st.getDate()) m--;
  const y = Math.floor(m / 12);
  const mo = m % 12;
  const parts =
    lang === "ru"
      ? [y ? `${y} ${ruPlural(y, "год", "года", "лет")}` : "", mo ? `${mo} ${ruPlural(mo, "месяц", "месяца", "месяцев")}` : ""]
      : [y ? `${y} year${y > 1 ? "s" : ""}` : "", mo ? `${mo} month${mo > 1 ? "s" : ""}` : ""];
  return parts.filter(Boolean).join(" ");
}

/** "Alina is typing…" delay before an answer appears. */
export const typingDelay = () => 900 + Math.random() * 400;

export interface ConfettiPiece {
  left: number;
  color: string;
  d: string;
  x: number;
  r: number;
  t: string;
  round: boolean;
}

const CONFETTI_COLORS = ["#0A84FF", "#5E5CE6", "#BF5AF2", "#64D2FF", "#FF9F0A", "#30D158", "#FF375F"];

/** 36 random confetti pieces (same distribution as the original). */
export const makeConfetti = (): ConfettiPiece[] =>
  Array.from({ length: 36 }, (_, k) => ({
    left: Math.random() * 100,
    color: CONFETTI_COLORS[k % CONFETTI_COLORS.length],
    d: (Math.random() * 0.6).toFixed(2),
    x: Math.round(Math.random() * 120 - 60),
    r: Math.round(Math.random() * 720 - 360),
    t: (1.6 + Math.random() * 1.2).toFixed(2),
    round: k % 3 === 0,
  }));
