export const BOOT_EVENT = "bs:boot-done";
export const BOOT_KEY = "bs_boot";

export const bootScript = `try{var d=document.documentElement;if(!/^\\/painel(\\/|$)/.test(location.pathname)&&!sessionStorage.getItem("${BOOT_KEY}")&&!matchMedia("(prefers-reduced-motion: reduce)").matches){d.dataset.boot="run";setTimeout(function(){if(d.dataset.boot){delete d.dataset.boot;dispatchEvent(new Event("${BOOT_EVENT}"))}},8000)}}catch(e){}`;

export const isBooting = () => typeof document !== "undefined" && document.documentElement.dataset.boot === "run";

export function whenBooted(cb: () => void) {
  if (!isBooting()) {
    cb();
    return () => {};
  }
  window.addEventListener(BOOT_EVENT, cb, { once: true });
  return () => window.removeEventListener(BOOT_EVENT, cb);
}
