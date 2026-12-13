"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

type Props = { src: string; poster: string; label: string; className?: string; style?: CSSProperties; fit?: string };

export function VideoClip({ src, poster, label, className = "", style, fit = "object-cover" }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setNear(true);
        io.disconnect();
      },
      { rootMargin: "100% 100%" },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let visible = false;
    const tryPlay = () => {
      if (visible && v.paused) v.play().catch(() => {});
    };
    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        if (visible) tryPlay();
        else v.pause();
      },
      { threshold: 0.2 },
    );
    io.observe(v);
    v.addEventListener("canplay", tryPlay);
    return () => {
      io.disconnect();
      v.removeEventListener("canplay", tryPlay);
    };
  }, []);

  return (
    <div role="img" aria-label={label} className={`relative overflow-hidden bg-[#000] ${className}`} style={style}>
      <video
        ref={ref}
        src={near ? src : undefined}
        aria-hidden="true"
        muted
        loop
        playsInline
        preload={near ? "auto" : "none"}
        onPlaying={() => setPlaying(true)}
        className={`absolute inset-0 size-full ${fit}`}
      />
      {/* eslint-disable-next-line @next/next/no-img-element -- capa leve, some quando o vídeo começa */}
      <img
        src={poster}
        alt={label}
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className={`pointer-events-none absolute inset-0 size-full ${fit} transition-opacity duration-500 ${playing ? "opacity-0" : "opacity-100"}`}
      />
    </div>
  );
}
