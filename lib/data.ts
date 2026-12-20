import raw from "@/data.json";

export type Tech = { name: string; icon: string; color: string };
export type SkillGroup = { id: string; title: string; icon: string; technologies: Tech[] };
export type Project = {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  image?: string | null;
  category: string[];
  type: string;
  year: string;
  color: string;
  logo: string;
  logoType: "text" | "devicon" | "icon" | string;
  technologies: string[];
  featured?: boolean;
  links: { demo?: string | null; github?: string | null };
  // Optional fields shown on the project detail page.
  slug?: string;
  role?: string;
  longDescription?: string;
  features?: string[];
  gallery?: string[];
  /** Videos by other creators playing / featuring the project (YouTube). */
  videos?: CreatorVideo[];
};
export type CreatorVideo = {
  youtubeId: string;
  title: string;
  channel: string;
  channelUrl?: string;
  /** Local thumbnail; falls back to YouTube's own when empty. */
  thumbnail?: string | null;
};
export type Experience = {
  id: number;
  position: string;
  company: string;
  companyShort: string;
  logo?: string | null;
  logoFit?: string;
  isDevicon?: boolean;
  location?: string;
  vendor?: string;
  type: string;
  period: string;
  description: string;
  technologies: string[];
  color: string;
  isCurrent?: boolean;
};
export type Education = {
  id: number;
  type: string;
  institution: string;
  program: string;
  logo?: string | null;
  logoText?: string;
  period: string;
  location: string;
  description: string;
  skills: string[];
  certificate?: string | null;
  color: string;
  featured?: boolean;
  highlights?: string[];
};
export type HirePlatform = {
  name: string;
  url: string;
  icon: string;
  color: string;
  description: string;
  active?: boolean;
};
export type PortfolioFilter = { id: string; label: string; icon: string | null };

export type SiteData = {
  profile: {
    name: string;
    nickname?: string;
    loaderText?: string;
    title: string;
    company?: string;
    heroDescription: string;
    email: string;
    location?: string;
    photo?: string;
    tagline?: string;
    available_for_hire?: boolean;
    bio?: string;
    resume?: string;
  };
  stats: { value: number; label: string }[];
  social: { github: string; linkedin: string; instagram: string; discord?: string };
  skills: SkillGroup[];
  portfolio: Project[];
  experience: Experience[];
  portfolioFilters: PortfolioFilter[];
  seo: {
    title: string;
    description: string;
    keywords: string[];
    author: string;
    siteUrl: string;
    ogImage: string;
    twitterHandle: string;
    locale: string;
  };
  hirePlatforms: HirePlatform[];
  education: Education[];
};

export const data = raw as unknown as SiteData;

/** data.json stores paths relative to the site root ("assets/x.png"). */
export function asset(path?: string | null): string {
  if (!path) return "";
  if (/^(https?:)?\/\//.test(path) || path.startsWith("/") || path.startsWith("mailto:")) return path;
  return "/" + path;
}

/** `blue-500` → `blue-400` (text tint used throughout the cards). */
export const tint = (color: string) => color.replace("-500", "-400");

const TECH: Record<string, [string, string]> = {
  "React.js": ["devicon-react-original", "#61DAFB"],
  React: ["devicon-react-original", "#61DAFB"],
  "React Native": ["devicon-react-original", "#61DAFB"],
  "Next.js": ["devicon-nextjs-plain", "#ffffff"],
  "Vue.js": ["devicon-vuejs-plain", "#4FC08D"],
  TypeScript: ["devicon-typescript-plain", "#3178C6"],
  JavaScript: ["devicon-javascript-plain", "#F7DF1E"],
  "Node.js": ["devicon-nodejs-plain", "#339933"],
  "Express.js": ["devicon-express-original", "#ffffff"],
  Laravel: ["devicon-laravel-original", "#FF2D20"],
  MySQL: ["devicon-mysql-plain", "#4479A1"],
  PostgreSQL: ["devicon-postgresql-plain", "#4169E1"],
  MongoDB: ["devicon-mongodb-plain", "#47A248"],
  Firebase: ["devicon-firebase-plain", "#FFCA28"],
  GraphQL: ["devicon-graphql-plain", "#E10098"],
  HTML5: ["devicon-html5-plain", "#E34F26"],
  CSS3: ["devicon-css3-plain", "#1572B6"],
  Tailwind: ["devicon-tailwindcss-original", "#06B6D4"],
  SASS: ["devicon-sass-original", "#CC6699"],
  SCSS: ["devicon-sass-original", "#CC6699"],
  "Google Ads": ["devicon-google-plain", "#4285F4"],
  "Material UI": ["devicon-materialui-plain", "#007FFF"],
  "Ant Design": ["devicon-antdesign-plain", "#1890FF"],
  "Styled Components": ["devicon-css3-plain", "#DB7093"],
  Unity: ["devicon-unity-plain", "#ffffff"],
  "C#": ["devicon-csharp-plain", "#512BD4"],
  Android: ["devicon-android-plain", "#3DDC84"],
  Expo: ["devicon-react-original", "#000020"],
  Redux: ["devicon-redux-original", "#764ABC"],
  Vercel: ["devicon-vercel-plain", "#ffffff"],
  Git: ["devicon-git-plain", "#F05032"],
  Figma: ["devicon-figma-plain", "#F24E1E"],
  "Go (Programming Language)": ["devicon-go-original-wordmark", "#00ADD8"],
  AngularJS: ["devicon-angularjs-plain", "#DD0031"],
  "Roblox Studio": ["devicon-lua-plain", "#00A2FF"],
  Lua: ["devicon-lua-plain", "#6B7CFF"],
  Java: ["devicon-java-plain", "#007396"],
};

export const techIcon = (tech: string) => TECH[tech]?.[0] ?? "devicon-devicon-plain";
export const techColor = (tech: string) => TECH[tech]?.[1] ?? "#9ca3af";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "Jan 2024 - Present" → "2 years 11 months". `now` is passed in so the client can recompute it. */
export function calculateDuration(period: string, now: Date = new Date()): string {
  const parts = period.split(" - ");
  if (parts.length !== 2) return "";

  const parse = (s: string) => {
    if (s.toLowerCase() === "present") return now;
    const [m, y] = s.split(" ");
    return new Date(parseInt(y), MONTHS.indexOf(m));
  };

  const start = parse(parts[0].trim());
  const end = parse(parts[1].trim());
  const months = (end.getFullYear() - start.getFullYear()) * 12 + (end.getMonth() - start.getMonth()) + 1;

  if (months < 1) return "< 1 month";
  if (months === 1) return "1 month";
  if (months < 12) return `${months} months`;

  const years = Math.floor(months / 12);
  const rest = months % 12;
  const yearStr = years === 1 ? "1 year" : `${years} years`;
  if (rest === 0) return yearStr;
  return `${yearStr} ${rest === 1 ? "1 month" : `${rest} months`}`;
}

/** Featured first, then newest year first — same order the old content.js used. */
export function sortedPortfolio(items: Project[]): Project[] {
  return [...items].sort((a, b) => {
    if (a.featured && !b.featured) return -1;
    if (!a.featured && b.featured) return 1;
    return parseInt(b.year) - parseInt(a.year);
  });
}

/**
 * URL slug for a project's detail page: an explicit `slug` wins, otherwise it is
 * derived from the title ("Maca Qur'an" → "maca-quran"). Same rule the dashboard
 * hint describes, so existing links keep working.
 */
export function projectSlug(project: Pick<Project, "slug" | "title" | "id">): string {
  const source = String(project.slug || project.title || project.id || "");
  return source
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/['\u2019]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export const projectUrl = (project: Pick<Project, "slug" | "title" | "id">) => `/project/${projectSlug(project)}/`;

/** The current job (first `isCurrent` entry), used for structured data. */
export const currentJob = () => data.experience.find((e) => e.isCurrent);

export const ITCH_URL = "https://iqbalbaihaqi.itch.io/";

/** Portfolio items filed under the "game" filter. */
export const gameProjects = () => sortedPortfolio(data.portfolio).filter((p) => p.category.includes("game"));

const GAME_TECH = ["Unity", "Godot", "Roblox Studio", "Game Design", "Construct"];

/** Jobs that involved game development (by title or tech stack). */
export const gameExperience = () =>
  data.experience.filter((e) => /game/i.test(e.position) || e.technologies.some((t) => GAME_TECH.includes(t)));

/** The "Game Development" skill group, if there is one. */
export const gameSkills = () => data.skills.find((s) => s.id === "game" || /game/i.test(s.title));
