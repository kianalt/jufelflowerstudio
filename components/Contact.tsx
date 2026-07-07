"use client";

import { useState } from "react";
import { useLanguage } from "@/lib/LanguageContext";
import ImageSlot from "./ImageSlot";

export default function Contact() {
  const { t } = useLanguage();
  const [sent, setSent] = useState(false);

  return (
    <section
      id="contact"
      style={{
        position: "relative",
        overflow: "hidden",
        background: "linear-gradient(155deg,#6e1230 0%,#8a2440 55%,#b06a74 100%)",
      }}
    >
      <div style={{ position: "relative", zIndex: 2, display: "flex", flexDirection: "column", alignItems: "center", padding: "84px 40px 0" }}>
        <div style={{ textAlign: "center" }}>
          <h2 style={{ fontFamily: "var(--font-sans)", fontSize: 58, lineHeight: 1.5, color: "#fdf8f5", margin: 0 }}>
            {t.contactHeading}
          </h2>
        </div>

        <div style={{ width: "100%", maxWidth: 1320, borderTop: "1px solid rgba(253,251,246,.3)", marginTop: 36, padding: "46px 0 60px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1.1fr 1fr 0.9fr", gap: 44, alignItems: "start", color: "#fdf8f5" }}>
            <div>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                  (e.target as HTMLFormElement).reset();
                }}
                style={{ display: "flex", flexDirection: "column", gap: 12, maxWidth: 340 }}
              >
                <input
                  required
                  type="text"
                  placeholder={t.phName}
                  style={{
                    width: "100%",
                    background: "rgba(253,251,246,.08)",
                    border: "1px solid rgba(253,251,246,.5)",
                    borderRadius: 2,
                    outline: "none",
                    padding: "12px 16px",
                    fontFamily: "var(--font-sans)",
                    fontSize: 14,
                    color: "#fdf8f5",
                  }}
                />
                <input
                  required
                  type="tel"
                  placeholder={t.phPhone}
                  style={{
                    width: "100%",
                    background: "rgba(253,251,246,.08)",
                    border: "1px solid rgba(253,251,246,.5)",
                    borderRadius: 2,
                    outline: "none",
                    padding: "12px 16px",
                    fontFamily: "var(--font-sans)",
                    fontSize: 14,
                    color: "#fdf8f5",
                  }}
                />
                <textarea
                  required
                  rows={3}
                  placeholder={t.phMsg}
                  style={{
                    width: "100%",
                    resize: "vertical",
                    background: "rgba(253,251,246,.08)",
                    border: "1px solid rgba(253,251,246,.5)",
                    borderRadius: 2,
                    outline: "none",
                    padding: "12px 16px",
                    fontFamily: "var(--font-sans)",
                    fontSize: 14,
                    color: "#fdf8f5",
                  }}
                />
                <button
                  type="submit"
                  style={{
                    alignSelf: "flex-start",
                    background: "#fdf8f5",
                    color: "#6e1230",
                    border: "none",
                    padding: "10px 32px",
                    fontFamily: "var(--font-sans)",
                    fontSize: 18,
                    cursor: "pointer",
                    borderRadius: 2,
                  }}
                >
                  {t.sendBtn}
                </button>
                {sent && (
                  <div style={{ fontFamily: "var(--font-sans)", fontSize: 13, color: "#fdf8f5" }}>{t.sentMsg}</div>
                )}
              </form>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              <div>
                <div style={{ fontFamily: "var(--font-sans)", fontSize: 16, color: "rgba(253,251,246,.7)" }}>{t.addrLabel}</div>
                <div style={{ fontFamily: "var(--font-sans)", fontWeight: 300, fontSize: 15, marginTop: 4 }}>{t.addrVal}</div>
              </div>
              <div>
                <div style={{ fontFamily: "var(--font-sans)", fontSize: 16, color: "rgba(253,251,246,.7)" }}>{t.phoneLabel}</div>
                <div style={{ fontFamily: "var(--font-sans)", fontWeight: 300, fontSize: 15, marginTop: 4 }}>{t.phoneVal}</div>
              </div>
              <div style={{ display: "flex", gap: 26, marginTop: 6, fontFamily: "var(--font-sans)", fontSize: 18, color: "rgba(253,251,246,.92)", flexWrap: "wrap" }}>
                <a
                  href="https://www.instagram.com/jufelflowerstudio/"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "inherit", textDecoration: "none", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 8 }}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                  </svg>
                  {t.insta}
                </a>
                <a
                  href="https://wa.me/989127866940"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "inherit", textDecoration: "none", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 8 }}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 1.67c2.2 0 4.27.86 5.83 2.42a8.2 8.2 0 0 1 2.42 5.82c0 4.54-3.7 8.24-8.25 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.18 8.18 0 0 1-1.26-4.38c0-4.54 3.7-8.25 8.25-8.25zm4.71 10.32c-.26-.13-1.52-.75-1.76-.84-.24-.09-.41-.13-.58.13-.17.26-.67.84-.82 1.01-.15.17-.3.2-.56.07-.26-.13-1.09-.4-2.08-1.28-.77-.69-1.29-1.53-1.44-1.79-.15-.26-.02-.4.11-.53.12-.12.26-.3.39-.46.13-.15.17-.26.26-.43.09-.17.04-.32-.02-.45-.07-.13-.58-1.4-.8-1.92-.21-.5-.42-.43-.58-.44l-.5-.01c-.17 0-.45.06-.69.32-.24.26-.9.88-.9 2.15s.92 2.49 1.05 2.66c.13.17 1.82 2.78 4.41 3.9.62.27 1.1.43 1.47.55.62.2 1.18.17 1.63.1.5-.07 1.52-.62 1.74-1.22.21-.6.21-1.11.15-1.22-.06-.11-.24-.17-.5-.3z" />
                  </svg>
                  {t.whatsapp}
                </a>
                <a
                  href="https://ble.ir/09127866940"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "inherit", textDecoration: "none", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 8 }}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M21.4 3.3a1.2 1.2 0 0 0-1.25-.18L3.2 9.8c-.95.37-.9 1.74.07 2.04l4.2 1.3 1.6 5.1c.27.85 1.36 1.06 1.93.37l2.16-2.6 4.1 3.02c.62.46 1.5.13 1.67-.62l3-13.4a1.2 1.2 0 0 0-.53-1.3zM9.7 13.3l8-5.3-6.3 6.1c-.2.2-.33.46-.37.74l-.27 1.93-1.06-3.47z" />
                  </svg>
                  {t.bale}
                </a>
              </div>
            </div>

            <div style={{ height: 300, borderRadius: 6, overflow: "hidden", background: "rgba(253,251,246,.1)"
              
             }}>
              <ImageSlot id="contact-photo" placeholder={t.contactPhotoPh} src="/assets/contact-photo.png" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
