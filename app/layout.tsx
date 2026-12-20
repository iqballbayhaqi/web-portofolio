import type { Metadata, Viewport } from "next";
import { THEME_INIT_SCRIPT } from "@/lib/theme";
import { data } from "@/lib/data";

// Shared by every route, including the /admin/ dashboard. Page-specific styles and
// metadata live in app/(site)/layout.tsx and app/admin/layout.tsx.
export const metadata: Metadata = {
  metadataBase: new URL(data.seo.siteUrl),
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
      <body>{children}</body>
    </html>
  );
}
