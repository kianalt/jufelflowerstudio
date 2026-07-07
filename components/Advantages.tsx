"use client";

import { useLanguage } from "@/lib/LanguageContext";

const ADV_ICON_PATHS: string[][] = [
  ["M12 2C9 6 7 8 7 12a5 5 0 0 0 10 0c0-4-2-6-5-10z"],
  ["M20.8 5.6a5 5 0 0 0-7.1 0L12 7.3l-1.7-1.7a5 5 0 1 0-7.1 7.1L12 21.5l8.8-8.8a5 5 0 0 0 0-7.1z"],
  ["M1 3h13v10H1z", "M14 7h4l3 3v3h-7", "M5.5 18.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z", "M17.5 18.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z"],
  ["M12 2l2.4 4.9 5.4.8-3.9 3.8.9 5.4L12 14.4 7.2 17l.9-5.4L4.2 7.7l5.4-.8z"],
];

function AdvIcon({ paths }: { paths: string[] }) {
  return (
    <svg width={26} height={26} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
      {paths.map((d, i) => (
        <path key={i} d={d} />
      ))}
    </svg>
  );
}

export default function Advantages() {
  const { t } = useLanguage();

  return (
    <section style={{ background: "#6e1230", padding: "74px 40px" }}>
      <div style={{ maxWidth: 1320, margin: "0 auto" }}>
        <h2
          style={{
            fontFamily: "var(--font-sans)",
            fontWeight: 500,
            fontSize: 36,
            color: "#fbf4f0",
            margin: "0 0 46px",
            textAlign: "center",
          }}
        >
          {t.advHeading}
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 40 }}>
          {t.adv.map((a, i) => (
            <div key={i} style={{ textAlign: "center" }}>
              <div style={{ color: "#e7c3bd", display: "flex", justifyContent: "center" }}>
                <span style={{ display: "inline-flex" }}>
                  <AdvIcon paths={ADV_ICON_PATHS[i]} />
                </span>
              </div>
              <div style={{ fontFamily: "var(--font-sans)", fontSize: 23, color: "#fdf8f5", marginTop: 14 }}>{a.title}</div>
              <p
                style={{
                  fontFamily: "var(--font-sans)",
                  fontWeight: 300,
                  fontSize: 13,
                  lineHeight: 1.9,
                  color: "rgba(253,247,244,.72)",
                  margin: "6px 0 0",
                }}
              >
                {a.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
