"use client";

import { useEffect, useRef } from "react";

interface PetalConfig {
  left: string;
  opacity: number;
  color: string;
  size: number;
}

const PETALS: PetalConfig[] = [
  { left: "4%", opacity: 0.55, color: "#e2b9ad", size: 40 },
  { left: "10%", opacity: 0.5, color: "#d3a6a0", size: 28 },
  { left: "16%", opacity: 0.45, color: "#ecddd6", size: 32 },
  { left: "84%", opacity: 0.55, color: "#d3a6a0", size: 36 },
  { left: "90%", opacity: 0.5, color: "#e2b9ad", size: 44 },
  { left: "95%", opacity: 0.45, color: "#ecddd6", size: 26 },
  { left: "48%", opacity: 0.35, color: "#d3a6a0", size: 30 },
];

export default function FallingPetals() {
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    const els = Array.from(wrap.children) as HTMLElement[];
    const h = () => window.innerHeight;
    const items = els.map((el) => ({
      el,
      y: Math.random() * h(),
      vy: 0.12 + Math.random() * 0.22,
      sway: 16 + Math.random() * 26,
      phase: Math.random() * Math.PI * 2,
      ph2: 0.012 + Math.random() * 0.012,
      rot: Math.random() * 360,
      rs: (Math.random() < 0.5 ? -1 : 1) * (0.25 + Math.random() * 0.7),
    }));

    let lastY = window.scrollY || 0;
    let boost = 0;
    const onScroll = () => {
      const y = window.scrollY || document.documentElement.scrollTop || 0;
      boost += Math.min(Math.abs(y - lastY) * 0.08, 7);
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      boost *= 0.9;
      const height = h();
      items.forEach((p) => {
        p.y += p.vy + boost;
        p.phase += p.ph2;
        p.rot += p.rs + boost * 0.15;
        if (p.y > height + 60) p.y = -60;
        const sway = Math.sin(p.phase) * p.sway;
        p.el.style.transform = `translate(${sway}px,${p.y}px) rotate(${p.rot}deg)`;
      });
    };
    tick();

    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      style={{
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        zIndex: 60,
        overflow: "hidden",
      }}
    >
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <symbol id="bb-daisy" viewBox="0 0 40 40">
          <g fill="currentColor">
            <circle cx="20" cy="9" r="7" />
            <circle cx="31" cy="17" r="7" />
            <circle cx="27" cy="31" r="7" />
            <circle cx="13" cy="31" r="7" />
            <circle cx="9" cy="17" r="7" />
          </g>
          <circle cx="20" cy="20" r="5.5" fill="#6e1230" />
        </symbol>
      </svg>
      {PETALS.map((p, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: p.left,
            top: 0,
            opacity: p.opacity,
            color: p.color,
            willChange: "transform",
          }}
        >
          <svg width={p.size} height={p.size}>
            <use href="#bb-daisy" />
          </svg>
        </div>
      ))}
    </div>
  );
}
