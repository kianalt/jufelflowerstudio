import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { LanguageProvider } from "@/lib/LanguageContext";
import FallingPetals from "@/components/FallingPetals";

// Every component reads this single `--font-sans` variable. Swapping the
// project's typeface later only means changing what's loaded here — not
// touching every call site.
const fontSans = localFont({
  variable: "--font-sans",
  src: [
    {
      path: "../public/fonts/ravagh/Webfonts/woff2/Ravagh-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/ravagh/Webfonts/woff2/Ravagh-Bold.woff2",
      weight: "700",
      style: "normal",
    },
  ],
});

export const metadata: Metadata = {
  title: "Jufel Flower Studio | Bloom & Blossom",
  description: "Handmade bouquets, boxes, and arrangements — fresh daily, delivered across Tehran.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fa" dir="rtl" className={fontSans.variable}>
      <body suppressHydrationWarning>
        <LanguageProvider>
          <FallingPetals />
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
