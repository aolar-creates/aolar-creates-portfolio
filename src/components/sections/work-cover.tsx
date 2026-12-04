import Image from "next/image";
import type { CSSProperties } from "react";
import type { HomeProject } from "@/types/home";

/*
  Work card cover, v2 composition (original `coverHTML`, `cover2` branch — every
  live project has a `cover2`): metric top left, web screen, one or two phones.
*/

const DEFAULT_GRAD = ["#CFE1FC", "#E4EEFD", "#F3F7FE"];
const WEB_SIZES = "(max-width: 680px) 90vw, (max-width: 1100px) 45vw, 520px";
const PHONE_SIZES = "(max-width: 680px) 25vw, (max-width: 1100px) 12vw, 160px";

export function WorkCover({ p }: { p: HomeProject }) {
  const c2 = p.cover2;
  if (!c2) return null;
  const g = p.grad || DEFAULT_GRAD;
  const style = { "--g1": g[0], "--g2": g[1], "--g3": g[2] || g[1] } as CSSProperties;
  const cls = `scover cv2${c2.ph2 ? " cv2-two" : ""}${c2.ph ? "" : " cv2-nop"}`;
  return (
    <div className={cls} style={style} aria-hidden="true">
      <b className="cv2-m">{p.metric ? p.metric.value : ""}</b>
      {c2.web && (
        <div className="cv2-web">
          <Image src={c2.web} alt="" sizes={WEB_SIZES} quality={90} decoding="async" />
        </div>
      )}
      {c2.ph2 && (
        <div className="cv2-ph a">
          <i></i>
          <Image src={c2.ph2} alt="" sizes={PHONE_SIZES} quality={90} decoding="async" />
        </div>
      )}
      {c2.ph && (
        <div className="cv2-ph b">
          <i></i>
          <Image src={c2.ph} alt="" sizes={PHONE_SIZES} quality={90} decoding="async" />
        </div>
      )}
    </div>
  );
}
