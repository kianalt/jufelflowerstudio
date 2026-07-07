"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useLanguage } from "@/lib/LanguageContext";
import type { CategoryId } from "@/lib/catalog";
import { photos, type Photo } from "@/lib/photos";
import { formatToman, parseToman, toPersianDigits } from "@/lib/currency";
import ShopCard from "./ShopCard";
import styles from "./ShopPageDetail.module.css";

type SizeId = "small" | "medium" | "large";
const SIZE_IDS: SizeId[] = ["small", "medium", "large"];

// Small/medium/large adjust the base price by a fixed percentage rather than
// a per-product amount, since individual products don't carry per-size pricing.
const SIZE_MULTIPLIER: Record<SizeId, number> = { small: 0.85, medium: 1, large: 1.25 };

export default function ShopPageDetail({ photo }: { photo: Photo }) {
  const { t, lang } = useLanguage();

  const [size, setSize] = useState<SizeId>("medium");
  const [qty, setQty] = useState(1);
  const [wishlisted, setWishlisted] = useState(false);
  const [openAcc, setOpenAcc] = useState(0);
  const [feedback, setFeedback] = useState<string | null>(null);

  useEffect(() => {
    if (!feedback) return;
    const id = setTimeout(() => setFeedback(null), 2200);
    return () => clearTimeout(id);
  }, [feedback]);

  const categoryNames: Record<CategoryId, string> = {
    bouquet: t.shopBouquet,
    box: t.shopBox,
    glass: t.shopGlass,
  };

  const sizeLabels: Record<SizeId, string> = {
    small: t.detailSizeSmall,
    medium: t.detailSizeMedium,
    large: t.detailSizeLarge,
  };

  const gallery = useMemo(
    () => (photo.gallery && photo.gallery.length > 0 ? [photo.src, ...photo.gallery] : [photo.src]),
    [photo]
  );

  const basePrice = useMemo(() => parseToman(photo.price), [photo.price]);
  const sizePrice = (id: SizeId) => (basePrice == null ? null : Math.round((basePrice * SIZE_MULTIPLIER[id]) / 1000) * 1000);
  const unitPrice = sizePrice(size);
  const totalPrice = unitPrice == null ? null : unitPrice * qty;

  const related = useMemo(() => {
    const sameCategory = photos.filter((p) => p.id !== photo.id && p.category === photo.category);
    const others = photos.filter((p) => p.id !== photo.id && p.category !== photo.category);
    return [...sameCategory, ...others].slice(0, 3);
  }, [photo]);

  const accordion = [
    { title: t.detailIncludesTitle, body: photo.description || t.detailIncludesFallback },
    { title: t.detailCareTitle, body: t.detailCareBody },
    { title: t.detailShippingTitle, body: t.detailShippingBody },
  ];

  const qtyDisplay = lang === "fa" ? toPersianDigits(qty) : String(qty);

  return (
    <main style={{ background: "#fbf4f0" }}>
      <div
        style={{
          maxWidth: 1440,
          margin: "0 auto",
          padding: "26px 40px 0",
          fontFamily: "var(--font-sans)",
          fontSize: 19,
          color: "#9a7c81",
          display: "flex",
          gap: 10,
          alignItems: "center",
          flexWrap: "wrap",
        }}
      >
        <Link href="/" style={{ color: "#9a7c81", textDecoration: "none" }}>
          {t.navHome}
        </Link>
        <span>/</span>
        <Link href="/shop" style={{ color: "#9a7c81", textDecoration: "none" }}>
          {t.navShop}
        </Link>
        <span>/</span>
        <Link href={`/shop?category=${photo.category}`} style={{ color: "#9a7c81", textDecoration: "none" }}>
          {categoryNames[photo.category]}
        </Link>
        <span>/</span>
        <span style={{ color: "#6e1230" }}>{photo.name}</span>
      </div>

      <div className={styles.layout}>
        <div>
          <div
            style={{
              height: 520,
              borderRadius: "200px 200px 6px 6px",
              overflow: "hidden",
              background: "#ecddd6",
              boxShadow: "0 22px 50px rgba(80,22,38,.16)",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={photo.src}
              alt={photo.name}
              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
            />
          </div>
          {gallery.length > 1 && (
            <div className={styles.thumbGrid}>
              {gallery.slice(1).map((src) => (
                <div key={src} style={{ height: 140, borderRadius: 6, overflow: "hidden", background: "#ecddd6" }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src} alt={photo.name} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                </div>
              ))}
            </div>
          )}
        </div>

        <div>
          <div style={{ fontFamily: "var(--font-sans)", fontSize: 19, color: "#b06a74" }}>
            {photo.tagline || categoryNames[photo.category]}
          </div>
          <h1
            style={{
              fontFamily: "var(--font-sans)",
              fontWeight: 600,
              fontSize: 46,
              lineHeight: 1.2,
              color: "#6e1230",
              margin: "8px 0 0",
            }}
          >
            {photo.name}
          </h1>

          {totalPrice != null && unitPrice != null && (
            <div style={{ margin: "18px 0 0" }}>
              <div style={{ fontFamily: "var(--font-sans)", fontWeight: 500, fontSize: 13, color: "#b06a74" }}>
                {t.detailPriceLabel}
              </div>
              <div style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 30, color: "#5a0f26" }}>
                {formatToman(unitPrice, lang)} {t.detailCurrency}
                {qty > 1 && (
                  <span style={{ fontFamily: "var(--font-sans)", fontWeight: 300, fontSize: 14, color: "#8a5a60" }}>
                    {" "}
                    × {qtyDisplay} = {formatToman(totalPrice, lang)} {t.detailCurrency}
                  </span>
                )}
              </div>
            </div>
          )}

          <p
            style={{
              fontFamily: "var(--font-sans)",
              fontWeight: 300,
              fontSize: 15,
              lineHeight: 2.1,
              color: "#6b4f54",
              margin: "18px 0 0",
              maxWidth: 480,
            }}
          >
            {photo.description || t.detailIncludesFallback}
          </p>

          <div style={{ marginTop: 28 }}>
            <div style={{ fontFamily: "var(--font-sans)", fontSize: 20, color: "#6e1230", marginBottom: 12 }}>
              {t.detailSizeLabel}
            </div>
            <div className={styles.sizeGrid}>
              {SIZE_IDS.map((id) => {
                const active = size === id;
                const price = sizePrice(id);
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setSize(id)}
                    style={{
                      fontFamily: "var(--font-sans)",
                      fontSize: 18,
                      padding: "9px 24px",
                      borderRadius: 20,
                      cursor: "pointer",
                      border: "1px solid #6e1230",
                      background: active ? "#6e1230" : "transparent",
                      color: active ? "#f6ece7" : "#6e1230",
                    }}
                  >
                    {sizeLabels[id]}
                    {price != null && (
                      <span style={{ fontFamily: "var(--font-sans)", fontSize: 12, opacity: 0.85 }}>
                        {" "}
                        · {formatToman(price, lang)}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 18, marginTop: 28, flexWrap: "wrap" }}>
            <div style={{ display: "inline-flex", alignItems: "center", border: "1px solid #c8a39a", borderRadius: 30 }}>
              <button type="button" className={styles.qtyBtn} onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="-">
                −
              </button>
              <span style={{ minWidth: 32, textAlign: "center", fontFamily: "var(--font-sans)", fontSize: 20, color: "#6e1230" }}>
                {qtyDisplay}
              </span>
              <button type="button" className={styles.qtyBtn} onClick={() => setQty((q) => Math.min(20, q + 1))} aria-label="+">
                +
              </button>
            </div>

            <button
              type="button"
              onClick={() => setFeedback(t.detailAddedToCart)}
              style={{
                background: "#5a0f26",
                color: "#f6ece7",
                border: "none",
                padding: "13px 44px",
                fontFamily: "var(--font-sans)",
                fontSize: 18,
                cursor: "pointer",
                borderRadius: 2,
              }}
            >
              {t.detailAddToCart}
            </button>

            <button
              type="button"
              onClick={() => {
                setWishlisted((w) => {
                  const next = !w;
                  setFeedback(next ? t.detailAddedToWishlist : t.detailRemovedFromWishlist);
                  return next;
                });
              }}
              aria-label={t.detailAddToWishlist}
              style={{
                cursor: "pointer",
                width: 46,
                height: 46,
                borderRadius: "50%",
                border: "1px solid #c8a39a",
                background: "none",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#6e1230",
              }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill={wishlisted ? "#6e1230" : "none"} stroke="currentColor" strokeWidth="1.5">
                <path d="M20.8 5.6a5 5 0 0 0-7.1 0L12 7.3l-1.7-1.7a5 5 0 1 0-7.1 7.1L12 21.5l8.8-8.8a5 5 0 0 0 0-7.1z" />
              </svg>
            </button>
          </div>

          {feedback && (
            <div style={{ fontFamily: "var(--font-sans)", fontSize: 13, color: "#6e1230", marginTop: 12 }}>{feedback}</div>
          )}

          <div
            style={{
              display: "flex",
              gap: 10,
              alignItems: "center",
              marginTop: 24,
              background: "#f3e7e2",
              borderRadius: 6,
              padding: "14px 18px",
              fontFamily: "var(--font-sans)",
              fontWeight: 300,
              fontSize: 14,
              color: "#6b4f54",
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6e1230" strokeWidth="1.4">
              <rect x="1" y="3" width="13" height="10" rx="1" />
              <path d="M14 7h4l3 3v3h-7" />
              <circle cx="5.5" cy="16.5" r="1.6" />
              <circle cx="17.5" cy="16.5" r="1.6" />
            </svg>
            {t.detailDeliveryNote}
          </div>

          <div style={{ marginTop: 26, borderTop: "1px solid #e6d6d0" }}>
            {accordion.map((item, i) => {
              const open = openAcc === i;
              return (
                <div key={item.title} style={{ borderBottom: "1px solid #e6d6d0" }}>
                  <div
                    onClick={() => setOpenAcc((o) => (o === i ? -1 : i))}
                    style={{
                      cursor: "pointer",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "16px 2px",
                    }}
                  >
                    <span style={{ fontFamily: "var(--font-sans)", fontSize: 21, color: "#6e1230" }}>{item.title}</span>
                    <span style={{ color: "#b06a74", fontSize: 22, lineHeight: 1 }}>{open ? "−" : "+"}</span>
                  </div>
                  <p
                    style={{
                      fontFamily: "var(--font-sans)",
                      fontWeight: 300,
                      fontSize: 14,
                      lineHeight: 2,
                      color: "#6b4f54",
                      margin: 0,
                      padding: "0 2px",
                      display: open ? "block" : "none",
                      paddingBottom: open ? 18 : 0,
                    }}
                  >
                    {item.body}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className={styles.related}>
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
            {t.detailRelatedHeading}
          </h2>
          <div className={styles.relatedGrid}>
            {related.map((r) => (
              <ShopCard key={r.id} photo={r} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
