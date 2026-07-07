"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/lib/LanguageContext";
import { eventIds } from "@/lib/catalog";
import ImageSlot from "./ImageSlot";

const STEP = 330;
const INTERVAL = 3200;

const EVENT_ASSETS: Record<string, string> = {
  "ev-1": "/assets/seremony/s-1.jpeg",
  "ev-2": "/assets/seremony/s-2.jpeg",
  "ev-3": "/assets/seremony/s-3.jpeg",
  "ev-4": "/assets/seremony/s-4.jpeg",
  "ev-5": "/assets/seremony/s-5.jpeg",
  "ev-6": "/assets/seremony/s-6.jpeg",
};

export default function EventCarousel() {
  const { t } = useLanguage();
  const [cur, setCur] = useState(0);
  const timerRef = useRef<number | null>(null);
  const n = eventIds.length;

  useEffect(() => {
    timerRef.current = window.setInterval(() => {
      setCur((c) => (c + 1) % n);
    }, INTERVAL);
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, [n]);

  const goEv = (i: number) => {
    if (timerRef.current) window.clearInterval(timerRef.current);
    setCur(((i % n) + n) % n);
    timerRef.current = window.setInterval(() => {
      setCur((c) => (c + 1) % n);
    }, INTERVAL);
  };

  return (
    <section style={{ background: "#efe0da", padding: "64px 40px 78px" }}>
      <div style={{ maxWidth: 1440, margin: "0 auto" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 26, marginBottom: 42 }}>
          <svg width="120" height="48" viewBox="0 0 120 48" fill="none" stroke="#b06a74" strokeWidth={1}>
            <path d="M118 24c-30 0-60-16-100-16M118 24c-20 4-42 2-58-6" />
            <circle cx="14" cy="10" r="3" />
            <circle cx="22" cy="6" r="2.4" />
          </svg>
          <h2 style={{ fontFamily: "var(--font-sans)", fontWeight: 400, fontSize: 46, color: "#b06a74", margin: 0, lineHeight: 1.9 }}>
            {t.eventHeading}
          </h2>
          <svg width="120" height="48" viewBox="0 0 120 48" fill="none" stroke="#b06a74" strokeWidth={1} style={{ transform: "scaleX(-1)" }}>
            <path d="M118 24c-30 0-60-16-100-16M118 24c-20 4-42 2-58-6" />
            <circle cx="14" cy="10" r="3" />
            <circle cx="22" cy="6" r="2.4" />
          </svg>
        </div>

        <div style={{ position: "relative", overflow: "hidden", height: 500 }} dir="ltr">
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              display: "flex",
              alignItems: "center",
              gap: 30,
              perspective: 1300,
              transition: "transform .9s cubic-bezier(.55,.06,.18,1)",
              transform: `translate(-${cur * STEP + 150}px, -50%)`,
            }}
          >
            {eventIds.map((id, i) => {
              const d = i - cur;
              let tf: string;
              let op: number;
              let anim: string;
              if (d === 0) {
                tf = "scale(1) rotateY(0deg) translateY(0)";
                op = 1;
                anim = "bb-float 4.8s ease-in-out infinite";
              } else {
                const dir = d < 0 ? 1 : -1;
                const far = Math.abs(d) >= 2;
                tf = `scale(${far ? 0.66 : 0.78}) rotateY(${dir * (far ? 38 : 30)}deg) translateY(28px)`;
                op = far ? 0.32 : 0.55;
                anim = "none";
              }
              return (
                <div
                  key={id}
                  style={{
                    flex: "0 0 300px",
                    width: 300,
                    height: 430,
                    opacity: op,
                    transformOrigin: "center",
                    transform: tf,
                    transition: "transform .9s cubic-bezier(.34,1.4,.4,1), opacity .8s ease",
                  }}
                >
                  <div
                    style={{
                      width: "100%",
                      height: "100%",
                      borderRadius: 6,
                      overflow: "hidden",
                      background: "#e9d9d3",
                      boxShadow: "0 14px 34px rgba(80,22,38,.2)",
                      animation: anim,
                    }}
                  >
                    <ImageSlot id={id} placeholder={t.eventPh[i]} src={EVENT_ASSETS[id]} />
                  </div>
                </div>
              );
            })}
          </div>

          <div
            onClick={() => goEv(cur - 1)}
            style={{
              position: "absolute",
              right: 10,
              top: "50%",
              transform: "translateY(-50%)",
              zIndex: 3,
              width: 44,
              height: 44,
              borderRadius: "50%",
              background: "rgba(253,251,246,.9)",
              boxShadow: "0 2px 10px rgba(80,22,38,.16)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              color: "#5a0f26",
              fontSize: 20,
            }}
          >
            &#8250;
          </div>
          <div
            onClick={() => goEv(cur + 1)}
            style={{
              position: "absolute",
              left: 10,
              top: "50%",
              transform: "translateY(-50%)",
              zIndex: 3,
              width: 44,
              height: 44,
              borderRadius: "50%",
              background: "rgba(253,251,246,.9)",
              boxShadow: "0 2px 10px rgba(80,22,38,.16)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              color: "#5a0f26",
              fontSize: 20,
            }}
          >
            &#8249;
          </div>
        </div>

        <div style={{ textAlign: "center", marginTop: 20 }}>
          <div style={{ fontFamily: "var(--font-sans)", fontSize: 18, color: "#b06a74" }}>{t.eventSub}</div>
          <div style={{ fontFamily: "var(--font-sans)", fontSize: 40, lineHeight: 1.9, color: "#6e1230", marginTop: 18 }}>
            {t.events[cur]}
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "center", gap: 12, marginTop: 26 }}>
          {eventIds.map((id, i) => (
            <div
              key={id}
              onClick={() => goEv(i)}
              style={{
                width: i === cur ? 30 : 9,
                height: 9,
                borderRadius: 9,
                cursor: "pointer",
                transition: "all .4s ease",
                background: i === cur ? "#6e1230" : "#d8bcb6",
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
