import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

// Fraunces carries the personality of the page — it's the typeface behind
// the giant "RAJMA" wordmark and every headline. Used at high optical size
// with tight tracking so it reads as architecture, not body copy.
const display = Fraunces({
  subsets: ["latin"],
  weight: ["400", "600"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

// Inter handles every utility role — nav, captions, the ingredient tags —
// so it never competes with the display face for attention.
const body = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Rajma. Redefined.",
  description:
    "One bowl. Six layers of slow-cooked tradition — basmati rice, Punjabi rajma, whole spices, and cultured butter, built before your eyes.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
