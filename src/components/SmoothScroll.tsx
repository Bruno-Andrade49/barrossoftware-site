"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { setLenis } from "@/lib/lenis";

gsap.registerPlugin(ScrollTrigger);

export function SmoothScroll() {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const lenis = lenisRef.current;
    const hash = window.location.hash.slice(1);
    if (!lenis || !hash) return;
    const timers = [350, 1000, 2200].map((ms) =>
      setTimeout(() => {
        const el = document.getElementById(decodeURIComponent(hash));
        if (el && Math.abs(el.getBoundingClientRect().top - 80) > 2) lenis.scrollTo(el, { offset: -80, immediate: true });
      }, ms),
    );
    return () => timers.forEach(clearTimeout);
  }, [pathname]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 1 });
    const OFFSET = -80;
    lenisRef.current = lenis;
    setLenis(lenis);
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname !== window.location.pathname || url.hash.length < 2) return;
      const el = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      if (!el) return;
      e.preventDefault();
      e.stopPropagation();
      history.pushState(history.state, "", url.hash);
      lenis.scrollTo(el, {
        offset: OFFSET,
        onComplete: () => {
          if (Math.abs(el.getBoundingClientRect().top + OFFSET) > 2) {
            lenis.scrollTo(el, { offset: OFFSET, immediate: true });
          }
        },
      });
    };
    document.addEventListener("click", onClick, true);

    return () => {
      document.removeEventListener("click", onClick, true);
      gsap.ticker.remove(raf);
      lenisRef.current = null;
      setLenis(null);
      lenis.destroy();
    };
  }, []);

  return null;
}
