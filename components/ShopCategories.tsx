"use client";

import Link from "next/link";
import { useLanguage } from "@/lib/LanguageContext";
import { categoryAssets, categoryIds } from "@/lib/catalog";
import ImageSlot from "./ImageSlot";

export default function ShopCategories() {
  const { t } = useLanguage();
  const names = [t.shopBouquet, t.shopBox, t.shopGlass];

  return (
    <section id="shop" style={{ maxWidth: 1440, margin: "0 auto", padding: "70px 40px 30px" }}>
      <h2
        style={{
          textAlign: "center",
          fontFamily: "var(--font-sans)",
          fontWeight: 500,
          fontSize: 42,
          color: "#6e1230",
          margin: "0 0 44px",
        }}
      >
        {t.shopHeading}
      </h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 40 }}>
        {categoryIds.map((id, i) => (
          <div key={id} style={{ position: "relative", height: 300, borderRadius: "130px 130px 0 0", overflow: "hidden", background: "#e8d8d2" }}>
            <ImageSlot id={`cat-${id}`} placeholder={t.catPh[i]} src={categoryAssets[id]} />
            <Link
              href={`/shop?category=${id}`}
              style={{
                position: "absolute",
                left: "50%",
                bottom: 18,
                transform: "translateX(-50%)",
                background: "#6e1230",
                color: "#f6ece7",
                fontFamily: "var(--font-sans)",
                fontSize: 22,
                padding: "5px 26px",
                borderRadius: 3,
                whiteSpace: "nowrap",
                cursor: "pointer",
                textDecoration: "none",
                zIndex: 1,
              }}
            >
              {names[i]}
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
