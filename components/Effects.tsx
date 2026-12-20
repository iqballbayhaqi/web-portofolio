"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * All page-wide GSAP work from the old script.js: loader, hero entrance, scroll
 * reveals, counters, cursor follower, parallax, magnetic buttons and the scroll
 * progress bar. It works on the server-rendered markup through selectors, the same
 * way the old script did, and renders the cursor + progress bar elements itself.
 */
export default function Effects() {
  useEffect(() => {
    const cleanups: (() => void)[] = [];
    const ctx = gsap.context(() => {});

    const listen = <K extends keyof DocumentEventMap>(
      target: Document | Window | Element,
      type: K | string,
      fn: (e: Event) => void,
    ) => {
      target.addEventListener(type, fn);
      cleanups.push(() => target.removeEventListener(type, fn));
    };

    /* ---------- scroll animations (run after the loader leaves) ---------- */
    const initScrollAnimations = () =>
      ctx.add(() => {
        gsap.from(".about-content", {
          scrollTrigger: { trigger: "#about", start: "top 80%", toggleActions: "play none none reverse" },
          x: -100,
          opacity: 0,
          duration: 1,
          ease: "power4.out",
        });
        gsap.from(".about-image", {
          scrollTrigger: { trigger: "#about", start: "top 80%", toggleActions: "play none none reverse" },
          x: 100,
          opacity: 0,
          duration: 1,
          ease: "power4.out",
        });

        gsap.utils.toArray<HTMLElement>(".counter").forEach((counter) => {
          const target = parseInt(counter.dataset.target || "0", 10);
          ScrollTrigger.create({
            trigger: counter,
            start: "top 90%",
            once: true,
            onEnter: () => {
              const state = { value: 0 };
              gsap.to(state, {
                value: target,
                duration: 2,
                ease: "power2.out",
                onUpdate: () => {
                  counter.textContent = String(Math.round(state.value));
                },
              });
            },
          });
        });

        // Batched so the stagger restarts for each group that scrolls in together.
        // The card's CSS `transition: all 0.5s` would trail every GSAP frame by half
        // a second, so it is switched off for the intro and restored afterwards,
        // together with the inline transform (which would otherwise block the
        // CSS hover lift).
        const cards = gsap.utils.toArray<HTMLElement>(".portfolio-card");
        if (cards.length) {
          gsap.set(cards, { y: 30, opacity: 0, scale: 0.97, transition: "none" });
          ScrollTrigger.batch(cards, {
            start: "top 95%",
            once: true,
            onEnter: (batch) =>
              gsap.to(batch, {
                y: 0,
                opacity: 1,
                scale: 1,
                duration: 0.45,
                stagger: { amount: 0.15 },
                ease: "power3.out",
                overwrite: "auto",
                clearProps: "transform,opacity,transition",
              }),
          });
        }

        gsap.utils.toArray<HTMLElement>(".skill-card").forEach((card, index) => {
          gsap.fromTo(
            card,
            { y: 80, opacity: 0 },
            {
              scrollTrigger: { trigger: card, start: "top 90%", toggleActions: "play none none none" },
              y: 0,
              opacity: 1,
              duration: 0.8,
              delay: index * 0.1,
              ease: "power4.out",
            },
          );
        });

        gsap.utils.toArray<HTMLElement>(".timeline-item").forEach((item, index) => {
          gsap.fromTo(
            item,
            { y: 50, opacity: 0 },
            {
              scrollTrigger: { trigger: item, start: "top 85%", toggleActions: "play none none none" },
              y: 0,
              opacity: 1,
              duration: 0.8,
              delay: index * 0.1,
              ease: "power4.out",
              onComplete: () => item.classList.add("visible"),
            },
          );
        });

        const contactItems = gsap.utils.toArray<HTMLElement>(".contact-item");
        gsap.set(contactItems, { y: 40, opacity: 0 });
        const revealContact = () =>
          gsap.to(contactItems, { y: 0, opacity: 1, duration: 0.6, stagger: 0.12, ease: "power3.out" });
        ScrollTrigger.create({ trigger: "#contact", start: "top 85%", once: true, onEnter: revealContact });
        // Direct navigation to #contact: it may already be on screen.
        const contact = document.querySelector("#contact");
        if (contact && contact.getBoundingClientRect().top < window.innerHeight) revealContact();
      });

    /* ---------- loader → hero ---------- */
    ctx.add(() => {
      const loader = document.getElementById("loader");
      const tl = gsap.timeline({
        onComplete: () => {
          gsap.to(loader, {
            yPercent: -100,
            duration: 0.8,
            ease: "power4.inOut",
            onComplete: () => {
              if (loader) loader.style.display = "none";
              gsap
                .timeline({ defaults: { ease: "power4.out" } })
                .to(".hero-subtitle", { opacity: 1, y: 0, duration: 1, delay: 0.2 })
                .to(".hero-title", { opacity: 1, y: 0, duration: 1.2 }, "-=0.6")
                .to(".hero-desc", { opacity: 1, y: 0, duration: 1 }, "-=0.8")
                .to(".hero-cta", { opacity: 1, y: 0, duration: 1 }, "-=0.6")
                .to(".scroll-indicator", { opacity: 1, duration: 1 }, "-=0.4");
              initScrollAnimations();
            },
          });
        },
      });
      tl.to(".loader-text span", { y: 0, duration: 0.8, ease: "power4.out" }).to(
        ".loader-bar",
        { width: "200px", duration: 1.5, ease: "power2.inOut" },
        "-=0.3",
      );
    });

    /* ---------- parallax, heading reveal ---------- */
    ctx.add(() => {
      gsap.utils.toArray<HTMLElement>(".floating-element").forEach((el) => {
        gsap.to(el, {
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 1 },
          y: -100,
          ease: "none",
        });
      });

      gsap.utils.toArray<HTMLElement>("section").forEach((section) => {
        const heading = section.querySelector("h2");
        if (!heading) return;
        gsap.from(heading, {
          scrollTrigger: { trigger: section, start: "top 85%", toggleActions: "play none none reverse" },
          y: 60,
          opacity: 0,
          duration: 1,
          ease: "power4.out",
        });
      });
    });

    /* ---------- magnetic hero buttons ---------- */
    document.querySelectorAll<HTMLElement>(".hero-cta a").forEach((btn) => {
      listen(btn, "mousemove", (e) => {
        const { clientX, clientY } = e as MouseEvent;
        const rect = btn.getBoundingClientRect();
        gsap.to(btn, {
          x: (clientX - rect.left - rect.width / 2) * 0.3,
          y: (clientY - rect.top - rect.height / 2) * 0.3,
          duration: 0.3,
          ease: "power2.out",
        });
      });
      listen(btn, "mouseleave", () => {
        gsap.to(btn, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1, 0.3)" });
      });
    });

    /* ---------- cursor follower ---------- */
    const cursor = document.getElementById("cursor");
    const trail = document.getElementById("cursor-trail");
    if (cursor && trail) {
      let mouseX = 0, mouseY = 0, cursorX = 0, cursorY = 0, trailX = 0, trailY = 0;
      let frame = 0;

      listen(document, "mouseenter", () => gsap.to([cursor, trail], { opacity: 1, duration: 0.3 }));
      listen(document, "mouseleave", () => gsap.to([cursor, trail], { opacity: 0, duration: 0.3 }));
      listen(document, "mousemove", (e) => {
        mouseX = (e as MouseEvent).clientX;
        mouseY = (e as MouseEvent).clientY;
      });

      const animate = () => {
        cursorX += (mouseX - cursorX) * 0.2;
        cursorY += (mouseY - cursorY) * 0.2;
        cursor.style.left = cursorX - 8 + "px";
        cursor.style.top = cursorY - 8 + "px";
        trailX += (mouseX - trailX) * 0.1;
        trailY += (mouseY - trailY) * 0.1;
        trail.style.left = trailX - 16 + "px";
        trail.style.top = trailY - 16 + "px";
        frame = requestAnimationFrame(animate);
      };
      animate();
      cleanups.push(() => cancelAnimationFrame(frame));

      // Delegated so cards rendered or re-filtered later still get the hover state.
      const selector = "a, button, input, textarea, .skill-card, .project-card";
      listen(document, "mouseover", (e) => {
        const hit = (e.target as Element | null)?.closest?.(selector);
        cursor.classList.toggle("hover", !!hit);
        trail.classList.toggle("hover", !!hit);
      });
    }

    /* ---------- scroll progress ---------- */
    const progress = document.getElementById("scroll-progress");
    if (progress) {
      listen(window, "scroll", () => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        progress.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + "%";
      });
    }

    listen(document, "visibilitychange", () => {
      if (document.visibilityState === "visible") ScrollTrigger.refresh();
    });

    return () => {
      cleanups.forEach((fn) => fn());
      ctx.revert();
    };
  }, []);

  return (
    <>
      <div
        id="cursor"
        className="fixed w-4 h-4 bg-accent rounded-full pointer-events-none z-[9999] mix-blend-difference opacity-0 hidden md:block"
      />
      <div
        id="cursor-trail"
        className="fixed w-8 h-8 border border-accent rounded-full pointer-events-none z-[9998] opacity-0 hidden md:block"
      />
      <div id="scroll-progress" className="fixed top-0 left-0 h-0.5 bg-accent z-[100] origin-left" style={{ width: "0%" }} />
    </>
  );
}
