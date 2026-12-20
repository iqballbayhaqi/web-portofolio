import type { Metadata } from "next";
import "devicon/devicon.min.css";
import "../globals.css";
import { asset, data } from "@/lib/data";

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

// Site pages (home, games, project detail). The root layout only provides the
// <html> shell, so the content dashboard at /admin/ does not load the site CSS.
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return children;
}
