"use client";

import Link from "next/link";
import { useLanguage } from "@/lib/LanguageContext";
import ImageSlot from "./ImageSlot";

export default function AboutSection() {
  const { t } = useLanguage();

  return (
    <section id="about" style={{ background: "#fbf4f0", padding: "78px 40px" }}>
      <div style={{ maxWidth: 1320, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1.05fr", gap: 60, alignItems: "center" }}>
        <div style={{ position: "relative", height: 440 }}>
          <div style={{ position: "absolute", inset: 0, borderRadius: "200px 200px 6px 6px", overflow: "hidden", background: "#e8d8d2" }}>
            <ImageSlot id="about-img" placeholder={t.aboutImgPh} />
          </div>
        </div>
        <div>
          <div style={{ fontFamily: "var(--font-sans)", fontSize: 20, color: "#b06a74" }}>{t.aboutEyebrow}</div>
          <h2 style={{ fontFamily: "var(--font-sans)", fontWeight: 500, fontSize: 46, lineHeight: 1.3, color: "#6e1230", margin: "10px 0 0" }}>
            {t.aboutH2a}
            <span style={{ fontFamily: "var(--font-sans)", fontSize: 34, color: "#9c3a4e", lineHeight: 2 }}>{t.aboutH2accent}</span>
          </h2>
          <p style={{ fontFamily: "var(--font-sans)", fontWeight: 300, fontSize: 15, lineHeight: 2.1, color: "#6b4f54", margin: "22px 0 0", maxWidth: 480 }}>
            {t.aboutPara1}
          </p>
          <p style={{ fontFamily: "var(--font-sans)", fontWeight: 300, fontSize: 15, lineHeight: 2.1, color: "#6b4f54", margin: "14px 0 0", maxWidth: 480 }}>
            {t.aboutPara2}
          </p>
          <Link
            href="/about"
            style={{
              marginTop: 30,
              display: "inline-block",
              background: "transparent",
              color: "#5a0f26",
              border: "1px solid #5a0f26",
              padding: "11px 38px",
              fontFamily: "var(--font-sans)",
              fontSize: 18,
              cursor: "pointer",
              borderRadius: 2,
              textDecoration: "none",
            }}
          >
            {t.aboutBtn}
          </Link>
        </div>
      </div>
    </section>
  );
}
