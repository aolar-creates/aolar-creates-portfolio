"use client";

import { useSyncExternalStore } from "react";
import { person } from "@/content/site";

/*
  Local time in Almaty (HH:MM), refreshed every 15 s like the original `tick()`.
  Renders empty on the server (the page is static), the time appears on hydration.
*/
const format = () => {
  try {
    return new Intl.DateTimeFormat("ru-RU", { hour: "2-digit", minute: "2-digit", timeZone: person.timezone }).format(new Date());
  } catch {
    return new Date().toTimeString().slice(0, 5);
  }
};

const subscribe = (cb: () => void) => {
  const id = setInterval(cb, 15000);
  return () => clearInterval(id);
};

export function Clock({ className }: { className?: string }) {
  const time = useSyncExternalStore(subscribe, format, () => "");
  return (
    <span className={className} data-clock="">
      {time}
    </span>
  );
}
