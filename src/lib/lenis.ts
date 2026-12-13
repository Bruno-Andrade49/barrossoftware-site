import type Lenis from "lenis";

type ScrollToTarget = Parameters<Lenis["scrollTo"]>[0];
type ScrollToOptions = NonNullable<Parameters<Lenis["scrollTo"]>[1]>;

let instance: Lenis | null = null;
let active = 0;
let release = 0;
let guard = 0;
let bound = false;

export const setLenis = (l: Lenis | null) => {
  instance = l;
};

export const getLenis = () => instance;

export const isProgrammaticScroll = () => active > 0;

const clear = () => {
  window.clearTimeout(release);
  window.clearTimeout(guard);
  active = 0;
};

const bind = () => {
  if (bound || typeof window === "undefined") return;
  bound = true;
  const stop = () => active > 0 && clear();
  window.addEventListener("touchstart", stop, { passive: true });
  window.addEventListener("wheel", stop, { passive: true });
  window.addEventListener("keydown", stop);
};

export const scrollToProgrammatic = (lenis: Lenis, target: ScrollToTarget, options: ScrollToOptions = {}) => {
  bind();
  clear();
  active = 1;
  const finish = () => {
    window.clearTimeout(release);
    release = window.setTimeout(clear, 450);
  };
  window.clearTimeout(guard);
  guard = window.setTimeout(clear, 8000);
  const { onComplete, ...rest } = options;
  lenis.scrollTo(target, {
    ...rest,
    onComplete: (l) => {
      onComplete?.(l);
      finish();
    },
  });
  if (options.immediate) finish();
};
