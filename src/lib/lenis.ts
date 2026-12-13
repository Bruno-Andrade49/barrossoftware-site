import type Lenis from "lenis";

type ScrollToTarget = Parameters<Lenis["scrollTo"]>[0];
type ScrollToOptions = NonNullable<Parameters<Lenis["scrollTo"]>[1]>;

let instance: Lenis | null = null;
let active = 0;
let release = 0;
let guard = 0;
let bound = false;
let cleanup: (() => void) | null = null;

export const setLenis = (l: Lenis | null) => {
  instance = l;
};

export const getLenis = () => instance;

export const isProgrammaticScroll = () => active > 0;

const clear = () => {
  window.clearTimeout(release);
  window.clearTimeout(guard);
  cleanup?.();
  cleanup = null;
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

const resolveY = (target: ScrollToTarget, offset: number) => {
  if (typeof target === "number") return target + offset;
  if (typeof target === "string") {
    const el = document.querySelector(target);
    return el ? el.getBoundingClientRect().top + window.scrollY + offset : window.scrollY;
  }
  if (target instanceof Element) return target.getBoundingClientRect().top + window.scrollY + offset;
  return window.scrollY;
};

export const scrollToProgrammatic = (lenis: Lenis | null, target: ScrollToTarget, options: ScrollToOptions = {}) => {
  bind();
  clear();
  active = 1;
  const { onComplete, ...rest } = options;
  window.clearTimeout(guard);
  guard = window.setTimeout(clear, 8000);

  if (lenis) {
    const finish = () => {
      window.clearTimeout(release);
      release = window.setTimeout(clear, 450);
    };
    lenis.scrollTo(target, {
      ...rest,
      onComplete: (l) => {
        onComplete?.(l);
        finish();
      },
    });
    if (options.immediate) finish();
    return;
  }

  const y = Math.max(0, resolveY(target, options.offset ?? 0));
  let done = false;
  const finish = () => {
    if (done) return;
    done = true;
    window.removeEventListener("scrollend", finish);
    window.clearTimeout(fallback);
    onComplete?.(undefined as never);
    window.clearTimeout(release);
    release = window.setTimeout(clear, 450);
  };
  const fallback = window.setTimeout(finish, options.immediate ? 0 : 1200);
  cleanup = () => {
    done = true;
    window.removeEventListener("scrollend", finish);
    window.clearTimeout(fallback);
  };
  if (options.immediate) {
    window.scrollTo({ top: y, behavior: "instant" as ScrollBehavior });
    return;
  }
  window.addEventListener("scrollend", finish);
  window.scrollTo({ top: y, behavior: "smooth" });
};
