import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Source_Sans_3 } from "next/font/google";
import Script from "next/script";
import { JsonLd } from "@/components/seo/JsonLd";
import { AmbientBackground } from "@/components/ui/AmbientBackground";
import { SiteEffects } from "@/components/ui/SiteEffects";
import { portfolioData } from "@/data/portfolio";
import { env } from "@/lib/env";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-source-sans",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#EDF0F6" },
    { media: "(prefers-color-scheme: dark)", color: "#090F18" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(portfolioData.meta.siteUrl),
  title: portfolioData.meta.title,
  description: portfolioData.meta.description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: portfolioData.meta.locale,
    url: portfolioData.meta.siteUrl,
    siteName: portfolioData.meta.siteName,
    title: portfolioData.meta.title,
    description: portfolioData.meta.description,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Marcello Ryan — Forward Deployed Engineer & Technical Lead",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: portfolioData.meta.title,
    description: portfolioData.meta.description,
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${sourceSans.variable}`}
    >
      <body className="antialiased">
        {env.plausibleDomain ? (
          <Script
            data-domain={env.plausibleDomain}
            src="https://plausible.io/js/script.js"
            strategy="afterInteractive"
          />
        ) : null}
        <a href="#main-heading" className="skip-link visually-hidden">
          Skip to main content
        </a>
        <AmbientBackground />
        <SiteEffects />
        <JsonLd />
        {children}
      </body>
    </html>
  );
}
