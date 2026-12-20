import type { Metadata, Viewport } from "next";
import "devicon/devicon.min.css";
import "./globals.css";
import { asset, data } from "@/lib/data";
import { THEME_INIT_SCRIPT } from "@/lib/theme";

const { seo, profile } = data;
const siteUrl = seo.siteUrl;
const photo = `${siteUrl}${asset(profile.photo || "assets/img/photo_profile.png")}`;
const photoAlt = `${profile.name} - ${profile.title} di Jakarta`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: seo.title, template: "%s" },
  description: seo.description,
  keywords: seo.keywords,
  authors: [{ name: seo.author }],
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
    "max-image-preview": "large",
    "max-snippet": -1,
    "max-video-preview": -1,
  },
  alternates: { canonical: "/" },
  manifest: "/manifest.json",
  icons: {
    icon: [
      { url: "/assets/img/favicon.ico", type: "image/x-icon" },
      { url: "/assets/img/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/assets/img/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/assets/img/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/assets/img/android-chrome-512x512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/assets/img/apple-touch-icon.png", sizes: "180x180" }],
  },
  openGraph: {
    type: "website",
    url: "/",
    title: seo.title,
    description: seo.description,
    siteName: "Iqbal Baihaqi Abdullah Portfolio",
    locale: seo.locale,
    // Link previews use the profile photo shown on the page.
    images: [{ url: photo, type: "image/png", width: 1080, height: 1080, alt: photoAlt }],
  },
  twitter: {
    card: "summary",
    title: seo.title,
    description: seo.description,
    creator: seo.twitterHandle,
    images: [{ url: photo, alt: photoAlt }],
  },
  appleWebApp: { capable: true, statusBarStyle: "black-translucent", title: "Iqbal Portfolio" },
  formatDetection: { telephone: false },
  other: {
    "geo.region": "ID-JK",
    "geo.placename": "Jakarta, Indonesia",
    "geo.position": "-6.2088;106.8456",
    ICBM: "-6.2088, 106.8456",
    "msapplication-TileColor": "#0a0a0a",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#00ff88",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // The theme script sets data-theme on <html> before React hydrates.
    <html lang="id" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet" />
        {/* Clash Display + Satoshi are not on Google Fonts. */}
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link href="https://api.fontshare.com/v2/css?f[]=clash-display@400,500,600,700&f[]=satoshi@400,500,700&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-dark text-text-primary font-body antialiased overflow-x-hidden">{children}</body>
    </html>
  );
}
