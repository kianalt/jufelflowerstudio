"use client";

import Link from "next/link";
import { useLanguage } from "@/lib/LanguageContext";
import { productIds } from "@/lib/catalog";
import ImageSlot from "./ImageSlot";

const PRODUCT_ASSETS: Record<string, string> = {
  "prod-1": "/assets/collect-1.jpeg",
  "prod-2": "/assets/collect-2.jpeg",
  "prod-3": "/assets/collect-3.png",
  "prod-4": "/assets/collect-4.jpeg",
};

export default function ProductCollection() {
  const { t } = useLanguage();

  return (
    <section style={{ maxWidth: 1440, margin: "0 auto", padding: "60px 40px 70px" }}>
      <h2
        style={{
          textAlign: "center",
          fontFamily: "var(--font-sans)",
          fontWeight: 500,
          fontSize: 38,
          color: "#6e1230",
          margin: "0 0 46px",
        }}
      >
        {t.prodHeading}
      </h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 34 }}>
        {productIds.map((id, i) => (
          <div key={id}>
            <div style={{ height: 330, borderRadius: 6, overflow: "hidden", background: "#ecddd6" }}>
              <ImageSlot id={id} placeholder={t.prodPh} src={PRODUCT_ASSETS[id]} />
            </div>
            <div style={{ fontFamily: "var(--font-sans)", fontSize: 23, color: "#6e1230", marginTop: 14 }}>{t.prod[i]}</div>
            <div style={{ fontFamily: "var(--font-sans)", fontWeight: 500, fontSize: 14, color: "#8a5a60", marginTop: 4 }}>
              {t.prodPrice[i]}
            </div>
          </div>
        ))}
      </div>
      <div style={{ display: "flex", justifyContent: "center", marginTop: 50 }}>
        <Link
          href="/shop"
          style={{
            background: "#5a0f26",
            color: "#f6ece7",
            border: "none",
            padding: "12px 42px",
            fontFamily: "var(--font-sans)",
            fontSize: 18,
            cursor: "pointer",
            borderRadius: 2,
            textDecoration: "none",
          }}
        >
          {t.viewAll}
        </Link>
      </div>
    </section>
  );
}
