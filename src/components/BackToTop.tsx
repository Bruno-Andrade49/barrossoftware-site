"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { getLenis, scrollToProgrammatic } from "@/lib/lenis";
import { scrollProgress } from "@/lib/scroll-progress";

const CIRCUMFERENCE = 2 * Math.PI * 22.5;

export function BackToTop() {
  const [past, setPast] = useState(false);
  const [formInView, setFormInView] = useState(false);
  const [streetInView, setStreetInView] = useState(false);
  const arc = useRef<SVGCircleElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setPast(window.scrollY > window.innerHeight);
      arc.current?.setAttribute("stroke-dashoffset", String(CIRCUMFERENCE * (1 - scrollProgress())));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    const form = document.querySelector("#contato form");
    if (!form) return;
    const io = new IntersectionObserver(([e]) => setFormInView(e.isIntersecting), { rootMargin: "0px 0px -80px 0px" });
    io.observe(form);
    return () => io.disconnect();
  }, [pathname]);

  useEffect(() => {
    const stages = document.querySelectorAll("[data-street-stage], [data-work-stage]");
    if (!stages.length) return;
    const seen = new Set<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)));
        setStreetInView(seen.size > 0);
      },
      { threshold: 0.3 },
    );
    stages.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  const go = () => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lenis = getLenis();
    if (reduced) window.scrollTo(0, 0);
    else if (lenis) scrollToProgrammatic(lenis, 0);
    else window.scrollTo({ top: 0, behavior: "smooth" });
    if (window.location.hash) history.replaceState(history.state, "", window.location.pathname + window.location.search);
  };

  const shown = past && !formInView && !streetInView;

  return (
    <div
      aria-hidden={!shown}
      className={`fixed in-data-[menu=open]:hidden right-4 bottom-[calc(78px+env(safe-area-inset-bottom))] z-40 transition-[opacity,translate] duration-200 md:right-6 md:bottom-6 ${
        shown ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0"
      }`}
    >
      <button type="button" onClick={go} aria-label="Voltar ao topo" tabIndex={shown ? 0 : -1} className="relative block size-12 rounded-full text-bone">
        <span className="absolute inset-[3px]">
          <span className="glass-chip grid size-full place-items-center rounded-full">
            <svg viewBox="0 0 20 20" className="size-[18px]" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
              <path d="M10 16V4M4.5 9.5 10 4l5.5 5.5" />
            </svg>
          </span>
        </span>
        <svg viewBox="0 0 48 48" aria-hidden="true" className="pointer-events-none absolute inset-0 size-full -rotate-90" fill="none" strokeWidth="2">
          <circle cx="24" cy="24" r="22.5" className="stroke-white/15 [:root[data-theme=light]_&]:stroke-black/15" />
          <circle
            ref={arc}
            cx="24"
            cy="24"
            r="22.5"
            className="stroke-carmim"
            strokeLinecap="round"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={CIRCUMFERENCE}
          />
        </svg>
      </button>
    </div>
  );
}
