import type { Metadata } from "next";
import { Allura, Jost, Playfair_Display } from "next/font/google";
import type { ReactNode } from "react";
import { cv, portfolioUrl } from "../content/cv";
import "./globals.css";

const display = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });
const sans = Jost({ subsets: ["latin"], variable: "--font-jost" });
const script = Allura({ subsets: ["latin"], weight: "400", variable: "--font-allura" });

export const metadata: Metadata = {
  metadataBase: new URL(portfolioUrl),
  alternates: { canonical: portfolioUrl },
  title: `${cv.name} | ${cv.title}`,
  description: `Browse projects, experience, skills and education for ${cv.name}, ${cv.title}, based in ${cv.location}.`,
};

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: cv.name,
  jobTitle: cv.title,
  url: portfolioUrl,
  sameAs: [cv.links.github, cv.links.linkedin],
  address: {
    "@type": "PostalAddress",
    addressLocality: cv.location.split(",")[0],
    addressCountry: "GB",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${script.variable}`}>
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }}
        />
        {children}
      </body>
    </html>
  );
}
