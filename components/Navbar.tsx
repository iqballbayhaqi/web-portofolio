"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import ThemeToggle from "./ThemeToggle";

gsap.registerPlugin(ScrollToPlugin);

const LINKS = [
  ["#about", "ABOUT"],
  ["#portfolio", "PORTFOLIO"],
  ["/games/", "GAMES"],
  ["#skills", "SKILLS"],
  ["#projects", "EXPERIENCE"],
  ["#education", "EDUCATION"],
  ["#contact", "CONTACT"],
] as const;

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 100);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Every in-page anchor on the site (nav, hero CTAs, footer) scrolls smoothly
  // with an 80px offset for the fixed navbar, and closes the mobile menu.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const anchor = (e.target as Element | null)?.closest?.('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;
      const href = anchor.getAttribute("href") || "";
      e.preventDefault();
      const target = href.length > 1 ? document.querySelector(href) : null;
      setMenuOpen(false);
      gsap.to(window, {
        duration: 1,
        scrollTo: target ? { y: target, offsetY: 80 } : { y: 0 },
        ease: "power4.inOut",
      });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    if (!menuOpen || !mobileMenuRef.current) return;
    const tween = gsap.from(mobileMenuRef.current.querySelectorAll(".mobile-nav-link"), {
      y: 50,
      opacity: 0,
      duration: 0.5,
      stagger: 0.1,
      ease: "power4.out",
    });
    return () => {
      tween.progress(1).kill();
    };
  }, [menuOpen]);

  return (
    <>
      <nav
        id="navbar"
        className={`fixed top-0 left-0 right-0 z-50 px-6 md:px-12 py-6 transition-all duration-300${scrolled ? " scrolled" : ""}`}
        role="navigation"
        aria-label="Menu Utama"
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <a href="#" className="nav-logo font-display text-xl font-bold tracking-tight hover:text-accent transition-colors">
            IB<span className="text-accent">.</span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            {LINKS.map(([href, label]) => (
              <a key={href} href={href} className="nav-link text-sm tracking-wide hover:text-accent transition-colors relative group">
                {label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-accent transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            <button
            id="menu-toggle"
            className={`md:hidden flex flex-col gap-1.5 p-2${menuOpen ? " active" : ""}`}
            aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="w-6 h-0.5 bg-white transition-all duration-300" />
            <span className="w-6 h-0.5 bg-white transition-all duration-300" />
          </button>
          </div>
        </div>
      </nav>

      <div
        id="mobile-menu"
        ref={mobileMenuRef}
        className={`fixed inset-0 bg-dark z-40 flex items-center justify-center transition-opacity duration-500 ${
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="text-center space-y-8">
          {LINKS.map(([href, label]) => (
            <a key={href} href={href} className="mobile-nav-link block font-display text-4xl font-bold hover:text-accent transition-colors">
              {label}
            </a>
          ))}
        </div>
      </div>
    </>
  );
}
