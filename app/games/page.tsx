import type { Metadata } from "next";
import Duration from "@/components/Duration";
import ProjectLogo from "@/components/ProjectLogo";
import { SubpageFooter, SubpageNav } from "@/components/Subpage";
import { ArrowRightIcon, ExternalIcon, ItchIcon, PinIcon, PlayIcon } from "@/components/Icons";
import {
  ITCH_URL,
  asset,
  calculateDuration,
  data,
  gameExperience,
  gameProjects,
  gameSkills,
  projectUrl,
  techColor,
  techIcon,
  tint,
} from "@/lib/data";
import type { Experience, Project } from "@/lib/data";

const siteUrl = data.seo.siteUrl;
const games = gameProjects();
const jobs = gameExperience();
const skills = gameSkills();

const title = `Game Portfolio | ${data.profile.name}`;
const description = `Game yang dibuat ${data.profile.name}: ${games.map((g) => g.title).join(", ")}. Dikembangkan dengan ${
  skills ? skills.technologies.slice(0, 3).map((t) => t.name).join(", ") : "Unity dan C#"
}.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/games/" },
  openGraph: {
    type: "website",
    url: "/games/",
    title,
    description,
    siteName: "Iqbal Baihaqi Abdullah Portfolio",
    locale: "id_ID",
    images: games[0]?.image ? [`${siteUrl}${asset(games[0].image)}`] : undefined,
  },
  twitter: { card: "summary_large_image", title, description },
};

// Earliest year of game-dev work, e.g. "Feb 2021 - Present" → 2021.
const since = Math.min(...jobs.map((j) => parseInt(j.period.split(" - ")[0].split(" ")[1], 10)).filter(Boolean));

function GameCard({ game }: { game: Project }) {
  const c = game.color;
  const t = tint(c);
  return (
    <article className="group relative bg-dark-light rounded-3xl overflow-hidden border border-white/5 hover:border-accent/30 transition-all duration-500 hover:-translate-y-1 flex flex-col">
      <a href={projectUrl(game)} className={`block aspect-video overflow-hidden relative bg-gradient-to-br from-${c}/20 via-${c}/10 to-dark`} tabIndex={-1} aria-hidden="true">
        {game.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={asset(game.image)} alt="" loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <ProjectLogo project={game} />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-dark-light via-transparent to-transparent" />
      </a>

      <div className="p-6 md:p-8 flex flex-col flex-1">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span className={`px-2.5 py-1 bg-${c}/10 rounded text-xs text-${t} font-mono`}>{game.type}</span>
          <span className="px-2.5 py-1 bg-purple-500/10 rounded text-xs text-purple-400 font-mono">{game.year}</span>
          {game.videos && game.videos.length > 0 && (
            <a
              href={`${projectUrl(game)}#videos-heading`}
              className="px-2.5 py-1 bg-[#ff0033]/10 rounded text-xs text-[#ff4d6d] font-mono inline-flex items-center gap-1 hover:bg-[#ff0033]/20 transition-colors"
            >
              <PlayIcon className="w-3.5 h-3.5" /> {game.videos.length} video YouTuber
            </a>
          )}
        </div>
        <h2 className={`font-display text-2xl md:text-3xl font-bold group-hover:text-${t} transition-colors`}>
          <a href={projectUrl(game)}>{game.title}</a>
        </h2>
        <p className={`text-${t} mt-1`}>{game.subtitle}</p>
        <p className="text-text-secondary mt-4 leading-relaxed">{game.description}</p>

        <div className="flex flex-wrap gap-2 mt-5">
          {game.technologies.map((tech) => (
            <span key={tech} className="px-2.5 py-1 bg-dark rounded-lg text-xs text-text-secondary border border-white/5 flex items-center gap-1.5">
              <i className={techIcon(tech)} style={{ color: techColor(tech) }} />
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-auto pt-6 flex flex-wrap gap-3">
          {game.links.demo && (
            <a
              href={game.links.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-accent text-dark font-semibold rounded-full text-sm hover:scale-105 transition-transform"
            >
              <PlayIcon className="w-4 h-4" /> Mainkan
            </a>
          )}
          <a
            href={projectUrl(game)}
            className="inline-flex items-center gap-2 px-5 py-2.5 border border-text-secondary/30 rounded-full text-sm hover:border-accent hover:text-accent transition-colors"
          >
            Detail <ArrowRightIcon className="w-4 h-4" />
          </a>
        </div>
      </div>
    </article>
  );
}

function JobCard({ job }: { job: Experience }) {
  const c = job.color;
  const t = tint(c);
  return (
    <div className={`p-6 bg-dark-light rounded-2xl border border-white/5 hover:border-${c}/30 transition-colors`}>
      <div className="flex items-start gap-4">
        <div className={`w-14 h-14 bg-${c}/20 rounded-xl flex items-center justify-center flex-shrink-0 overflow-hidden`}>
          {job.logo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={asset(job.logo)} alt={job.company} loading="lazy" className="w-full h-full object-cover rounded-xl" />
          ) : (
            <span className={`font-display text-lg font-bold text-${t}`}>{job.companyShort}</span>
          )}
        </div>
        <div className="min-w-0">
          <h3 className="font-display text-xl font-bold">{job.position}</h3>
          <p className={`text-${t}`}>{job.company}</p>
          <p className="font-mono text-xs text-text-secondary mt-1">
            {job.period} ·{" "}
            <Duration period={job.period} initial={calculateDuration(job.period)} suffix="" />
          </p>
          {job.location && (
            <p className="text-text-secondary/60 text-xs mt-1 flex items-center gap-1">
              <PinIcon className="w-3 h-3" />
              {job.location}
            </p>
          )}
        </div>
      </div>
      <p className="text-text-secondary text-sm mt-4 leading-relaxed">{job.description}</p>
      <div className="flex flex-wrap gap-2 mt-4">
        {job.technologies.map((tech) => (
          <span key={tech} className={`px-2.5 py-1 bg-dark rounded-lg text-xs text-${t} border border-${c}/20 flex items-center gap-1.5`}>
            <i className={techIcon(tech)} style={{ color: techColor(tech) }} />
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function GamesPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: title,
    description,
    url: `${siteUrl}/games/`,
    inLanguage: "id-ID",
    isPartOf: { "@id": `${siteUrl}/#website` },
    author: { "@id": `${siteUrl}/#person` },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: games.map((g, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: `${siteUrl}${projectUrl(g)}`,
        name: g.title,
      })),
    },
  };

  const stats = [
    { value: String(games.length), label: "Game" },
    ...(skills ? [{ value: String(skills.technologies.length), label: "Engine & tools" }] : []),
    ...(Number.isFinite(since) ? [{ value: String(since), label: "Mulai bikin game" }] : []),
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SubpageNav backHref="/#portfolio" backLabel="Portfolio" />

      <main id="main-content" className="relative overflow-hidden">
        {/* Hero */}
        <section className="relative px-6 md:px-12 pt-14 pb-20" aria-labelledby="games-heading">
          <div className="absolute inset-0 grid-bg opacity-20" />
          <div className="absolute -top-20 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-10 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl" />

          <div className="relative max-w-6xl mx-auto">
            <nav aria-label="Breadcrumb" className="pd-fade mb-10 font-mono text-xs text-text-secondary">
              <ol className="flex flex-wrap items-center gap-2">
                <li><a href="/" className="hover:text-accent">Home</a></li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-text-primary">Games</li>
              </ol>
            </nav>

            <p className="pd-fade font-mono text-accent text-sm tracking-widest mb-4">{"// GAME DEVELOPMENT"}</p>
            <h1 id="games-heading" className="pd-fade pd-fade-2 font-display text-5xl md:text-7xl font-bold leading-none tracking-tight">
              Game <span className="text-accent">Portfolio</span>
            </h1>
            <p className="pd-fade pd-fade-2 mt-6 text-text-secondary text-lg md:text-xl max-w-2xl leading-relaxed">
              Perjalanan saya sebagai developer dimulai dari game. Di sini kumpulan game yang pernah saya buat, dari game
              mobile untuk klien sampai proyek pribadi, plus pengalaman di studio game.
            </p>

            <div className="pd-fade pd-fade-3 mt-10 flex flex-wrap gap-3">
              <a href="#games" className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-dark font-semibold rounded-full hover:scale-105 transition-transform">
                <PlayIcon className="w-5 h-5" /> Lihat game
              </a>
              <a
                href={ITCH_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 border border-text-secondary/30 rounded-full hover:border-accent hover:text-accent transition-colors"
              >
                <ItchIcon className="w-5 h-5" /> itch.io
              </a>
            </div>

            <dl className="pd-fade pd-fade-3 mt-14 grid grid-cols-3 gap-6 max-w-xl">
              {stats.map((s) => (
                <div key={s.label} className="flex flex-col">
                  <dt className="text-text-secondary text-sm">{s.label}</dt>
                  <dd className="font-display text-4xl md:text-5xl font-bold text-accent order-first">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Games */}
        <section id="games" className="px-6 md:px-12 py-20 bg-dark-light/40 border-y border-white/5 scroll-mt-20" aria-labelledby="games-list-heading">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <p className="font-mono text-accent text-sm tracking-widest mb-3">{"// GAMES"}</p>
                <h2 id="games-list-heading" className="font-display text-3xl md:text-4xl font-bold">
                  Game yang pernah <span className="text-accent">saya buat</span>
                </h2>
              </div>
              <p className="text-text-secondary text-sm font-mono">{games.length} game</p>
            </div>

            {games.length > 0 ? (
              <div className="grid md:grid-cols-2 gap-8">
                {games.map((game) => (
                  <GameCard key={game.id} game={game} />
                ))}
              </div>
            ) : (
              <p className="text-text-secondary">Belum ada game di portfolio.</p>
            )}
          </div>
        </section>

        {/* Engines & tools */}
        {skills && (
          <section className="px-6 md:px-12 py-20" aria-labelledby="tools-heading">
            <div className="max-w-6xl mx-auto">
              <p className="font-mono text-accent text-sm tracking-widest mb-3">{"// TOOLS"}</p>
              <h2 id="tools-heading" className="font-display text-3xl md:text-4xl font-bold mb-10">
                Engine &amp; <span className="text-accent">tools</span>
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                {skills.technologies.map((tech) => (
                  <div
                    key={tech.name}
                    className="tech-tag flex flex-col items-center justify-center gap-3 p-6 bg-dark-light rounded-2xl text-center"
                  >
                    <i className={`${tech.icon} text-4xl`} style={{ color: tech.color }} />
                    <span className="text-sm text-text-secondary">{tech.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Game-dev experience */}
        {jobs.length > 0 && (
          <section className="px-6 md:px-12 pb-20" aria-labelledby="game-exp-heading">
            <div className="max-w-6xl mx-auto">
              <p className="font-mono text-accent text-sm tracking-widest mb-3">{"// EXPERIENCE"}</p>
              <h2 id="game-exp-heading" className="font-display text-3xl md:text-4xl font-bold mb-10">
                Pengalaman di <span className="text-accent">dunia game</span>
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                {jobs.map((job) => (
                  <JobCard key={job.id} job={job} />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* itch.io CTA */}
        <section className="px-6 md:px-12 pb-24" aria-labelledby="itch-heading">
          <div className="max-w-6xl mx-auto relative overflow-hidden rounded-3xl border border-accent/20 bg-dark-light p-10 md:p-14 text-center">
            <div className="absolute inset-0 grid-bg opacity-20" />
            <div className="absolute -bottom-24 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-accent/10 rounded-full blur-3xl" />
            <div className="relative">
              <h2 id="itch-heading" className="font-display text-3xl md:text-4xl font-bold">
                Main game lainnya di <span className="text-accent">itch.io</span>
              </h2>
              <p className="text-text-secondary mt-4 max-w-xl mx-auto">
                Game lain yang saya publikasikan bisa dimainkan langsung di halaman itch.io saya.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <a
                  href={ITCH_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-dark font-semibold rounded-full hover:scale-105 transition-transform"
                >
                  <ItchIcon className="w-5 h-5" /> Buka itch.io <ExternalIcon className="w-4 h-4" />
                </a>
                <a
                  href="/#portfolio"
                  className="inline-flex items-center gap-2 px-6 py-3 border border-text-secondary/30 rounded-full hover:border-accent hover:text-accent transition-colors"
                >
                  Semua proyek <ArrowRightIcon className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SubpageFooter />
    </>
  );
}
