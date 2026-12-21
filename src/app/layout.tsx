import type { Metadata } from "next";
import { Allura, Jost, Playfair_Display } from "next/font/google";
import type { ReactNode } from "react";
import { cv } from "../content/cv";
import "./globals.css";

const display = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });
const sans = Jost({ subsets: ["latin"], variable: "--font-jost" });
const script = Allura({ subsets: ["latin"], weight: "400", variable: "--font-allura" });

export const metadata: Metadata = {
  title: `${cv.name} | ${cv.title}`,
  description: `Browse projects, experience, skills and education for ${cv.name}, ${cv.title}.`,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${script.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
