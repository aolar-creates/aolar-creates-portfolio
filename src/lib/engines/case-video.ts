/*
  Video prototypes (`video[data-auto]`) play only while at least 35 % visible and pause
  otherwise. Reduced motion → no autoplay, native controls instead.
*/
export function mountCaseVideos(root: HTMLElement, reducedMotion: boolean): () => void {
  const vids = [...root.querySelectorAll<HTMLVideoElement>("video[data-auto]")];
  if (!vids.length) return () => {};
  vids.forEach((v) => {
    v.muted = true; // React does not always serialize the `muted` attribute; autoplay needs it
    if (reducedMotion) v.controls = true;
  });
  if (reducedMotion || !("IntersectionObserver" in window)) return () => {};
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((en) => {
        const v = en.target as HTMLVideoElement;
        if (en.isIntersecting) v.play().catch(() => {});
        else v.pause();
      }),
    { threshold: 0.35 },
  );
  vids.forEach((v) => io.observe(v));
  return () => {
    io.disconnect();
    vids.forEach((v) => v.pause());
  };
}
