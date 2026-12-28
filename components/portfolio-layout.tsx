import type { Metadata, Viewport } from "next";
import { DM_Sans, Space_Grotesk } from "next/font/google";
import { type Locale, tr } from "@/lib/portfolio-copy";
import { siteConfig } from "@/lib/site";
import "@/app/globals.css";

const bodyFont = DM_Sans({ subsets: ["latin"], weight: "variable", variable: "--font-body", display: "swap" });
const displayFont = Space_Grotesk({ subsets: ["latin"], weight: "variable", variable: "--font-display", display: "swap" });

export function portfolioMetadata(locale: Locale): Metadata {
  const description = tr(locale, [
    "Farah Ben Harb, élève-ingénieure à ESPRIT. Projets en Cloud, DevSecOps et MLOps sur Azure, AWS et Kubernetes.",
    "Farah Ben Harb, computer engineering student at ESPRIT. Explore Cloud, DevSecOps and MLOps projects on Azure, AWS and Kubernetes.",
  ]);
  const canonical = locale === "fr" ? "/" : "/en";

  return {
    metadataBase: new URL(siteConfig.url),
    title: siteConfig.title,
    description,
    authors: [{ name: siteConfig.name, url: siteConfig.url }],
    keywords: [...siteConfig.keywords],
    alternates: { canonical, languages: { fr: "/", en: "/en", "x-default": "/" } },
    icons: { icon: "/icon.svg" },
    manifest: "/manifest.webmanifest",
    openGraph: {
      type: "website",
      title: siteConfig.title,
      description,
      url: canonical,
      siteName: siteConfig.name,
      locale: locale === "fr" ? "fr_FR" : "en_US",
      images: [{ url: `${siteConfig.url}/opengraph-image`, width: 1200, height: 630, alt: siteConfig.title }],
    },
    twitter: { card: "summary_large_image", title: siteConfig.title, description, images: [`${siteConfig.url}/opengraph-image`] },
    formatDetection: { address: false, email: false, telephone: false },
  };
}

export const portfolioViewport: Viewport = { themeColor: "#fffaf0", colorScheme: "light" };

export function PortfolioLayout({
  children,
  locale,
}: {
  children: React.ReactNode;
  locale: Locale;
}) {
  return (
    <html lang={locale} className={`${bodyFont.variable} ${displayFont.variable}`}>
      <body>{children}</body>
    </html>
  );
}
