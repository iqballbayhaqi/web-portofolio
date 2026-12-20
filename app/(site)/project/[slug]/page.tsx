import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Lightbox from "@/components/Lightbox";
import ProjectLogo from "@/components/ProjectLogo";
import { SubpageFooter, SubpageNav } from "@/components/Subpage";
import { ArrowLeftIcon, ArrowRightIcon, CheckIcon, ExternalIcon, GithubIcon, PlayIcon } from "@/components/Icons";
import { asset, data, projectSlug, projectUrl, sortedPortfolio, techColor, techIcon, tint } from "@/lib/data";
import type { CreatorVideo, Project } from "@/lib/data";
import { renderArticle } from "@/lib/article";

// Every project gets its own static page at /project/<slug>/; unknown slugs 404.
export const dynamicParams = false;

const all = sortedPortfolio(data.portfolio);
const siteUrl = data.seo.siteUrl;
const findProject = (slug: string) => all.find((p) => projectSlug(p) === slug);

export function generateStaticParams() {
  return all.map((p) => ({ slug: projectSlug(p) }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const project = findProject((await params).slug);
  if (!project) return {};
  const title = `${project.title} - ${project.subtitle} | ${data.profile.name}`;
  const description = String(project.description || "").slice(0, 300);
  const image = `${siteUrl}${asset(project.image || data.profile.photo || "assets/img/photo_profile.png")}`;
  const url = projectUrl(project);
  return {
    title,
    description,
    alternates: { canonical: url },
    robots: { index: true, follow: true, "max-image-preview": "large" },
    openGraph: { type: "article", url, title, description, images: [image], siteName: "Iqbal Baihaqi Abdullah Portfolio", locale: "id_ID" },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

function InfoRow({ label, children }: { label: string; children?: React.ReactNode }) {
  if (!children) return null;
  return (
    <div className="flex justify-between gap-4 py-3 border-b border-white/5 last:border-0">
      <dt className="text-text-secondary text-sm">{label}</dt>
      <dd className="text-sm font-medium text-right">{children}</dd>
    </div>
  );
}

function VideoCard({ video }: { video: CreatorVideo }) {
  const thumb = video.thumbnail ? asset(video.thumbnail) : `https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`;
  const watch = `https://www.youtube.com/watch?v=${video.youtubeId}`;
  return (
    <article className="group bg-dark-light rounded-2xl overflow-hidden border border-white/5 hover:border-accent/30 transition-all duration-300 hover:-translate-y-1 flex flex-col">
      <a
        href={watch}
        target="_blank"
        rel="noopener noreferrer"
        data-youtube-modal={video.youtubeId}
        data-youtube-title={video.title}
        className="relative block aspect-video overflow-hidden"
        aria-label={`Putar video: ${video.title}`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={thumb} alt="" loading="lazy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
        <span className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center">
          <span className="w-14 h-14 rounded-full bg-[#ff0033] text-white flex items-center justify-center shadow-lg transition-transform group-hover:scale-110">
            <PlayIcon className="w-7 h-7" />
          </span>
        </span>
      </a>
      <div className="p-4 flex flex-col gap-2 flex-1">
        <h3 className="text-sm font-semibold leading-snug line-clamp-2">{video.title}</h3>
        {video.channelUrl ? (
          <a href={video.channelUrl} target="_blank" rel="noopener noreferrer" className="mt-auto text-xs font-mono text-text-secondary hover:text-accent transition-colors">
            {video.channel}
          </a>
        ) : (
          <p className="mt-auto text-xs font-mono text-text-secondary">{video.channel}</p>
        )}
      </div>
    </article>
  );
}

function MiniCard({ project }: { project: Project }) {
  return (
    <a
      href={projectUrl(project)}
      className="group block bg-dark-light rounded-2xl overflow-hidden border border-white/5 hover:border-accent/30 transition-all duration-300 hover:-translate-y-1"
    >
      <div className="aspect-video overflow-hidden relative">
        {project.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={asset(project.image)} alt="" loading="lazy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
        ) : (
          <div className={`w-full h-full flex items-center justify-center bg-gradient-to-br from-${project.color}/20 to-dark`}>
            <ProjectLogo project={project} />
          </div>
        )}
      </div>
      <div className="p-5">
        <p className="font-mono text-xs text-text-secondary mb-1">
          {project.type} · {project.year}
        </p>
        <h3 className="font-display text-lg font-bold group-hover:text-accent transition-colors">{project.title}</h3>
        <p className="text-text-secondary text-sm mt-1">{project.subtitle}</p>
      </div>
    </a>
  );
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const project = findProject((await params).slug);
  if (!project) notFound();

  const index = all.indexOf(project);
  const prev = all[(index - 1 + all.length) % all.length];
  const next = all[(index + 1) % all.length];

  const filterLabels = Object.fromEntries(data.portfolioFilters.map((f) => [f.id, f.label]));
  const categories = project.category.map((c) => filterLabels[c] || c);

  // Related: shares a category first, then fill up with the rest.
  const shared = (p: Project) => p.category.some((c) => project.category.includes(c));
  const others = all.filter((p) => p !== project);
  const related = [...others.filter(shared), ...others.filter((p) => !shared(p))].slice(0, 3);

  const gallery = (project.gallery || []).filter(Boolean);
  const features = (project.features || []).filter(Boolean);
  const videos = (project.videos || []).filter((v) => v.youtubeId);
  const c = project.color;
  const accentText = `text-${tint(c)}`;
  const demo = project.links.demo;
  const url = `${siteUrl}${projectUrl(project)}`;
  const image = `${siteUrl}${asset(project.image || data.profile.photo || "assets/img/photo_profile.png")}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    headline: `${project.title} - ${project.subtitle}`,
    description: project.description,
    url,
    image,
    dateCreated: String(project.year),
    keywords: project.technologies.join(", "),
    creator: { "@type": "Person", "@id": `${siteUrl}/#person`, name: data.profile.name },
    ...(demo ? { sameAs: demo } : {}),
    ...(videos.length
      ? {
          subjectOf: videos.map((v) => ({
            "@type": "VideoObject",
            name: v.title,
            url: `https://www.youtube.com/watch?v=${v.youtubeId}`,
            embedUrl: `https://www.youtube.com/embed/${v.youtubeId}`,
            thumbnailUrl: v.thumbnail ? `${siteUrl}${asset(v.thumbnail)}` : `https://i.ytimg.com/vi/${v.youtubeId}/hqdefault.jpg`,
            author: { "@type": "Person", name: v.channel, ...(v.channelUrl ? { url: v.channelUrl } : {}) },
          })),
        }
      : {}),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SubpageNav />

      <main id="main-content" className="px-6 md:px-12 pt-10 pb-24">
        <Lightbox>
          <div className="max-w-6xl mx-auto">
            <nav aria-label="Breadcrumb" className="pd-fade mb-8 font-mono text-xs text-text-secondary">
              <ol className="flex flex-wrap items-center gap-2">
                <li><a href="/" className="hover:text-accent">Home</a></li>
                <li aria-hidden="true">/</li>
                <li><a href="/#portfolio" className="hover:text-accent">Portfolio</a></li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-text-primary">{project.title}</li>
              </ol>
            </nav>

            <header className="pd-fade pd-fade-2 mb-10">
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <span className={`px-2.5 py-1 bg-${c}/10 rounded text-xs ${accentText} font-mono`}>{project.type}</span>
                <span className="px-2.5 py-1 bg-purple-500/10 rounded text-xs text-purple-400 font-mono">{project.year}</span>
                {project.featured && <span className="px-2.5 py-1 bg-accent/10 rounded text-xs text-accent font-mono">★ Featured</span>}
              </div>
              <h1 className="font-display text-4xl md:text-6xl font-bold leading-tight tracking-tight">{project.title}</h1>
              <p className={`mt-3 text-lg md:text-xl ${accentText}`}>{project.subtitle}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                {demo && (
                  <a href={demo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-dark font-semibold rounded-full hover:scale-105 transition-transform">
                    <ExternalIcon /> Kunjungi situs
                  </a>
                )}
                {project.links.github && (
                  <a
                    href={project.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 border border-text-secondary/30 rounded-full hover:border-accent hover:text-accent transition-colors"
                  >
                    <GithubIcon /> Source code
                  </a>
                )}
              </div>
            </header>

            <div className="pd-fade pd-fade-3 aspect-video rounded-2xl overflow-hidden border border-white/5 bg-dark-light mb-14">
              {project.image ? (
                <button
                  type="button"
                  className="block w-full h-full text-left"
                  data-zoom-src={asset(project.image)}
                  data-zoom-alt={project.title}
                  aria-label={`Perbesar screenshot ${project.title}`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={asset(project.image)} alt={`Screenshot ${project.title}`} className="w-full h-full object-cover object-top" width={1280} height={720} />
                </button>
              ) : (
                <div className={`w-full h-full flex items-center justify-center bg-gradient-to-br from-${c}/20 via-${c}/10 to-dark`}>
                  <div className="text-center">
                    <ProjectLogo project={project} />
                    <span className="font-mono text-xs text-text-secondary px-3 py-1 bg-dark/50 rounded-full">{project.subtitle}</span>
                  </div>
                </div>
              )}
            </div>

            <div className="grid lg:grid-cols-3 gap-10 lg:gap-14">
              <article className="lg:col-span-2 min-w-0">
                <p className="font-mono text-accent text-sm tracking-widest mb-4">{"// TENTANG PROYEK"}</p>
                <div
                  className="article-prose text-text-secondary text-lg leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: renderArticle(project.longDescription || project.description, videos) }}
                />

                {features.length > 0 && (
                  <>
                    <h2 className="font-display text-2xl font-bold mt-12 mb-5">Fitur &amp; kontribusi</h2>
                    <ul className="grid sm:grid-cols-2 gap-3">
                      {features.map((f) => (
                        <li key={f} className="flex items-start gap-3 p-4 bg-dark-light rounded-xl border border-white/5">
                          <span className={`w-6 h-6 rounded-full bg-${c}/20 ${accentText} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                            <CheckIcon className="w-3.5 h-3.5" />
                          </span>
                          <span className="text-text-secondary text-sm leading-relaxed">{f}</span>
                        </li>
                      ))}
                    </ul>
                  </>
                )}

                {gallery.length > 0 && (
                  <>
                    <h2 className="font-display text-2xl font-bold mt-12 mb-5">Galeri</h2>
                    <div className="grid sm:grid-cols-2 gap-4">
                      {gallery.map((src, i) => (
                        <button
                          key={src}
                          type="button"
                          className="block aspect-video rounded-xl overflow-hidden border border-white/5 hover:border-accent/30 transition-colors"
                          data-zoom-src={asset(src)}
                          data-zoom-alt={`${project.title} screenshot ${i + 1}`}
                          aria-label={`Perbesar screenshot ${i + 1}`}
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={asset(src)} alt={`${project.title} screenshot ${i + 1}`} loading="lazy" className="w-full h-full object-cover" />
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </article>

              <aside className="space-y-6">
                <div className="p-6 bg-dark-light rounded-2xl border border-white/5">
                  <h2 className="font-display text-lg font-bold mb-2">Info proyek</h2>
                  <dl>
                    <InfoRow label="Peran">{project.role}</InfoRow>
                    <InfoRow label="Tipe">{project.type}</InfoRow>
                    <InfoRow label="Tahun">{project.year}</InfoRow>
                    <InfoRow label="Kategori">{categories.join(", ")}</InfoRow>
                    <InfoRow label="Situs">
                      {demo && (
                        <a href={demo} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline break-all">
                          {demo.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                        </a>
                      )}
                    </InfoRow>
                  </dl>
                </div>
                <div className="p-6 bg-dark-light rounded-2xl border border-white/5">
                  <h2 className="font-display text-lg font-bold mb-4">Tech stack</h2>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="px-3 py-1.5 bg-dark rounded-lg text-sm text-text-secondary border border-white/5 flex items-center gap-2">
                        <i className={techIcon(tech)} style={{ color: techColor(tech) }} />
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </aside>
            </div>

            {videos.length > 0 && (
              <section className="mt-20" aria-labelledby="videos-heading">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-8">
                  <div>
                    <p className="font-mono text-accent text-sm tracking-widest mb-3">{"// DIMAINKAN KREATOR"}</p>
                    <h2 id="videos-heading" className="font-display text-3xl font-bold">
                      Dimainkan <span className="text-accent">YouTuber</span>
                    </h2>
                  </div>
                  <p className="font-mono text-xs text-text-secondary">
                    {videos.length} video · {new Set(videos.map((v) => v.channel)).size} channel
                  </p>
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {videos.map((v) => (
                    <VideoCard key={v.youtubeId} video={v} />
                  ))}
                </div>
              </section>
            )}

            {all.length > 1 && (
              <nav aria-label="Navigasi proyek" className="mt-20 grid sm:grid-cols-2 gap-4">
                <a href={projectUrl(prev)} className="group p-6 bg-dark-light rounded-2xl border border-white/5 hover:border-accent/30 transition-colors">
                  <span className="flex items-center gap-2 font-mono text-xs text-text-secondary">
                    <ArrowLeftIcon className="w-4 h-4" /> Sebelumnya
                  </span>
                  <span className="block mt-2 font-display text-xl font-bold group-hover:text-accent transition-colors">{prev.title}</span>
                </a>
                <a href={projectUrl(next)} className="group p-6 bg-dark-light rounded-2xl border border-white/5 hover:border-accent/30 transition-colors sm:text-right">
                  <span className="flex items-center gap-2 font-mono text-xs text-text-secondary sm:justify-end">
                    Berikutnya <ArrowRightIcon className="w-4 h-4" />
                  </span>
                  <span className="block mt-2 font-display text-xl font-bold group-hover:text-accent transition-colors">{next.title}</span>
                </a>
              </nav>
            )}

            {related.length > 0 && (
              <section className="mt-20" aria-labelledby="related-heading">
                <div className="flex items-end justify-between gap-4 mb-8">
                  <h2 id="related-heading" className="font-display text-3xl font-bold">
                    Proyek <span className="text-accent">lainnya</span>
                  </h2>
                  <a href="/#portfolio" className="text-sm text-text-secondary hover:text-accent flex items-center gap-2">
                    Lihat semua <ArrowRightIcon className="w-4 h-4" />
                  </a>
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {related.map((p) => (
                    <MiniCard key={p.id} project={p} />
                  ))}
                </div>
              </section>
            )}
          </div>
        </Lightbox>
      </main>

      <SubpageFooter />
    </>
  );
}
