"use client";

import { useState } from "react";
import { useLanguage } from "@/lib/LanguageContext";

export default function Faq() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" style={{ background: "#6e1230", padding: "74px 40px" }}>
      <div style={{ maxWidth: 820, margin: "0 auto" }}>
        <h2
          style={{
            textAlign: "center",
            fontFamily: "var(--font-sans)",
            fontWeight: 500,
            fontSize: 38,
            color: "#fdf8f5",
            margin: "0 0 40px",
          }}
        >
          {t.faqHeading}
        </h2>
        {t.faq.map((f, i) => (
          <div
            key={i}
            onClick={() => setOpen((o) => (o === i ? -1 : i))}
            style={{ borderBottom: "1px solid rgba(253,251,246,.25)", padding: "20px 4px", cursor: "pointer" }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
              <span style={{ fontFamily: "var(--font-sans)", fontSize: 23, color: "#fdf8f5" }}>{f.q}</span>
              <span style={{ color: "#e7c3bd", fontSize: 24, lineHeight: 1 }}>{open === i ? "−" : "+"}</span>
            </div>
            <p
              style={{
                fontFamily: "var(--font-sans)",
                fontWeight: 300,
                fontSize: 14,
                lineHeight: 2,
                color: "rgba(253,247,244,.78)",
                margin: "12px 0 0",
                maxWidth: 700,
                display: open === i ? "block" : "none",
              }}
            >
              {f.a}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
