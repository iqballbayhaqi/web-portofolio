import ThemeToggle from "./ThemeToggle";
import { ArrowLeftIcon } from "./Icons";
import { data } from "@/lib/data";

/** Sticky top bar shared by the inner pages (project detail, games). */
export function SubpageNav({ backHref = "/#portfolio", backLabel = "Semua proyek" }: { backHref?: string; backLabel?: string }) {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[10001] focus:px-4 focus:py-2 focus:bg-accent focus:text-dark focus:rounded-lg"
      >
        Langsung ke konten utama
      </a>
      <nav
        className="sticky top-0 z-50 px-6 md:px-12 py-4 border-b border-white/5 backdrop-blur"
        style={{ background: "var(--navbar-surface)" }}
        aria-label="Menu Utama"
      >
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
          <a href="/" className="font-display text-xl font-bold tracking-tight hover:text-accent transition-colors" aria-label="Beranda">
            IB<span className="text-accent">.</span>
          </a>
          <div className="flex items-center gap-3">
            <a href={backHref} className="hidden sm:inline-flex items-center gap-2 text-sm text-text-secondary hover:text-accent transition-colors">
              <ArrowLeftIcon className="w-4 h-4" />
              {backLabel}
            </a>
            <ThemeToggle />
          </div>
        </div>
      </nav>
    </>
  );
}

export function SubpageFooter() {
  return (
    <footer className="py-8 px-6 border-t border-white/5" role="contentinfo">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-text-secondary text-sm">
          © 2026 <strong>{data.profile.name}</strong> - Software Engineer.
        </p>
        <nav aria-label="Footer Links" className="flex gap-4 text-sm text-text-secondary">
          <a href="/#about" className="hover:text-accent transition-colors">About</a>
          <a href="/#portfolio" className="hover:text-accent transition-colors">Portfolio</a>
          <a href="/games/" className="hover:text-accent transition-colors">Games</a>
          <a href="/#contact" className="hover:text-accent transition-colors">Contact</a>
        </nav>
      </div>
    </footer>
  );
}
