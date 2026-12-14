import type { Metadata, Viewport } from "next";
import "devicon/devicon.min.css";
import "./globals.css";
import { data } from "@/lib/data";

const { seo, profile, social } = data;
const siteUrl = seo.siteUrl;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: seo.title,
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
    images: [{ url: seo.ogImage, width: 1200, height: 630, alt: "Iqbal Baihaqi Abdullah - Software Engineer Portfolio" }],
  },
  twitter: {
    card: "summary_large_image",
    title: seo.title,
    description: seo.description,
    creator: seo.twitterHandle,
    images: [seo.ogImage],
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

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${siteUrl}/#person`,
    name: "Iqbal Baihaqi Abdullah",
    alternateName: profile.nickname || "Balee",
    description:
      "Software Engineer dengan 5+ tahun pengalaman dalam membangun aplikasi web modern. Spesialisasi di React.js, Next.js, dan TypeScript.",
    url: siteUrl,
    image: `${siteUrl}/assets/img/photo_profile.png`,
    email: profile.email,
    jobTitle: profile.title,
    address: { "@type": "PostalAddress", addressLocality: "Jakarta", addressCountry: "Indonesia" },
    sameAs: [social.github, social.linkedin, social.instagram],
    knowsAbout: [
      "React.js",
      "Next.js",
      "TypeScript",
      "Vue.js",
      "JavaScript",
      "Node.js",
      "Frontend Development",
      "Web Development",
      "Game Development",
    ],
    hasOccupation: {
      "@type": "Occupation",
      name: "Software Engineer",
      occupationLocation: { "@type": "Country", name: "Indonesia" },
      estimatedSalary: { "@type": "MonetaryAmountDistribution", currency: "IDR" },
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Iqbal Baihaqi Abdullah Portfolio",
    url: siteUrl,
    description: "Portfolio website Iqbal Baihaqi Abdullah - Software Engineer & Frontend Developer Indonesia",
    author: { "@id": `${siteUrl}/#person` },
    inLanguage: "id-ID",
  },
  {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Iqbal Baihaqi Abdullah - Freelance Developer",
    description:
      "Jasa pembuatan website, aplikasi web, dan game development oleh developer profesional dengan pengalaman di OLX Indonesia",
    url: siteUrl,
    priceRange: "$$",
    areaServed: { "@type": "Country", name: "Indonesia" },
    serviceType: ["Web Development", "Frontend Development", "React.js Development", "Next.js Development", "Game Development"],
    provider: { "@id": `${siteUrl}/#person` },
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      ["Home", "/"],
      ["Portfolio", "/#portfolio"],
      ["Skills", "/#skills"],
      ["Experience", "/#projects"],
      ["Contact", "/#contact"],
    ].map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${siteUrl}${path}` })),
  },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet" />
        {/* Clash Display + Satoshi are not on Google Fonts. */}
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link href="https://api.fontshare.com/v2/css?f[]=clash-display@400,500,600,700&f[]=satoshi@400,500,700&display=swap" rel="stylesheet" />
        {jsonLd.map((block) => (
          <script key={block["@type"]} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(block) }} />
        ))}
      </head>
      <body className="bg-dark text-text-primary font-body antialiased overflow-x-hidden">{children}</body>
    </html>
  );
}
