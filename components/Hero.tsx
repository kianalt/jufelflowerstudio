"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { useLanguage } from "@/lib/LanguageContext";

const VIDEO_END = 9.4;
const TIME_KEY = "bloomHeroVideoTime";

export default function Hero() {
  const { t } = useLanguage();
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = true;
    v.defaultMuted = true;
    v.playsInline = true;

    const play = () => {
      if (!v.paused) return;
      const p = v.play();
      if (p && p.catch) p.catch(() => {});
    };

    const restore = () => {
      try {
        const saved = parseFloat(window.localStorage.getItem(TIME_KEY) || "0");
        if (Number.isFinite(saved) && saved > 0.2 && saved < VIDEO_END - 0.3) v.currentTime = saved;
      } catch {}
      play();
    };

    if (v.readyState >= 1) restore();
    else v.addEventListener("loadedmetadata", restore, { once: true });

    let tries = 0;
    const poll = window.setInterval(() => {
      play();
      if (!v.paused) tries++;
      else tries = 0;
      if (tries > 6) window.clearInterval(poll);
    }, 500);

    const onTime = () => {
      if (v.currentTime >= VIDEO_END) {
        v.currentTime = 0;
        play();
        return;
      }
      try {
        window.localStorage.setItem(TIME_KEY, String(v.currentTime));
      } catch {}
    };
    v.addEventListener("timeupdate", onTime);

    const onEnded = () => {
      v.currentTime = 0;
      play();
    };
    v.addEventListener("ended", onEnded);
    v.addEventListener("canplay", play);

    const onVis = () => {
      if (!document.hidden) play();
    };
    document.addEventListener("visibilitychange", onVis);

    return () => {
      window.clearInterval(poll);
      v.removeEventListener("timeupdate", onTime);
      v.removeEventListener("ended", onEnded);
      v.removeEventListener("canplay", play);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return (
    <section id="home" style={{ background: "#ecd6cf" }}>
      <div
        style={{
          maxWidth: 1440,
          margin: "0 auto",
          padding: "64px 40px",
          display: "grid",
          gridTemplateColumns: "1.04fr 0.96fr",
          gap: 64,
          alignItems: "center",
        }}
      >
        <div>
          <div style={{ fontFamily: "var(--font-sans)", fontSize: 20, color: "#b06a74" }}>{t.heroEyebrow}</div>
          <h1
            style={{
              margin: "14px 0 0",
              fontFamily: "var(--font-sans)",
              fontWeight: 600,
              color: "#6e1230",
              fontSize: 62,
              lineHeight: 1.25,
            }}
          >
            {t.heroT1}
            <span style={{ color: "#9c3a4e" }}>{t.heroAccent}</span>
            <br />
            {t.heroT2}
          </h1>
          <p
            style={{
              fontFamily: "var(--font-sans)",
              fontWeight: 300,
              fontSize: 16,
              lineHeight: 2,
              color: "#6b4f54",
              maxWidth: 460,
              margin: "24px 0 0",
            }}
          >
            {t.heroPara}
          </p>
          <div style={{ display: "flex", gap: 18, alignItems: "center", marginTop: 34 }}>
            <Link
              href="/shop"
              style={{
                background: "#6e1230",
                color: "#fff",
                border: "none",
                borderRadius: 26,
                padding: "14px 44px",
                fontFamily: "var(--font-sans)",
                fontSize: 19,
                cursor: "pointer",
                textDecoration: "none",
                display: "inline-block",
              }}
            >
              {t.heroBtn}
            </Link>
            <Link
              href="/about"
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: 20,
                color: "#6e1230",
                borderBottom: "1px solid #c8a39a",
                paddingBottom: 3,
                cursor: "pointer",
                textDecoration: "none",
              }}
            >
              {t.heroStory}
            </Link>
          </div>
        </div>

        <div style={{ position: "relative", display: "flex", justifyContent: "center" }}>
          <div
            style={{
              position: "absolute",
              top: 24,
              insetInlineEnd: "6%",
              width: "78%",
              height: "94%",
              background: "#e6d6d0",
              borderRadius: "240px 240px 10px 10px",
            }}
          />
          <div
            style={{
              position: "relative",
              width: 440,
              maxWidth: "100%",
              aspectRatio: "9/14",
              borderRadius: "230px 230px 12px 12px",
              overflow: "hidden",
              boxShadow: "0 26px 60px rgba(80,22,38,.24)",
              background: "#e8d8d2",
            }}
          >
            <video
              ref={videoRef}
              src="/bloom-video.mp4"
              autoPlay
              muted
              loop
              playsInline
              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
            />
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "linear-gradient(to top, rgba(80,22,38,.16), rgba(80,22,38,0) 42%)",
                pointerEvents: "none",
              }}
            />
            <div style={{ position: "absolute", left: 0, right: 0, bottom: 30, textAlign: "center", color: "#fdf8f5", pointerEvents: "none" }}>
              <div style={{ fontFamily: "var(--font-sans)", fontSize: 26, lineHeight: 1.6 }}>{t.videoCaption}</div>
            </div>
          </div>
          <div
            style={{
              position: "absolute",
              insetInlineStart: "2%",
              bottom: 34,
              background: "#fdf8f5",
              borderRadius: 4,
              padding: "12px 22px",
              boxShadow: "0 10px 26px rgba(80,22,38,.16)",
            }}
          >
            <div style={{ fontFamily: "var(--font-sans)", fontSize: 22, color: "#6e1230" }}>{t.chip}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
