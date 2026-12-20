"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { CloseIcon } from "./Icons";

type Shot = { src: string; alt: string };

/**
 * Screenshot lightbox for the project detail page. Any element inside `children`
 * with a `data-zoom-src` attribute opens it; Escape, the close button or a click
 * on the backdrop closes it and returns focus to the opener.
 */
export default function Lightbox({ children }: { children: React.ReactNode }) {
  const [shot, setShot] = useState<Shot | null>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => {
    setShot(null);
    document.body.style.overflow = "";
    openerRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!shot) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [shot, close]);

  const onClick = (e: React.MouseEvent) => {
    const trigger = (e.target as Element).closest<HTMLElement>("[data-zoom-src]");
    if (!trigger) return;
    openerRef.current = trigger;
    document.body.style.overflow = "hidden";
    setShot({ src: trigger.dataset.zoomSrc || "", alt: trigger.dataset.zoomAlt || "" });
  };

  return (
    <div onClick={onClick}>
      {children}
      {shot && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4 md:p-10"
          role="dialog"
          aria-modal="true"
          aria-label="Pratinjau gambar"
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
        >
          <button
            ref={closeRef}
            type="button"
            onClick={close}
            className="absolute top-4 right-4 w-11 h-11 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white/20"
            aria-label="Tutup pratinjau"
          >
            <CloseIcon />
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={shot.src} alt={shot.alt} className="max-w-full max-h-full rounded-lg object-contain" />
        </div>
      )}
    </div>
  );
}
