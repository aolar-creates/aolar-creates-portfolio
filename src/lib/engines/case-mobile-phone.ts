/*
  Docs mobile block: a phone whose screen plays a 26-second scrubbed timeline of real
  app screens (three groups: upload → route → sign) driven by requestAnimationFrame
  while visible. The step texts on both sides follow the timeline (`.pa-son`).
  The phone viewport is laid out at 390 px and scaled to the frame (`--s`).
  Reduced motion → frame 0 only.
*/
type El = HTMLElement;

export function mountMobilePhone(root: HTMLElement, reducedMotion: boolean): () => void {
  const cleanups: (() => void)[] = [];

  root.querySelectorAll<El>(".mb").forEach((w) => {
    const st = w.querySelector<El>(".mb-st");
    const scr = w.querySelector<El>(".mb-scr");
    if (!st || !scr) return;
    const fit = () => {
      if (scr.offsetWidth) st.style.setProperty("--s", String(scr.offsetWidth / 390));
    };
    const ro = new ResizeObserver(fit);
    ro.observe(scr);
    fit();
    cleanups.push(() => ro.disconnect());
  });

  root.querySelectorAll<El>("[data-mfv]").forEach((mfv) => {
    const q = (sel: string) => mfv.querySelector<El>(sel)!;
    const E = (c: string) => q("." + c);
    const G = [q(".mf-g1"), q(".mf-g2"), q(".mf-g3")];
    const tap = q(".mfv-tap");
    const dot = tap.querySelector<El>("i")!;
    const ring = tap.querySelector<El>("u")!;
    const cl = (x: number) => Math.max(0, Math.min(1, x));
    const sg = (t: number, a: number, b: number) => cl((t - a) / (b - a));
    const eo = (x: number) => 1 - Math.pow(1 - x, 3);
    const ei = (x: number) => x * x * x;
    const eio = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
    const lr = (a: number, b: number, p: number) => a + (b - a) * p;

    // bottom sheet sliding up (and optionally down again), with its scrim
    const sheet = (el: El, sc: El | null, t: number, a: number, b: number, top: number, dn?: [number, number]) => {
      let p = eo(sg(t, a, b));
      if (dn) p *= 1 - ei(sg(t, dn[0], dn[1]));
      el.style.transform = `translateY(${((1 - p) * (844 - top + 20)).toFixed(1)}px)`;
      el.style.opacity = p > 0.001 ? "1" : "0";
      if (sc) sc.style.opacity = p.toFixed(3);
    };
    // iOS push transition: the new screen slides in, the old ones shift left and dim
    const push = (inn: El, outs: El[], t: number, a: number, b: number) => {
      const p = eio(sg(t, a, b));
      inn.style.transform = `translateX(${lr(390, 0, p).toFixed(1)}px)`;
      inn.style.opacity = p > 0.001 ? "1" : "0";
      outs.forEach((o) => {
        o.style.transform = `translateX(${lr(0, -117, p).toFixed(1)}px)`;
        o.style.filter = `brightness(${lr(1, 0.9, p).toFixed(3)})`;
      });
    };
    // finger taps: [time, x, y]
    const taps = (t: number, L: [number, number, number][]) => {
      let k: [number, number, number] | null = null;
      for (const p of L) if (t > p[0] - 0.5 && t < p[0] + 0.7) k = p;
      if (!k) {
        tap.style.opacity = "0";
        return;
      }
      tap.style.opacity = "1";
      tap.style.transform = `translate(${k[1]}px,${k[2]}px)`;
      const a = eo(sg(t, k[0] - 0.42, k[0] - 0.2));
      const o = 1 - ei(sg(t, k[0] + 0.15, k[0] + 0.42));
      const pr = t < k[0] ? lr(1, 0.8, sg(t, k[0] - 0.12, k[0])) : lr(0.8, 1, sg(t, k[0], k[0] + 0.16));
      dot.style.opacity = String(Math.min(a, o));
      dot.style.transform = `scale(${(pr * lr(1.25, 1, a)).toFixed(3)})`;
      const r = sg(t, k[0], k[0] + 0.55);
      ring.style.opacity = t < k[0] ? "0" : (0.85 * (1 - r)).toFixed(3);
      ring.style.transform = `scale(${lr(1, 2.3, eo(r)).toFixed(3)})`;
    };

    const D = [8, 8.5, 9.5];
    const TOT = 26;
    const R: ((t: number) => void)[] = [
      (t) => {
        sheet(E("mf-a2"), E("mf-s1"), t, 1.3, 1.78, 100);
        push(E("mf-a3"), [E("mf-a1"), E("mf-a2"), E("mf-s1")], t, 2.85, 3.35);
        const g = sg(t, 3.5, 5.3);
        E("mfv-glow").style.opacity = g > 0 && g < 1 ? (0.35 + 0.35 * Math.sin(g * Math.PI * 3)).toFixed(3) : "0";
        const f = eio(sg(t, 5.3, 5.9));
        E("mf-a4").style.opacity = f.toFixed(3);
        E("mf-a4").style.transform = `translateY(${lr(10, 0, f).toFixed(1)}px)`;
        taps(t, [
          [1.1, 348, 784],
          [2.5, 88, 372],
        ]);
      },
      (t) => {
        sheet(E("mf-b2"), E("mf-s2"), t, 1.15, 1.62, 412);
        push(E("mf-b3"), [E("mf-b1"), E("mf-b2"), E("mf-s2")], t, 2.6, 3.1);
        sheet(E("mf-b4"), E("mf-s3"), t, 4.45, 4.95, 107);
        if (t > 6.5) E("mf-b4").style.transform = `translateY(${(-6 * Math.sin(sg(t, 6.5, 6.9) * Math.PI)).toFixed(1)}px)`;
        taps(t, [
          [0.9, 264, 782],
          [2.3, 215, 682],
          [4.2, 264, 782],
          [6.5, 195, 781],
        ]);
      },
      (t) => {
        sheet(E("mf-c2"), null, t, 1.45, 1.92, 351, [3.45, 3.85]);
        sheet(E("mf-c3"), null, t, 3.95, 4.5, 289);
        E("mf-s4").style.opacity = eo(sg(t, 1.45, 1.92)).toFixed(3);
        const r = sg(t, 4.45, 5.3);
        E("mfv-ring").style.opacity = r > 0 && r < 1 ? (0.9 * (1 - r)).toFixed(3) : "0";
        E("mfv-ring").style.transform = `scale(${lr(0.8, 1.8, eo(r)).toFixed(3)})`;
        taps(t, [
          [1.2, 270, 782],
          [3.1, 195, 781],
        ]);
      },
    ];

    // step texts follow the timeline: step k starts at ST[k] seconds
    const mb = mfv.closest(".mb");
    const ST = [0, 3, 8, 16.5, 20.4, 26];
    const TX = mb ? [...mb.querySelectorAll<El>(".pmx-tx")] : [];
    let cur = -1;
    const steps = (T: number) => {
      if (!TX.length) return;
      const t = T % TOT;
      let k = 0;
      while (k < 4 && t >= ST[k + 1]) k++;
      if (k !== cur) {
        cur = k;
        TX.forEach((e) => e.classList.toggle("pa-son", Number(e.dataset.a) === k));
      }
    };
    const draw = (T: number) => {
      let t = T % TOT;
      let i = 0;
      while (t >= D[i]) {
        t -= D[i];
        i++;
      }
      G.forEach((g, k) => (g.style.visibility = k === i ? "visible" : "hidden"));
      R[i](t);
      steps(T);
    };

    draw(0);
    if (reducedMotion) return;
    let vis = false;
    let acc = 0;
    let last = 0;
    let raf = 0;
    const loop = (now: number) => {
      if (!vis) return;
      acc += Math.min(100, now - last) / 1000;
      last = now;
      draw(acc);
      raf = requestAnimationFrame(loop);
    };
    const io = new IntersectionObserver(
      (es) => {
        vis = es[0].isIntersecting;
        cancelAnimationFrame(raf);
        if (vis) {
          last = performance.now();
          raf = requestAnimationFrame(loop);
        }
      },
      { threshold: 0.2 },
    );
    io.observe(mfv);
    cleanups.push(() => {
      io.disconnect();
      cancelAnimationFrame(raf);
    });
  });

  return () => cleanups.forEach((c) => c());
}
