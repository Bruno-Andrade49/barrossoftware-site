import { useEffect, type DependencyList } from "react";
import { ScrollTrigger } from "./motion";

const queue: Array<() => void> = [];
let pending = false;
let touching = false;
let lastScroll = 0;
let watching = false;

const later = (cb: () => void) =>
  typeof window.requestIdleCallback === "function"
    ? window.requestIdleCallback(cb, { timeout: 1000 })
    : window.setTimeout(cb, 16);

function watch() {
  if (watching) return;
  watching = true;
  const down = () => {
    touching = true;
  };
  const up = () => {
    touching = false;
  };
  window.addEventListener("touchstart", down, { passive: true });
  window.addEventListener("touchend", up, { passive: true });
  window.addEventListener("touchcancel", up, { passive: true });
  window.addEventListener("scroll", () => (lastScroll = performance.now()), { passive: true });
}

export function refreshWhenQuiet() {
  if (touching || performance.now() - lastScroll < 250) {
    window.setTimeout(refreshWhenQuiet, 250);
    return;
  }
  ScrollTrigger.refresh();
}

function pump() {
  const job = queue.shift();
  if (job) {
    job();
    later(pump);
    return;
  }
  pending = false;
  refreshWhenQuiet();
}

export function useIdleEffect(effect: () => void | (() => void), deps: DependencyList) {
  useEffect(() => {
    watch();
    let alive = true;
    let cleanup: void | (() => void);
    queue.push(() => {
      if (alive) cleanup = effect();
    });
    if (!pending) {
      pending = true;
      later(pump);
    }
    return () => {
      alive = false;
      cleanup?.();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- as dependências vêm de quem chama
  }, deps);
}
