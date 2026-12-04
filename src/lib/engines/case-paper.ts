/*
  Paper sheets blown by the wind from left to right over the «start» section of the
  docs case (original `.pfsec` WAAPI animation): smooth wind acceleration, sway and
  sheet flips. Replays when the section is re-entered from above. Off for reduced motion.
*/
export function mountPaperFly(root: HTMLElement, reducedMotion: boolean): () => void {
  if (reducedMotion || !("IntersectionObserver" in window) || !Element.prototype.animate) return () => {};
  const cleanups: (() => void)[] = [];

  root.querySelectorAll<HTMLElement>(".pfsec").forEach((s) => {
    const sheets = [...s.querySelectorAll<HTMLElement>(".paperfly i")];
    let anims: Animation[] = [];
    const fly = () => {
      anims.forEach((x) => x.cancel());
      const W = innerWidth;
      anims = sheets.map((el, k) => {
        const rnd = (n: number) => {
          const v = Math.sin((k + 1) * 12.9898 + n * 78.233) * 43758.5453;
          return v - Math.floor(v);
        };
        const dur = 3200 + rnd(1) * 1400;
        const delay = rnd(2) * 700 + k * 40;
        const amp = 16 + rnd(3) * 28;
        const freq = 0.8 + rnd(4) * 0.7;
        const ph = rnd(5) * 6.28;
        const lift = -40 - rnd(6) * 90;
        const spin = (rnd(7) > 0.5 ? 1 : -1) * (120 + rnd(8) * 200);
        const flip = 35 + rnd(9) * 30;
        const r0 = parseFloat(getComputedStyle(el).getPropertyValue("--r")) || 0;
        const frames: Keyframe[] = [];
        for (let i = 0; i <= 60; i++) {
          const t = i / 60;
          const ease = t * t * (3 - 2 * t) * 0.35 + t * 0.65; // soft wind acceleration and slow-down
          const x = -0.14 * W + ease * 1.3 * W;
          const y = lift * t + amp * Math.sin(6.283 * freq * t + ph) + 10 * Math.sin(6.283 * 3.1 * t + ph * 2);
          const rz = r0 + spin * ease + 8 * Math.sin(6.283 * 1.7 * t + ph);
          const rx = flip * Math.sin(6.283 * freq * 1.3 * t + ph);
          const ry = 0.6 * flip * Math.cos(6.283 * freq * 0.9 * t + ph);
          const o = t < 0.07 ? t / 0.07 : t > 0.9 ? (1 - t) / 0.1 : 1;
          frames.push({
            transform: `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${rz.toFixed(1)}deg) rotateX(${rx.toFixed(1)}deg) rotateY(${ry.toFixed(1)}deg)`,
            opacity: o.toFixed(3),
          });
        }
        return el.animate(frames, { duration: dur, delay, easing: "linear", fill: "both" });
      });
    };
    let seen = false;
    const io = new IntersectionObserver(
      ([en]) => {
        if (en.isIntersecting && !seen) {
          seen = true;
          fly();
        } else if (!en.isIntersecting && en.boundingClientRect.top > 0) seen = false; // replay when coming back from above
      },
      { threshold: 0.45 },
    );
    io.observe(s);
    cleanups.push(() => {
      io.disconnect();
      anims.forEach((x) => x.cancel());
    });
  });

  return () => cleanups.forEach((c) => c());
}
