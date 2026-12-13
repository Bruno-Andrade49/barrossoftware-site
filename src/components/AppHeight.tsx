"use client";

import { useEffect } from "react";

export function AppHeight() {
  useEffect(() => {
    if (!window.matchMedia("(pointer: coarse)").matches) return;
    const root = document.documentElement;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const apply = () => {
      root.style.setProperty("--app-h", `${height}px`);
      root.toggleAttribute("data-vh760", height <= 760);
      root.toggleAttribute("data-vh700", height <= 700);
      root.toggleAttribute("data-vh640", height <= 640);
      root.toggleAttribute("data-vh560", height <= 560);
    };
    apply();
    const onResize = () => {
      if (window.innerWidth !== width) {
        width = window.innerWidth;
        height = window.innerHeight;
        apply();
      }
    };
    const onOrientation = () => {
      window.setTimeout(() => {
        width = window.innerWidth;
        height = window.innerHeight;
        apply();
      }, 300);
    };
    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("orientationchange", onOrientation);
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("orientationchange", onOrientation);
    };
  }, []);

  return null;
}
