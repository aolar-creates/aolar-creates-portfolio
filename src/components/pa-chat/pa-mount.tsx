"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { startPaPmt, startPaSeg } from "@/lib/engines/pa-player";

type DataProps = { [key: `data-${string}`]: string | number | boolean | undefined };

export type PaMountProps = {
  /** "pmt": Projects case stage (.pa-pmt); "seg": AI landing agents segment (.xv-seg2). */
  kind: "pmt" | "seg";
  className?: string;
  children: ReactNode;
} & DataProps;

/** Wrapper that plays the PA chat phones rendered inside it (replaces the original 400 ms mount polling). */
export function PaMount({ kind, className, children, ...data }: PaMountProps) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    return kind === "pmt" ? startPaPmt(el) : startPaSeg(el);
  }, [kind]);
  return <div ref={ref} className={className} {...data}>{children}</div>;
}
