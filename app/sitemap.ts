import type { MetadataRoute } from "next";
import { asset, data, projectUrl, sortedPortfolio } from "@/lib/data";

// Generated at build time from data.json: the homepage plus every project page.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const site = data.seo.siteUrl;
  return [
    {
      url: `${site}/`,
      images: [`${site}${asset(data.profile.photo || "assets/img/photo_profile.png")}`],
    },
    { url: `${site}/games/` },
    ...sortedPortfolio(data.portfolio).map((project) => ({
      url: `${site}${projectUrl(project)}`,
      ...(project.image ? { images: [`${site}${asset(project.image)}`] } : {}),
    })),
  ];
}
