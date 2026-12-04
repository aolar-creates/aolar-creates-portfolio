"use client";

import { useCallback, useState, useSyncExternalStore } from "react";
import { experienceDuration } from "@/lib/engines/phone-chat";
import type { Locale } from "@/lib/i18n";

/*
  Small live pieces of the phone answers. They are rendered only on the client,
  when an answer appears in the chat.
*/

const formatTime = (timeZone: string) => {
  try {
    return new Intl.DateTimeFormat("ru-RU", { hour: "2-digit", minute: "2-digit", timeZone }).format(new Date());
  } catch {
    return new Date().toTimeString().slice(0, 5);
  }
};
const subscribeTime = (cb: () => void) => {
  const id = setInterval(cb, 15000);
  return () => clearInterval(id);
};

/** `<b data-clock>` with the local time in Almaty ("where" answer), same format as <Clock />. */
export function PhoneClockTime({ timeZone }: { timeZone: string }) {
  const snapshot = useCallback(() => formatTime(timeZone), [timeZone]);
  const time = useSyncExternalStore(subscribeTime, snapshot, () => "");
  return <b data-clock="">{time}</b>;
}

/** "In UI/UX design since June 2024 — 1 year 6 months so far." — computed when the answer appears. */
export function ExpSince({ template, start, lang }: { template: string; start: string; lang: Locale }) {
  const [text] = useState(() => template.replace("{dur}", experienceDuration(start, lang)));
  return <>{text}</>;
}
