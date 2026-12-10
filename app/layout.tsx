import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const basal = localFont({
  src: "./fonts/TayBasal.woff2",
  variable: "--font-basal",
  display: "swap",
  weight: "400",
  // The page stack in globals.css adds "Basal Glyphs" for the characters Tay Basal lacks.
  adjustFontFallback: false,
});

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3100";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Mantra Wellness Bali | Make Wellness Your Mantra",
  description:
    "Boutique wellness suites, Pilates, yoga, sauna, cold plunge and retreats in Pecatu, Uluwatu, Bali.",
  openGraph: {
    title: "Mantra Wellness Bali",
    description: "Stay, move and recover in Uluwatu, Bali.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#FAF7F5",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={basal.variable}>
      <body>{children}</body>
    </html>
  );
}
