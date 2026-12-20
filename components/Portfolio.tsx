"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { PortfolioFilter, Project } from "@/lib/data";
import ProjectLogo from "./ProjectLogo";
import { ITCH_URL, asset, projectUrl, techColor, techIcon, tint } from "@/lib/data";
import {
  ArrowRightIcon,
  ExternalIcon,
  EyeIcon,
  GithubIcon,
  GlobeIcon,
  ItchIcon,
  PhoneIcon,
  PlayIcon,
} from "./Icons";

const FILTER_ICONS: Record<string, (p: { className?: string }) => React.ReactElement> = {
  globe: GlobeIcon,
  phone: PhoneIcon,
  play: PlayIcon,
};
function ProjectCard({ project }: { project: Project }) {
  const c = project.color;
  const t = tint(c);
  return (
    <div
      className={`portfolio-card show group relative bg-dark rounded-2xl overflow-hidden border border-white/5 hover:border-accent/30 transition-all duration-500`}
      data-category={project.category.join(" ")}
    >
      <div className={`aspect-video bg-gradient-to-br from-${c}/20 via-${c}/10 to-dark overflow-hidden relative`}>
        {project.image ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={asset(project.image)}
              alt={project.title}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/20 to-transparent" />
          </>
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <ProjectLogo project={project} />
              <span className="font-mono text-xs text-text-secondary px-3 py-1 bg-dark/50 rounded-full">{project.subtitle}</span>
            </div>
          </div>
        )}
        <div className="absolute inset-0 bg-dark/90 opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center gap-4">
          <a
            href={projectUrl(project)}
            aria-label={`Detail ${project.title}`}
            title="Lihat detail"
            className={`w-12 h-12 bg-${c} rounded-full flex items-center justify-center text-dark hover:scale-110 transition-transform`}
          >
            <EyeIcon />
          </a>
          {project.links.demo && (
            <a
              href={project.links.demo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Buka ${project.title}`}
              className={`w-12 h-12 bg-${c} rounded-full flex items-center justify-center text-dark hover:scale-110 transition-transform`}
            >
              <ExternalIcon />
            </a>
          )}
          {project.links.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Repo GitHub ${project.title}`}
              className={`w-12 h-12 bg-${c} rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform`}
            >
              <GithubIcon />
            </a>
          )}
        </div>
      </div>
      <div className="p-6">
        <div className="flex items-center gap-2 mb-3">
          <span className={`px-2 py-1 bg-${c}/10 rounded text-xs text-${t} font-mono`}>{project.type}</span>
          <span className="px-2 py-1 bg-purple-500/10 rounded text-xs text-purple-400 font-mono">{project.year}</span>
        </div>
        <h3 className={`font-display text-xl font-bold mb-2 group-hover:text-${t} transition-colors`}>
          <a href={projectUrl(project)}>{project.title}</a>
        </h3>
        <p className="text-text-secondary text-sm mb-4 line-clamp-2">{project.description}</p>
        <div className="flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span key={tech} className="px-2 py-1 bg-dark-light rounded text-xs text-text-secondary flex items-center gap-1.5">
              <i className={techIcon(tech)} style={{ color: techColor(tech) }} />
              {tech}
            </span>
          ))}
        </div>
        <a
          href={projectUrl(project)}
          className="mt-5 inline-flex items-center gap-2 font-mono text-xs text-accent hover:gap-3 transition-all"
        >
          Lihat detail
          <ArrowRightIcon className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
}

export default function Portfolio({ projects, filters }: { projects: Project[]; filters: PortfolioFilter[] }) {
  const [active, setActive] = useState(filters[0]?.id ?? "all");
  const gridRef = useRef<HTMLDivElement>(null);
  const firstRun = useRef(true);

  // Show/hide is driven through GSAP rather than React state, because a card that
  // has not scrolled into view yet still carries the entrance tween's inline
  // opacity:0 — only an explicit tween to 1 can reveal it.
  useEffect(() => {
    if (firstRun.current) {
      firstRun.current = false;
      return;
    }
    const cards = gridRef.current?.querySelectorAll<HTMLElement>(".portfolio-card") ?? [];
    let shown = 0;
    let pending = 0;
    // Filtering changes the page height, so every scroll trigger below the grid
    // (experience, contact, …) must re-measure or it never fires.
    const settled = () => {
      if (--pending <= 0) ScrollTrigger.refresh();
    };
    cards.forEach((card) => {
      const categories = (card.dataset.category || "").split(" ");
      const visible = active === "all" || categories.includes(active);
      if (visible) {
        card.classList.remove("hidden");
        card.classList.add("show");
        card.style.display = "";
        pending++;
        gsap.to(card, {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.4,
          delay: shown * 0.04,
          ease: "power2.out",
          overwrite: "auto",
          onComplete: settled,
        });
        shown++;
      } else {
        pending++;
        gsap.to(card, {
          opacity: 0,
          scale: 0.8,
          duration: 0.25,
          ease: "power2.in",
          overwrite: "auto",
          onComplete: () => {
            card.classList.remove("show");
            card.classList.add("hidden");
            card.style.display = "none";
            settled();
          },
        });
      }
    });
  }, [active]);

  return (
    <>
      <div className="portfolio-filters flex flex-wrap justify-center gap-2 mb-12">
        {filters.map((filter) => {
          const Icon = filter.icon ? FILTER_ICONS[filter.icon] : undefined;
          const isActive = filter.id === active;
          return (
            <button
              key={filter.id}
              type="button"
              onClick={() => setActive(filter.id)}
              aria-pressed={isActive}
              className={`portfolio-tab${isActive ? " active" : ""} px-6 py-3 rounded-full font-mono text-sm transition-all duration-300 ${
                isActive
                  ? "bg-accent text-dark"
                  : "bg-dark border border-white/10 text-text-secondary hover:border-accent/50 hover:text-accent"
              }`}
            >
              {filter.icon ? (
                <span className="flex items-center gap-2">
                  {Icon && <Icon className="w-4 h-4" />} {filter.label}
                </span>
              ) : (
                filter.label
              )}
            </button>
          );
        })}
        <a
          href="/games/"
          className="px-6 py-3 rounded-full font-mono text-sm transition-all duration-300 bg-dark border border-accent/40 text-accent hover:bg-accent/10"
        >
          <span className="flex items-center gap-2">
            Halaman Games
            <ArrowRightIcon className="w-4 h-4" />
          </span>
        </a>
        <a
          href={ITCH_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-3 rounded-full font-mono text-sm transition-all duration-300 bg-dark border border-white/10 text-text-secondary hover:border-accent/50 hover:text-accent"
        >
          <span className="flex items-center gap-2">
            <ItchIcon className="w-4 h-4" />
            Itch.io
          </span>
        </a>
      </div>

      <div id="portfolio-grid" ref={gridRef} className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </>
  );
}
