"use client";

import { useEffect } from "react";
import { attachStackDepth } from "@/lib/engines/home-stack-depth";

/** Scales sticky work cards as the next one slides over them. Renders nothing. */
export function StackDepth() {
  useEffect(() => attachStackDepth(document.getElementById("work") ?? document), []);
  return null;
}
