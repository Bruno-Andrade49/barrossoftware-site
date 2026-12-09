"use client";

import { useEffect, useState } from "react";
import { getLenis } from "@/lib/lenis";

export function BackToTop() {
  const [past, setPast] = useState(false);
  const [formInView, setFormInView] = useState(false);

  useEffect(() => {
    const check = () => setPast(window.scrollY > window.innerHeight);
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, []);

  useEffect(() => {
    const form = document.querySelector("#contato form");
    if (!form) return;
    const io = new IntersectionObserver(([e]) => setFormInView(e.isIntersecting), { rootMargin: "0px 0px -80px 0px" });
    io.observe(form);
    return () => io.disconnect();
  }, []);

  const go = () => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lenis = getLenis();
    if (reduced) window.scrollTo(0, 0);
    else if (lenis) lenis.scrollTo(0);
    else window.scrollTo({ top: 0, behavior: "smooth" });
    if (window.location.hash) history.replaceState(history.state, "", window.location.pathname + window.location.search);
  };

  const shown = past && !formInView;

  return (
    <div
      aria-hidden={!shown}
      className={`fixed right-4 bottom-[calc(78px+env(safe-area-inset-bottom))] z-40 transition-[opacity,translate] duration-200 md:right-6 md:bottom-6 ${
        shown ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0"
      }`}
    >
      <button
        type="button"
        onClick={go}
        aria-label="Voltar ao topo"
        tabIndex={shown ? 0 : -1}
        className="glass-chip grid size-12 place-items-center rounded-full text-bone"
      >
        <svg viewBox="0 0 20 20" className="size-[18px]" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M10 16V4M4.5 9.5 10 4l5.5 5.5" />
        </svg>
      </button>
    </div>
  );
}
