import { asset, currentJob, data } from "@/lib/data";

const { seo, profile, social } = data;
const siteUrl = seo.siteUrl;
const photo = `${siteUrl}${asset(profile.photo || "assets/img/photo_profile.png")}`;

const job = currentJob();

// One @graph, as on the old index.html: Person + WebSite + ProfilePage, plus breadcrumbs.
export const homeJsonLd = [
  {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${siteUrl}/#person`,
        name: profile.name,
        alternateName: ["Iqbal", profile.nickname || "Balee"],
        url: `${siteUrl}/`,
        image: photo,
        jobTitle: profile.title,
        description: seo.description,
        ...(job ? { worksFor: { "@type": "Organization", name: job.company } } : {}),
        address: { "@type": "PostalAddress", addressLocality: "Jakarta", addressCountry: "ID" },
        sameAs: [social.github, social.linkedin, social.instagram],
        knowsAbout: ["Software Engineering", "Frontend Development", "React", "Next.js", "TypeScript", "Go", "AngularJS"],
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: `${siteUrl}/`,
        name: profile.name,
        alternateName: profile.nickname || "Balee",
        inLanguage: "id-ID",
        publisher: { "@id": `${siteUrl}/#person` },
      },
      {
        "@type": "ProfilePage",
        "@id": `${siteUrl}/#webpage`,
        url: `${siteUrl}/`,
        name: seo.title,
        description: seo.description,
        inLanguage: "id-ID",
        isPartOf: { "@id": `${siteUrl}/#website` },
        mainEntity: { "@id": `${siteUrl}/#person` },
      },
    ],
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

