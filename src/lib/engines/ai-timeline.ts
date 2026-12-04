/*
  Timeline (app.js 1772–1776): when the year grid becomes visible, the columns
  appear year by year and each event text types itself in (14 ms/char) over a
  ghost copy of the full text. Not started under reduced motion (text stays static).
*/
const H = (x: string) => x.replace(/[&<>]/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[m] as string);

export function mountAiTimeline(yr: HTMLElement): () => void {
  const cols = [...yr.querySelectorAll<HTMLElement>(".x-yr-c")];
  const spans = [...yr.querySelectorAll<HTMLElement>(".x-yr-e span")];
  const TX = spans.map((e) => e.textContent ?? "");
  let alive = true;
  const timers = new Set<number>();
  const W = (ms: number) =>
    new Promise<void>((r) => {
      const id = window.setTimeout(() => {
        timers.delete(id);
        r();
      }, ms);
      timers.add(id);
    });

  yr.classList.add("ty");
  spans.forEach((e, i) => (e.innerHTML = `<i class="gh">${H(TX[i])}</i>`));

  const io = new IntersectionObserver(
    async (es) => {
      if (!es[0].isIntersecting) return;
      io.disconnect();
      for (const col of cols) {
        col.classList.add("in");
        await W(260);
        if (!alive) return;
        for (const e of col.querySelectorAll<HTMLElement>(".x-yr-e")) {
          const sp = e.querySelector("span") as HTMLElement, txt = TX[spans.indexOf(sp)];
          e.classList.add("in", "typing");
          for (let k = 1; k <= txt.length; k++) {
            sp.innerHTML = `${H(txt.slice(0, k))}<i class="tc"></i><i class="gh">${H(txt.slice(k))}</i>`;
            await W(14);
            if (!alive) return;
          }
          sp.textContent = txt;
          e.classList.remove("typing");
          await W(90);
          if (!alive) return;
        }
      }
      yr.classList.add("done");
    },
    { threshold: 0.35 },
  );
  io.observe(yr);

  return () => {
    alive = false;
    io.disconnect();
    timers.forEach((id) => clearTimeout(id));
    // restore the static text so a remount starts from a clean state
    spans.forEach((e, i) => (e.textContent = TX[i]));
    yr.classList.remove("ty", "done");
    cols.forEach((c) => c.classList.remove("in"));
    yr.querySelectorAll(".x-yr-e").forEach((e) => e.classList.remove("in", "typing"));
  };
}
