"use client";

import { useLanguage } from "@/lib/LanguageContext";

export default function Marquee() {
  const { t } = useLanguage();
  const phrases = [t.m1, t.m2];
  const seq = Array.from({ length: 8 }, (_, i) => phrases[i % 2]);

  return (
    <div
      style={{
        background: "#6e1230",
        color: "#f3e7e2",
        overflow: "hidden",
        whiteSpace: "nowrap",
        height: 44,
        display: "flex",
        alignItems: "center",
      }}
    >
      <div
        style={{
          display: "inline-flex",
          gap: 46,
          fontFamily: "var(--font-sans)",
          fontSize: 19,
          animation: "bb-marquee 26s linear infinite",
          paddingInlineStart: 46,
        }}
      >
        {seq.map((phrase, i) => (
          <span key={i} style={{ display: "inline-flex", alignItems: "center", gap: 46 }}>
            {phrase}
            <span style={{ opacity: 0.5 }}>•</span>
          </span>
        ))}
      </div>
    </div>
  );
}
