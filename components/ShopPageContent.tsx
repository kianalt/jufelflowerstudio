"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useLanguage } from "@/lib/LanguageContext";
import { categoryAssets, categoryIds, type CategoryId } from "@/lib/catalog";
import { photos } from "@/lib/photos";
import ImageSlot from "./ImageSlot";
import ShopCard from "./ShopCard";
import styles from "./ShopPageContent.module.css";

export default function ShopPageContent() {
  const { t } = useLanguage();
  const searchParams = useSearchParams();
  const category = searchParams.get("category");

  const names: Record<CategoryId, string> = {
    bouquet: t.shopBouquet,
    box: t.shopBox,
    glass: t.shopGlass,
  };

  const tabs: Array<{ id: CategoryId | "all"; name: string; href: string }> = [
    { id: "all", name: t.shopAll, href: "/shop" },
    ...categoryIds.map((id) => ({ id, name: names[id], href: `/shop?category=${id}` })),
  ];

  const activeId: CategoryId | "all" = categoryIds.includes(category as CategoryId) ? (category as CategoryId) : "all";

  return (
    <main>
      <section style={{ background: "#fbf4f0", padding: "70px 40px 50px", textAlign: "center" }}>
        <h1 style={{ fontFamily: "var(--font-sans)", fontWeight: 400, fontSize: 52, color: "#6e1230", margin: 0, lineHeight: 1.7 }}>
          {t.shopPageHeading}
        </h1>
        <p style={{ fontFamily: "var(--font-sans)", fontSize: 19, color: "#b06a74", marginTop: 14 }}>{t.shopPageSub}</p>

        <div style={{ display: "flex", justifyContent: "center", gap: 14, marginTop: 36, flexWrap: "wrap" }}>
          {tabs.map((tab) => (
            <Link
              key={tab.id}
              href={tab.href}
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: 18,
                padding: "9px 28px",
                borderRadius: 20,
                textDecoration: "none",
                cursor: "pointer",
                border: "1px solid #6e1230",
                background: activeId === tab.id ? "#6e1230" : "transparent",
                color: activeId === tab.id ? "#f6ece7" : "#6e1230",
              }}
            >
              {tab.name}
            </Link>
          ))}
        </div>
      </section>

      {activeId !== "all" && (
        <section style={{ maxWidth: 1440, margin: "0 auto", padding: "50px 40px 0" }}>
          <div style={{ position: "relative", height: 320, borderRadius: "130px 130px 0 0", overflow: "hidden", background: "#e8d8d2" }}>
            <ImageSlot
              id={`cat-${activeId}`}
              placeholder={t.catPh[categoryIds.indexOf(activeId)]}
              src={categoryAssets[activeId]}
            />
            <div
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
                zIndex: 1,
              }}
            >
              {names[activeId]}
            </div>
          </div>
        </section>
      )}

      <section style={{ maxWidth: 1440, margin: "0 auto", padding: "60px 40px 90px" }}>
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
        <div className={styles.productGrid}>
          {photos
            .filter((p) => activeId === "all" || p.category === activeId)
            .map((p) => (
              <ShopCard key={p.id} photo={p} />
            ))}
        </div>
      </section>
    </main>
  );
}