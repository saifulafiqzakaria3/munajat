import type { Metadata, Viewport } from "next";
import { Inter, Amiri } from "next/font/google";
import { SerwistProvider } from "@serwist/turbopack/react";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const amiri = Amiri({
  variable: "--font-amiri",
  weight: ["400", "700"],
  subsets: ["arabic", "latin"],
});

export const metadata: Metadata = {
  title: "Munajat",
  description: "A calm digital tasbih for after-prayer dhikr",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Munajat",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  viewportFit: "cover",
  themeColor: "#0C0805",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${amiri.variable} dark h-full antialiased`}
    >
      <body className="min-h-dvh flex flex-col bg-background text-foreground overscroll-none overflow-x-hidden">
        {/*
          seed d47e9dc5 — Misbaha (MY PICK)
          THESIS: The tasbih strand lives in every count; the progress ring IS a loop of prayer beads, each lighting to amber as touched. Refuses the cold-navy default and the smooth continuous arc.
          OWN-WORLD: Warm velvet ground (#0C0805), amber-gold beads (radial #FBE39B→#A9791A), warm cream text (#EDE0C4), dark cord (#3A2A16). No blue anywhere. Bead circles, not an arc.
          STORY: Open after salah, see the Arabic dhikr word large above a loop of dark beads; each tap lights the next bead amber; at target the strand blooms and the count glows gold.
          FIRST VIEWPORT: Munajat wordmark, three pill selectors, large Amiri Arabic word, a loop of target-count bead circles (dark→amber) with the running count luminous at center, remaining + reset + source below.
          FORM: Misbaha prayer-bead strand (my top grounded pick, chosen by user over the roll's Sema).
          FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, and DESIGN.md
        */}
        <SerwistProvider
          swUrl="/serwist/sw.js"
          disable={process.env.NODE_ENV === "development"}
          reloadOnOnline={false}
        >
          {children}
        </SerwistProvider>
      </body>
    </html>
  );
}
