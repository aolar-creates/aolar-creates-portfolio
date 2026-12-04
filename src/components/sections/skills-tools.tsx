"use client";

import { useState } from "react";

/* Tool chips under the skills grid: the first five are visible, «+N» shows the rest. */
export function SkillsTools({ tools, showAll, less }: { tools: string[]; showAll: string; less: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`skl-t${open ? " sk-open" : ""}`}>
      {tools.map((x, k) => (
        <span key={x} className={k >= 5 ? "more" : undefined}>
          {x}
        </span>
      ))}
      {tools.length > 5 && (
        <button type="button" className="skl-plus" onClick={() => setOpen((o) => !o)} aria-label={showAll} aria-expanded={open}>
          <b>+{tools.length - 5}</b>
          <i>{less}</i>
        </button>
      )}
    </div>
  );
}
