import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MotionRoot } from "@/components/MotionRoot";
import { site, siteUrl } from "@/data/site";
import "@/styles/base.css";
import "@/styles/components.css";
import "@/styles/pages.css";

const serif = localFont({ src: "./fonts/source-serif-4-latin-opsz-normal.woff2", weight: "200 900", variable: "--font-serif", display: "swap", adjustFontFallback: "Times New Roman" });
const sans = localFont({ src: "./fonts/source-sans-3-latin-wght-normal.woff2", weight: "200 900", variable: "--font-sans", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${site.name}, Guntur | BSc Nursing`, template: `%s | ${site.name}` },
  description: "Aswini College of Nursing in Guntur, Andhra Pradesh offers BSc Nursing with hands-on labs, clinical training and community health work.",
  openGraph: { type: "website", siteName: site.name, locale: "en_IN" },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = { themeColor: "#0F3D24" };

const schema = {
  "@context": "https://schema.org", "@type": "CollegeOrUniversity", name: site.name, url: siteUrl, email: site.email, telephone: site.phone.label, logo: `${siteUrl}/sims-crest.webp`,
  parentOrganization: { "@type": "EducationalOrganization", name: site.group, url: site.groupUrl },
  address: { "@type": "PostalAddress", streetAddress: "Mangaldas Nagar", addressLocality: "Guntur", postalCode: "522001", addressRegion: "Andhra Pradesh", addressCountry: "IN" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" className={`${serif.variable} ${sans.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: "document.documentElement.setAttribute('data-js','')" }} /></head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <MotionRoot />
        <Header />
        <main id="main" tabIndex={-1}>{children}</main>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      </body>
    </html>
  );
}
