"use client";

import { useEffect, useRef } from "react";
import { scrollProgress } from "@/lib/scroll-progress";

export function ScrollProgress() {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const el = bar.current;
      if (!el) return;
      el.style.transform = `scaleX(${scrollProgress()})`;
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    const ro = new ResizeObserver(schedule);
    ro.observe(document.documentElement);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      ro.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed top-0 left-0 z-[80] h-0.5 w-full md:h-[3px]">
      <div
        ref={bar}
        style={{ transform: "scaleX(0)" }}
        className="h-full w-full origin-left bg-carmim shadow-[0_0_8px_rgb(200_16_46/0.6)] will-change-transform"
      />
    </div>
  );
}
