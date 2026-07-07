"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/lib/LanguageContext";

export default function Header() {
  const { t, lang, setLang } = useLanguage();
  const [shopOpen, setShopOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!shopOpen) return;
    const onClick = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setShopOpen(false);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [shopOpen]);

  const shopItems: Array<{ name: string; href: string }> = [
    { name: t.shopBouquet, href: "/shop?category=bouquet" },
    { name: t.shopBox, href: "/shop?category=box" },
    { name: t.shopGlass, href: "/shop?category=glass" },
    { name: t.shopAll, href: "/shop" },
  ];

  return (
    <header style={{ background: "#fdf8f5", borderBottom: "1px solid #ecdcd5" }}>
      <div
        style={{
          maxWidth: 1440,
          margin: "0 auto",
          padding: "0 40px",
          height: 96,
          display: "grid",
          gridTemplateColumns: "1fr auto 1fr",
          alignItems: "center",
        }}
      >
        <nav
          style={{
            display: "flex",
            gap: 34,
            fontFamily: "var(--font-sans)",
            fontSize: 21,
            color: "#6e1230",
            alignItems: "center",
          }}
        >
          <Link href="/" style={{ cursor: "pointer", color: "inherit", textDecoration: "none" }}>
            {t.navHome}
          </Link>

          <div ref={wrapRef} style={{ position: "relative" }}>
            <span
              style={{ cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 5 }}
              onClick={() => setShopOpen((v) => !v)}
            >
              {t.navShop} <span style={{ fontSize: 12 }}>&#9662;</span>
            </span>
            <div
              style={{
                position: "absolute",
                top: 36,
                insetInlineStart: 0,
                minWidth: 184,
                background: "#fdf8f5",
                border: "1px solid #ecdcd5",
                borderRadius: 4,
                boxShadow: "0 14px 32px rgba(80,22,38,.16)",
                padding: "8px 0",
                zIndex: 50,
                display: shopOpen ? "block" : "none",
              }}
            >
              {shopItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setShopOpen(false)}
                  style={{
                    display: "block",
                    padding: "9px 22px",
                    fontSize: 19,
                    color: "#6e1230",
                    cursor: "pointer",
                    whiteSpace: "nowrap",
                    textDecoration: "none",
                  }}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>

          <Link href="/about" style={{ cursor: "pointer", color: "inherit", textDecoration: "none" }}>
            {t.navAbout}
          </Link>
          <Link href="/#faq" style={{ cursor: "pointer", color: "inherit", textDecoration: "none" }}>
            {t.navFaq}
          </Link>
          <Link href="/#contact" style={{ cursor: "pointer", color: "inherit", textDecoration: "none" }}>
            {t.navContact}
          </Link>
        </nav>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Link href="/">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/jufel-logo.png" alt="Jufel" style={{ height: 78, width: "auto", display: "block" }} />
          </Link>
        </div>

        <div style={{ display: "flex", gap: 18, alignItems: "center", justifyContent: "flex-end", color: "#6e1230" }}>
          <div
            style={{
              display: "inline-flex",
              background: "#6e1230",
              borderRadius: 20,
              overflow: "hidden",
              fontFamily: "var(--font-sans)",
              fontSize: 16,
              fontWeight: 600,
            }}
          >
            <span
              style={{
                padding: "6px 16px",
                cursor: "pointer",
                background: lang === "fa" ? "#fdf8f5" : "transparent",
                color: lang === "fa" ? "#6e1230" : "#fdf8f5",
              }}
              onClick={() => setLang("fa")}
            >
              FA
            </span>
            <span
              style={{
                padding: "6px 16px",
                cursor: "pointer",
                background: lang === "en" ? "#fdf8f5" : "transparent",
                color: lang === "en" ? "#6e1230" : "#fdf8f5",
              }}
              onClick={() => setLang("en")}
            >
              EN
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
