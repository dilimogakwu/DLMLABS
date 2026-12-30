import "./globals.css";
import type { Metadata, Viewport } from "next";
import { Inter, EB_Garamond, Sofia_Sans_Extra_Condensed } from "next/font/google";
import localFont from "next/font/local";
import { Nav } from "@/components/Nav";
import { Studio } from "@/components/Studio";
import { Tilt } from "@/components/Tilt";

const inter = Inter({ subsets: ["latin"], style: ["normal", "italic"], variable: "--inter" });
const serif = EB_Garamond({ subsets: ["latin"], style: "italic", weight: "400", variable: "--serif", preload: false });
const cond = Sofia_Sans_Extra_Condensed({ subsets: ["latin"], weight: "700", variable: "--cond", preload: false });
const sequel = localFont({ src: "./fonts/sequel100-75.woff2", variable: "--sequel", preload: false });

export const metadata: Metadata = {
  title: { default: "DLM! LABS", template: "%s / DLM! LABS" },
  description: "DLM! LABS is the studio of Dilim Ogakwu: games, software, 3D, motion and music.",
};
export const viewport: Viewport = { themeColor: "#ffffff", width: "device-width", initialScale: 1 };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${serif.variable} ${cond.variable} ${sequel.variable}`}>
      {/* Extensions such as Grammarly add attributes to <body> before React loads. */}
      <body suppressHydrationWarning><Tilt />{children}<Nav /><Studio /></body>
    </html>
  );
}
