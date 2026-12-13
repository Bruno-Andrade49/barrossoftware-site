"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/motion";
import { scrollToProgrammatic, setLenis } from "@/lib/lenis";

export function SmoothScroll() {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const lenis = lenisRef.current;
    const hash = window.location.hash.slice(1);
    if (!hash || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timers = [350, 1000, 2200].map((ms) =>
      setTimeout(() => {
        const el = document.getElementById(decodeURIComponent(hash));
        if (el && Math.abs(el.getBoundingClientRect().top - 80) > 2) scrollToProgrammatic(lenis, el, { offset: -80, immediate: true });
      }, ms),
    );
    return () => timers.forEach(clearTimeout);
  }, [pathname]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const lenis = coarse ? null : new Lenis({ lerp: 0.09, wheelMultiplier: 1 });
    const OFFSET = -80;
    lenisRef.current = lenis;
    setLenis(lenis);
    let raf: ((time: number) => void) | null = null;
    if (lenis) {
      lenis.on("scroll", ScrollTrigger.update);
      raf = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);
    }

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname !== window.location.pathname || url.hash.length < 2) return;
      const el = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      if (!el) return;
      e.preventDefault();
      history.pushState(history.state, "", url.hash);
      scrollToProgrammatic(lenis, el, {
        offset: OFFSET,
        onComplete: () => {
          if (Math.abs(el.getBoundingClientRect().top + OFFSET) > 2) {
            scrollToProgrammatic(lenis, el, { offset: OFFSET, immediate: true });
          }
        },
      });
    };
    document.addEventListener("click", onClick, true);

    return () => {
      document.removeEventListener("click", onClick, true);
      if (raf) gsap.ticker.remove(raf);
      lenisRef.current = null;
      setLenis(null);
      lenis?.destroy();
    };
  }, []);

  return null;
}
