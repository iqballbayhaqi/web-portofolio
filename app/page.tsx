import Navbar from "@/components/Navbar";
import Effects from "@/components/Effects";
import Portfolio from "@/components/Portfolio";
import Duration from "@/components/Duration";
import {
  ArrowRightIcon,
  BulbIcon,
  CalendarIcon,
  CertificateIcon,
  CheckIcon,
  DiscordIcon,
  DownloadIcon,
  GithubIcon,
  InstagramIcon,
  LinkedinIcon,
  MailIcon,
  PinIcon,
  StarIcon,
  UpworkIcon,
  UsersIcon,
} from "@/components/Icons";
import { asset, calculateDuration, data, sortedPortfolio, techColor, techIcon, tint } from "@/lib/data";
import type { Education, Experience, HirePlatform } from "@/lib/data";
import { homeJsonLd } from "@/lib/seo";

const { profile, stats, skills, social, experience, education, hirePlatforms, portfolioFilters } = data;

export default function Home() {
  return (
    <>
      {homeJsonLd.map((block, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(block) }} />
      ))}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[10001] focus:px-4 focus:py-2 focus:bg-accent focus:text-dark focus:rounded-lg"
      >
        Langsung ke konten utama
      </a>

      <Effects />

      {/* Loader */}
      <div id="loader" className="fixed inset-0 bg-dark z-[10000] flex items-center justify-center">
        <div className="text-center">
          <div className="loader-text font-display text-4xl md:text-6xl font-bold overflow-hidden">
            <span className="loader-name inline-block">{profile.loaderText || profile.nickname || "LOADING"}</span>
          </div>
          <div className="loader-bar w-0 h-0.5 bg-accent mt-4 mx-auto" />
        </div>
      </div>

      <Navbar />

      <main id="main-content" role="main">
        <Hero />
        <About />
        <PortfolioSection />
        <Skills />
        <ExperienceSection />
        <EducationSection />
        <Hire />
        <Contact />
      </main>

      <footer className="py-8 px-6 border-t border-white/5" role="contentinfo">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-text-secondary text-sm">
            © 2026 <strong>Iqbal Baihaqi Abdullah</strong> - Software Engineer. Built with <span className="text-accent">♥</span> and
            lots of coffee.
          </p>
          <nav aria-label="Footer Links" className="flex gap-4 text-sm text-text-secondary">
            <a href="#about" className="hover:text-accent transition-colors">About</a>
            <a href="#portfolio" className="hover:text-accent transition-colors">Portfolio</a>
            <a href="/games/" className="hover:text-accent transition-colors">Games</a>
            <a href="#contact" className="hover:text-accent transition-colors">Contact</a>
            <a href={social.github} target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">GitHub</a>
            <a href={social.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">LinkedIn</a>
          </nav>
        </div>
      </footer>
    </>
  );
}

function Hero() {
  const company = (profile.company || "").trim();
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden px-6" aria-label="Perkenalan Iqbal Baihaqi Abdullah">
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="absolute top-1/4 left-10 w-32 h-32 bg-accent/10 rounded-full blur-3xl floating-element" />
      <div className="absolute bottom-1/4 right-10 w-40 h-40 bg-accent/5 rounded-full blur-3xl floating-element" style={{ animationDelay: "-2s" }} />

      <div className="text-center z-10 max-w-5xl mx-auto">
        <div className="overflow-hidden mb-4">
          <p className="hero-subtitle font-mono text-accent text-sm md:text-base tracking-widest">{profile.title}</p>
        </div>
        <div className="overflow-hidden">
          <h1 className="hero-title font-display text-5xl md:text-7xl lg:text-9xl font-bold leading-none tracking-tight">
            {profile.name}
            <span className="sr-only"> - {profile.title} di Jakarta</span>
          </h1>
        </div>
        <div className="overflow-hidden mt-6 md:mt-8">
          <p className="hero-desc text-text-secondary text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            <span className="hero-description-text">{profile.heroDescription}</span>
            {company && (
              <span className="hero-company-line">
                {" "}Saat ini bekerja di <span className="hero-company text-accent font-semibold">{company}</span>.
              </span>
            )}
          </p>
        </div>

        <div className="hero-cta mt-10 md:mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="#portfolio" className="group relative px-8 py-4 bg-accent text-dark font-semibold rounded-full overflow-hidden transition-transform hover:scale-105">
            <span className="relative z-10">View Projects</span>
            <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          </a>
          <a href="#contact" className="px-8 py-4 border border-text-secondary/30 rounded-full hover:border-accent hover:text-accent transition-colors">
            Get in Touch
          </a>
          {profile.resume && (
            <a
              href={asset(profile.resume)}
              download
              className="download-cv-link group px-8 py-4 border border-accent/50 rounded-full hover:bg-accent hover:text-dark transition-all duration-300 flex items-center gap-2"
            >
              <DownloadIcon />
              <span>Download CV</span>
            </a>
          )}
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 scroll-indicator">
        <div className="flex flex-col items-center gap-2 text-text-secondary">
          <span className="text-xs tracking-widest">SCROLL</span>
          <div className="w-px h-12 bg-gradient-to-b from-accent to-transparent" />
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="py-24 md:py-32 px-6 relative" aria-labelledby="about-heading">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="about-content">
            <p className="font-mono text-accent text-sm tracking-widest mb-4">{"// ABOUT ME"}</p>
            <h2 id="about-heading" className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-8">
              Building the <span className="text-accent">Future</span>,
              <br />
              One Line at a Time
            </h2>
            <div className="space-y-6 text-text-secondary text-lg leading-relaxed">
              <p className="about-bio">{profile.bio}</p>
              <p>
                My journey began as a Game Developer with Unity &amp; C#, evolved into Full Stack development, and now I specialize
                in Frontend technologies including React.js, Next.js, and TypeScript. I&apos;m driven by creating seamless user
                experiences and continuously exploring emerging technologies and industry best practices.
              </p>
            </div>

            <div className="stats-container mt-10 grid grid-cols-3 gap-6">
              {stats.map((stat) => (
                <div key={stat.label} className="stat-item">
                  <span className="block font-display text-4xl md:text-5xl font-bold text-accent counter" data-target={stat.value}>
                    0
                  </span>
                  <span className="text-text-secondary text-sm">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="about-image relative">
            <div className="relative aspect-square max-w-md mx-auto">
              <div className="absolute -inset-4 border border-accent/20 rounded-lg" />
              <div className="absolute -inset-8 border border-accent/10 rounded-lg" />
              <div className="relative w-full h-full bg-gradient-to-br from-dark-light to-dark rounded-lg overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={asset(profile.photo || "assets/img/photo_profile.png")}
                  alt={`${profile.name}, ${profile.title} di Jakarta`}
                  className="about-photo w-full h-full object-cover object-center"
                  loading="lazy"
                  width={400}
                  height={400}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 font-mono text-xs text-text-secondary/80 bg-dark/80 backdrop-blur-sm p-3 rounded-lg">
                  <p>const developer = {"{"}</p>
                  <p className="pl-4">name: &quot;Iqbal Baihaqi Abdullah&quot;,</p>
                  <p className="pl-4">role: &quot;Frontend Developer&quot;,</p>
                  <p className="pl-4">
                    status: <span className="text-accent">&quot;Open to work&quot;</span>
                  </p>
                  <p>{"};"}</p>
                </div>
              </div>
              <div className="absolute -right-4 -bottom-4 bg-accent text-dark px-4 py-2 rounded-full font-mono text-sm font-semibold">
                Available for hire
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function PortfolioSection() {
  return (
    <section id="portfolio" className="py-24 md:py-32 px-6 bg-dark-light relative overflow-hidden" aria-labelledby="portfolio-heading">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 text-6xl font-mono text-accent">&lt;/&gt;</div>
        <div className="absolute bottom-20 right-10 text-6xl font-mono text-accent">{"{...}"}</div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <p className="font-mono text-accent text-sm tracking-widest mb-4">{"// PORTFOLIO"}</p>
            <h2 id="portfolio-heading" className="font-display text-4xl md:text-5xl lg:text-6xl font-bold">
              Featured <span className="text-accent">Projects</span>
            </h2>
            <p className="text-text-secondary mt-4 max-w-xl">
              Here are some projects I&apos;ve worked on, from web applications to game development.
            </p>
          </div>
          <a
            href={social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="view-github mt-6 md:mt-0 text-text-secondary hover:text-accent transition-colors flex items-center gap-2 group"
          >
            View all on GitHub
            <ArrowRightIcon className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        <Portfolio projects={sortedPortfolio(data.portfolio)} filters={portfolioFilters} />

        <div className="text-center mt-12">
          <a
            href={social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 bg-dark border border-accent/30 text-accent rounded-full font-mono text-sm hover:bg-accent hover:text-dark transition-all duration-300 group"
            aria-label="Lihat lebih banyak project di GitHub"
          >
            <GithubIcon />
            View More Projects
            <ArrowRightIcon className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="py-24 md:py-32 px-6 relative overflow-hidden" aria-labelledby="skills-heading">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="font-mono text-accent text-sm tracking-widest mb-4">{"// MY SKILLS"}</p>
          <h2 id="skills-heading" className="font-display text-4xl md:text-5xl lg:text-6xl font-bold">
            Tech <span className="text-accent">Stack</span>
          </h2>
        </div>

        <div className="skills-container grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill) => (
            <div
              key={skill.id}
              className="skill-card group p-8 bg-dark rounded-2xl border border-white/5 hover:border-accent/30 transition-all duration-500 hover:-translate-y-2"
            >
              <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors">
                <i className={`${skill.icon} text-3xl text-accent`} />
              </div>
              <h3 className="font-display text-xl font-bold mb-4">{skill.title}</h3>
              <div className="flex flex-wrap gap-2">
                {skill.technologies.map((tech) => (
                  <span key={tech.name} className="tech-tag px-3 py-1.5 bg-dark-light rounded-full text-sm text-text-secondary flex items-center gap-2">
                    <i className={tech.icon} style={{ color: tech.color }} /> {tech.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ExperienceLogo({ exp }: { exp: Experience }) {
  const t = tint(exp.color);
  if (exp.logo) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={asset(exp.logo)}
        alt={exp.company}
        loading="lazy"
        className={`w-full h-full ${exp.logoFit === "contain" ? "object-contain bg-white p-1" : "object-cover"} rounded-xl`}
      />
    );
  }
  if (exp.isDevicon) return <i className={`devicon-${exp.companyShort}-plain text-2xl text-${t}`} />;
  return (
    <span className={`font-display text-${exp.companyShort.length > 3 ? "lg" : "2xl"} font-bold text-${t}`}>{exp.companyShort}</span>
  );
}

function ExperienceItem({ exp, last }: { exp: Experience; last: boolean }) {
  const c = exp.color;
  const t = tint(c);
  return (
    <div className={`timeline-item relative flex flex-col md:flex-row gap-8 ${last ? "" : "mb-12 md:mb-16"}`}>
      <div className={`absolute left-0 md:left-1/2 w-4 h-4 bg-${c} rounded-full md:-translate-x-1/2 ring-4 ring-${c}/20 z-10`}>
        {exp.isCurrent && <div className="absolute inset-0 bg-accent rounded-full animate-ping opacity-50" />}
      </div>

      <div className="md:w-1/2 md:text-right md:pr-12 pl-8 md:pl-0">
        {exp.isCurrent ? (
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 rounded-full border border-accent/30 mb-4">
            <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />
            <span className="font-mono text-accent text-sm">Current Position</span>
          </div>
        ) : (
          <p className={`font-mono text-${t} text-sm mb-1`}>{exp.position}</p>
        )}
        <p className="font-mono text-text-secondary text-sm">{exp.period}</p>
        <p className="text-text-secondary/60 text-sm">
          <Duration
            period={exp.period}
            initial={calculateDuration(exp.period)}
            suffix={exp.type !== "Full-time" ? ` (${exp.type})` : ""}
          />
        </p>
      </div>

      <div className="md:w-1/2 pl-8 md:pl-12">
        <div className={`group p-6 bg-dark-light rounded-2xl border border-white/5 hover:border-${c}/30 transition-all duration-500 hover:-translate-y-1`}>
          <div className="flex items-start gap-4 mb-4">
            <div className={`w-14 h-14 bg-${c}/20 rounded-xl flex items-center justify-center flex-shrink-0 overflow-hidden`}>
              <ExperienceLogo exp={exp} />
            </div>
            <div>
              <h3 className="font-display text-xl font-bold text-white">{exp.position}</h3>
              <p className={`text-${t}`}>{exp.company}</p>
              {exp.location && (
                <p className="text-text-secondary/60 text-xs mt-1 flex items-center gap-1">
                  <PinIcon className="w-3 h-3" />
                  {exp.location}
                </p>
              )}
              {exp.vendor && (
                <div className="relative group/vendor inline-block">
                  <p className="text-text-secondary/60 text-xs mt-1 cursor-help border-b border-dashed border-text-secondary/30">via {exp.vendor}</p>
                  <div className="absolute left-0 bottom-full mb-2 px-3 py-2 bg-dark border border-white/10 rounded-lg text-xs text-text-secondary opacity-0 invisible group-hover/vendor:opacity-100 group-hover/vendor:visible transition-all duration-200 whitespace-nowrap z-20 shadow-lg">
                    <div className="absolute left-4 top-full w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-white/10" />
                    Outsourced via {exp.vendor}
                  </div>
                </div>
              )}
            </div>
          </div>
          <p className="text-text-secondary text-sm mb-4 leading-relaxed">{exp.description}</p>
          <div className="flex flex-wrap gap-2">
            {exp.technologies.map((tech) => (
              <span key={tech} className={`px-2.5 py-1 bg-dark rounded-lg text-xs text-${t} border border-${c}/20 flex items-center gap-1.5`}>
                <i className={techIcon(tech)} style={{ color: techColor(tech) }} />
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ExperienceSection() {
  return (
    <section id="projects" className="py-24 md:py-32 px-6" aria-labelledby="experience-heading">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="font-mono text-accent text-sm tracking-widest mb-4">{"// EXPERIENCE"}</p>
          <h2 id="experience-heading" className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Work <span className="text-accent">Experience</span>
          </h2>
          <a
            href={social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="view-linkedin inline-flex items-center gap-2 text-text-secondary hover:text-accent transition-colors group"
          >
            View full history on LinkedIn
            <ArrowRightIcon className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        <div className="experience-timeline relative">
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-accent via-accent/50 to-transparent md:-translate-x-1/2" />
          {experience.map((exp, i) => (
            <ExperienceItem key={exp.id} exp={exp} last={i === experience.length - 1} />
          ))}
          <div className="absolute left-0 md:left-1/2 bottom-0 w-3 h-3 bg-dark-light border-2 border-text-secondary/30 rounded-full md:-translate-x-1/2" />
        </div>
      </div>
    </section>
  );
}

function EducationCard({ edu }: { edu: Education }) {
  const c = edu.color;
  const t = tint(c);
  return (
    <div className="education-card group relative">
      <div className={`relative bg-dark rounded-3xl border border-white/5 hover:border-${c}/30 transition-all duration-500 overflow-hidden`}>
        <div className={`absolute top-0 right-0 w-96 h-96 bg-${c}/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-${c}/20 transition-all duration-500`} />

        <div className="relative p-8 md:p-12">
          <div className="flex flex-col lg:flex-row gap-8 items-start">
            <div className="flex-shrink-0">
              <div className="relative">
                <div
                  className={`w-24 h-24 md:w-32 md:h-32 rounded-2xl overflow-hidden bg-${c}/20 flex items-center justify-center border border-${c}/30 group-hover:scale-105 transition-transform duration-500`}
                >
                  {edu.logo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={asset(edu.logo)} alt={edu.institution} loading="lazy" className="w-full h-full object-cover rounded-2xl" />
                  ) : (
                    <span className={`font-display text-4xl md:text-5xl font-bold text-${t}`}>{edu.logoText || edu.institution.charAt(0)}</span>
                  )}
                </div>
                <div className={`absolute -bottom-2 -right-2 px-3 py-1 bg-${c} text-dark text-xs font-bold rounded-full uppercase tracking-wide`}>
                  {edu.type}
                </div>
              </div>
            </div>

            <div className="flex-1">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
                <div>
                  <h3 className={`font-display text-2xl md:text-3xl font-bold text-white group-hover:text-${t} transition-colors`}>{edu.institution}</h3>
                  <p className={`text-${t} font-semibold text-lg mt-1`}>{edu.program}</p>
                  <div className="flex flex-wrap items-center gap-4 mt-3 text-text-secondary text-sm">
                    <span className="flex items-center gap-2">
                      <CalendarIcon className="w-4 h-4" />
                      {edu.period}
                    </span>
                    <span className="flex items-center gap-2">
                      <PinIcon className="w-4 h-4" />
                      {edu.location}
                    </span>
                  </div>
                </div>

                {edu.featured && (
                  <div className={`flex items-center gap-2 px-4 py-2 bg-${c}/10 rounded-full border border-${c}/30`}>
                    <StarIcon className={`w-4 h-4 text-${t}`} />
                    <span className={`text-${t} text-sm font-semibold`}>Featured</span>
                  </div>
                )}
              </div>

              <p className="text-text-secondary leading-relaxed mb-6">{edu.description}</p>

              {edu.highlights && edu.highlights.length > 0 && (
                <div className="mb-6 grid md:grid-cols-2 gap-3">
                  {edu.highlights.map((highlight) => (
                    <div key={highlight} className="flex items-start gap-3 p-3 bg-dark-light/50 rounded-xl">
                      <div className={`w-6 h-6 rounded-full bg-${c}/20 flex items-center justify-center flex-shrink-0 mt-0.5`}>
                        <CheckIcon className={`w-3.5 h-3.5 text-${t}`} />
                      </div>
                      <span className="text-text-secondary text-sm">{highlight}</span>
                    </div>
                  ))}
                </div>
              )}

              <div>
                <p className="text-white font-semibold mb-3 flex items-center gap-2">
                  <BulbIcon className={`w-5 h-5 text-${t}`} />
                  Skills yang dipelajari
                </p>
                <div className="flex flex-wrap gap-2">
                  {edu.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`px-3 py-1.5 bg-dark-light rounded-lg text-sm text-text-secondary border border-white/5 hover:border-${c}/30 hover:text-${t} transition-all duration-300 flex items-center gap-2`}
                    >
                      <i className={techIcon(skill)} style={{ color: techColor(skill) }} />
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {edu.certificate && (
                <div className="mt-6 pt-6 border-t border-white/5">
                  <a
                    href={asset(edu.certificate)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 px-6 py-3 bg-${c}/10 border border-${c}/30 rounded-full text-${t} hover:bg-${c} hover:text-dark transition-all duration-300 font-semibold text-sm`}
                  >
                    <CertificateIcon />
                    Lihat Sertifikat
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function EducationSection() {
  if (!education?.length) return null;
  return (
    <section id="education" className="py-24 md:py-32 px-6 bg-dark-light relative overflow-hidden" aria-labelledby="education-heading">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 right-10 text-6xl font-mono text-yellow-400">📚</div>
        <div className="absolute bottom-20 left-10 text-6xl font-mono text-yellow-400">🎓</div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <p className="font-mono text-accent text-sm tracking-widest mb-4">{"// EDUCATION"}</p>
          <h2 id="education-heading" className="font-display text-4xl md:text-5xl lg:text-6xl font-bold">
            Coding <span className="text-accent">Bootcamp</span>
          </h2>
          <p className="text-text-secondary mt-4 max-w-2xl mx-auto">Perjalanan intensif yang mengubah karir saya menjadi developer profesional.</p>
        </div>
        <div id="education-container" className="grid gap-8">
          {education.map((edu) => (
            <EducationCard key={edu.id} edu={edu} />
          ))}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
    </section>
  );
}

function PlatformIcon({ platform }: { platform: HirePlatform }) {
  const img = (src: string) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={platform.name} className="w-8 h-8 object-contain" />
  );
  switch (platform.icon) {
    case "freelancer":
      return img("/assets/img/freelancer-logo.png");
    case "fastwork":
      return img("/assets/img/fastwork-logo.png");
    case "sribulancer":
      return img("/assets/img/sribulancer-logo.png");
    default:
      return <UpworkIcon className="w-8 h-8" />;
  }
}

function Hire() {
  const active = (hirePlatforms || []).filter((p) => p.active !== false);
  return (
    <section id="hire" className="py-24 md:py-32 px-6 relative overflow-hidden" aria-labelledby="hire-heading">
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <span className="text-accent font-mono text-sm tracking-wider">{"// FREELANCE"}</span>
          <h2 id="hire-heading" className="font-display text-4xl md:text-5xl font-bold mt-4">
            Hire Me <span className="text-accent">On</span>
          </h2>
          <p className="text-text-secondary mt-4 max-w-2xl mx-auto">
            Butuh jasa pengembangan web atau aplikasi? Hubungi saya melalui platform freelance berikut.
          </p>
        </div>

        <div id="hire-platforms" className="flex flex-wrap justify-center gap-6">
          {active.map((platform) => (
            <a
              key={platform.name}
              href={platform.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`hire-card group relative p-6 bg-dark-light rounded-2xl border border-white/5 hover:border-[${platform.color}]/50 transition-all duration-500 hover:-translate-y-2 text-center overflow-hidden w-full sm:w-[calc(50%-12px)] md:w-[calc(25%-18px)] min-w-[200px]`}
            >
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500"
                style={{ background: `radial-gradient(circle at center, ${platform.color}, transparent 70%)` }}
              />
              <div
                className="w-16 h-16 mx-auto mb-4 rounded-xl flex items-center justify-center transition-all duration-300"
                style={{ background: `${platform.color}20`, color: platform.color }}
              >
                <PlatformIcon platform={platform} />
              </div>
              <h3 className={`font-display text-lg font-bold text-white group-hover:text-[${platform.color}] transition-colors duration-300`}>
                {platform.name}
              </h3>
              <p className="text-text-secondary text-sm mt-1">{platform.description}</p>
              <div
                className="mt-4 flex items-center justify-center gap-2 text-sm opacity-0 group-hover:opacity-100 transition-all duration-300"
                style={{ color: platform.color }}
              >
                <span>Visit Profile</span>
                <ArrowRightIcon className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const socials = [
    { href: social.github, title: "GitHub", label: "Kunjungi profil GitHub Iqbal Baihaqi Abdullah", Icon: GithubIcon },
    { href: social.linkedin, title: "LinkedIn", label: "Kunjungi profil LinkedIn Iqbal Baihaqi Abdullah", Icon: LinkedinIcon },
    { href: social.instagram, title: "Instagram", label: "Kunjungi profil Instagram Iqbal Baihaqi Abdullah", Icon: InstagramIcon },
    ...(social.discord
      ? [{ href: social.discord, title: "Discord", label: "Hubungi Iqbal Baihaqi Abdullah via Discord", Icon: DiscordIcon }]
      : []),
  ];

  return (
    <section id="contact" className="py-24 md:py-32 px-6 bg-dark-light relative overflow-hidden" aria-labelledby="contact-heading">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/5 rounded-full blur-3xl" />

      <div className="max-w-4xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <p className="font-mono text-accent text-sm tracking-widest mb-4">{"// GET IN TOUCH"}</p>
          <h2 id="contact-heading" className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Let&apos;s Work <span className="text-accent">Together</span>
          </h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            Punya proyek menarik atau ingin berkolaborasi? Jangan ragu untuk menghubungi saya. Saya selalu terbuka untuk diskusi
            tentang ide-ide baru dan peluang kerjasama.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="contact-item text-center p-6 bg-dark rounded-2xl border border-white/5 hover:border-accent/30 transition-all duration-300">
            <div className="w-16 h-16 bg-accent/10 rounded-xl flex items-center justify-center mx-auto mb-4">
              <MailIcon className="w-8 h-8 text-accent" />
            </div>
            <h4 className="font-semibold mb-2">Email</h4>
            <a href={`mailto:${profile.email}`} className="contact-email-link text-text-secondary hover:text-accent transition-colors text-sm">
              <span className="contact-email">{profile.email}</span>
            </a>
          </div>

          <div className="contact-item text-center p-6 bg-dark rounded-2xl border border-white/5 hover:border-accent/30 transition-all duration-300">
            <div className="w-16 h-16 bg-accent/10 rounded-xl flex items-center justify-center mx-auto mb-4">
              <PinIcon className="w-8 h-8 text-accent" />
            </div>
            <h4 className="font-semibold mb-2">Location</h4>
            <p className="text-text-secondary text-sm">Banyumas and Jakarta</p>
          </div>

          <div className="contact-item text-center p-6 bg-dark rounded-2xl border border-white/5 hover:border-accent/30 transition-all duration-300">
            <div className="w-16 h-16 bg-accent/10 rounded-xl flex items-center justify-center mx-auto mb-4">
              <UsersIcon className="w-8 h-8 text-accent" />
            </div>
            <h4 className="font-semibold mb-4">Follow Me</h4>
            <div className="flex gap-3 justify-center flex-wrap">
              {socials.map(({ href, title, label, Icon }) => (
                <a
                  key={title}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={title}
                  aria-label={label}
                  className="w-10 h-10 bg-dark-light border border-white/10 rounded-lg flex items-center justify-center hover:bg-accent hover:text-dark hover:border-accent transition-all duration-300"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
