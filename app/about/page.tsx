"use client";

import Link from "next/link";
import Header from "@/components/Header";
import Advantages from "@/components/Advantages";
import Contact from "@/components/Contact";
import ImageSlot from "@/components/ImageSlot";
import { useLanguage } from "@/lib/LanguageContext";

export default function AboutPage() {
  const { t } = useLanguage();

  return (
    <>
      <Header />
      <main>
        <section style={{ background: "#fbf4f0", padding: "70px 40px 0", textAlign: "center" }}>
          <div style={{ fontFamily: "var(--font-sans)", fontSize: 20, color: "#b06a74" }}>{t.aboutEyebrow}</div>
          <h1 style={{ fontFamily: "var(--font-sans)", fontWeight: 400, fontSize: 52, color: "#6e1230", margin: "10px 0 0", lineHeight: 1.7 }}>
            {t.aboutPageHeading}
          </h1>
        </section>

        <section style={{ background: "#fbf4f0", padding: "50px 40px 78px" }}>
          <div style={{ maxWidth: 1320, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1.05fr", gap: 60, alignItems: "center" }}>
            <div style={{ position: "relative", height: 440 }}>
              <div style={{ position: "absolute", inset: 0, borderRadius: "200px 200px 6px 6px", overflow: "hidden", background: "#e8d8d2" }}>
                <ImageSlot id="about-img" placeholder={t.aboutImgPh} />
              </div>
            </div>
            <div>
              <h2 style={{ fontFamily: "var(--font-sans)", fontWeight: 500, fontSize: 46, lineHeight: 1.3, color: "#6e1230", margin: 0 }}>
                {t.aboutH2a}
                <span style={{ fontFamily: "var(--font-sans)", fontSize: 34, color: "#9c3a4e", lineHeight: 2 }}>{t.aboutH2accent}</span>
              </h2>
              <p style={{ fontFamily: "var(--font-sans)", fontWeight: 300, fontSize: 15, lineHeight: 2.1, color: "#6b4f54", margin: "22px 0 0", maxWidth: 480 }}>
                {t.aboutPara1}
              </p>
              <p style={{ fontFamily: "var(--font-sans)", fontWeight: 300, fontSize: 15, lineHeight: 2.1, color: "#6b4f54", margin: "14px 0 0", maxWidth: 480 }}>
                {t.aboutPara2}
              </p>
              <div style={{ display: "flex", gap: 16, marginTop: 30, flexWrap: "wrap" }}>
                <Link
                  href="/shop"
                  style={{
                    display: "inline-block",
                    background: "#5a0f26",
                    color: "#f6ece7",
                    border: "none",
                    padding: "11px 38px",
                    fontFamily: "var(--font-sans)",
                    fontSize: 18,
                    cursor: "pointer",
                    borderRadius: 2,
                    textDecoration: "none",
                  }}
                >
                  {t.heroBtn}
                </Link>
                <Link
                  href="/#contact"
                  style={{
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
                  {t.navContact}
                </Link>
              </div>
            </div>
          </div>
        </section>

        <Advantages />
      </main>
      <Contact />
    </>
  );
}
