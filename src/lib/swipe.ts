import { useSyncExternalStore } from "react";

const QUERY = "(pointer: coarse), (max-width: 767px)";

const subscribe = (cb: () => void) => {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

export const useMobile = () =>
  useSyncExternalStore(subscribe, () => window.matchMedia(QUERY).matches, () => false);

export function watchSwipe(
  track: HTMLElement,
  items: HTMLElement[],
  hint: HTMLElement | null,
  onChange: (index: number, progress: number) => void = () => {},
) {
  let frame = 0;
  let gone = false;
  const update = () => {
    frame = 0;
    const box = track.getBoundingClientRect();
    const mid = box.left + box.width / 2;
    let best = 0;
    let bestD = Infinity;
    items.forEach((el, k) => {
      const r = el.getBoundingClientRect();
      const d = Math.abs(r.left + r.width / 2 - mid);
      if (d < bestD) [best, bestD] = [k, d];
    });
    const max = track.scrollWidth - track.clientWidth;
    onChange(best, max > 0 ? Math.min(1, track.scrollLeft / max) : 0);
    if (!gone && track.scrollLeft > 8) {
      gone = true;
      hint?.setAttribute("data-gone", "true");
    }
  };
  const onScroll = () => {
    if (!frame) frame = requestAnimationFrame(update);
  };
  track.addEventListener("scroll", onScroll, { passive: true });
  update();
  return () => {
    track.removeEventListener("scroll", onScroll);
    if (frame) cancelAnimationFrame(frame);
  };
}
