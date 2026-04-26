import type { Metadata } from "next";
import Script from "next/script";
import { DM_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "All In One (AI1) Bay Area | Premium Home Services",
  description:
    "Luxury moving, landscaping, hauling, gutter cleaning, and home services in Stanford and Bay Area. Est. 1996. (408) 872-8340.",
  keywords:
    "moving, landscaping, hauling, gutter cleaning, pressure washing, Bay Area, Stanford, luxury home services",
  openGraph: {
    title: "All In One (AI1) Bay Area | Premium Home Services",
    description:
      "Where white-glove service meets uncompromising excellence. Trusted by Fortune 500 executives.",
    type: "website",
    url: "https://ai1.ventures",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${dmSans.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased">
        {children}
        {/*
         * LuxAI1 concierge — sourced from sof.ai so it updates as Blajon's
         * agent trains. The bundle injects a Shadow-DOM-isolated chat
         * bubble into the bottom-right and POSTs to sof.ai's embed API,
         * which writes every turn back to the training-data substrate.
         * To swap to a different host (e.g. lux.ai1.llc), only this src
         * needs to change.
         */}
        <Script
          src="https://sof.ai/embed/luxai1.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
