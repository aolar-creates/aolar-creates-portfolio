/**
 * 3D tilt + moving glare of the hero phone on pointer move (original `alTilt`).
 * Disabled on touch-only devices and with reduced motion. Returns a cleanup.
 */
export function attachPhoneTilt(tile: HTMLElement): () => void {
  if (matchMedia("(hover: none), (prefers-reduced-motion: reduce)").matches) return () => {};
  const move = (e: PointerEvent) => {
    const d = tile.querySelector<HTMLElement>(".al-dev");
    if (!d) return;
    const r = tile.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    d.style.setProperty("--rx", `${(-y * 4).toFixed(2)}deg`);
    d.style.setProperty("--ry", `${(x * 6).toFixed(2)}deg`);
    d.style.setProperty("--gx", `${((x + 0.5) * 100).toFixed(1)}%`);
    d.style.setProperty("--gy", `${((y + 0.5) * 100).toFixed(1)}%`);
    d.classList.add("tilt");
  };
  const leave = () => {
    const d = tile.querySelector<HTMLElement>(".al-dev");
    if (!d) return;
    d.classList.remove("tilt");
    d.style.setProperty("--rx", "0deg");
    d.style.setProperty("--ry", "0deg");
  };
  tile.addEventListener("pointermove", move);
  tile.addEventListener("pointerleave", leave);
  return () => {
    tile.removeEventListener("pointermove", move);
    tile.removeEventListener("pointerleave", leave);
  };
}
