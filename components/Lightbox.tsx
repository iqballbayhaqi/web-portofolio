"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { CloseIcon } from "./Icons";

type Media = { kind: "image"; src: string; alt: string } | { kind: "youtube"; id: string; title: string };

const youtubeSrc = (id: string) => `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0`;

/**
 * Media viewer for the project detail page. Works by event delegation on the
 * server-rendered markup inside `children`:
 *   [data-zoom-src]        opens the image in a full-screen lightbox
 *   [data-youtube-modal]   opens a YouTube player in the same overlay
 *   [data-youtube-inline]  swaps the thumbnail for the player in place (article embeds)
 * Escape, the close button or a click on the backdrop closes it and returns focus.
 */
export default function Lightbox({ children }: { children: React.ReactNode }) {
  const [media, setMedia] = useState<Media | null>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => {
    setMedia(null);
    document.body.style.overflow = "";
    openerRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!media) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [media, close]);

  const onClick = (e: React.MouseEvent) => {
    const target = e.target as Element;

    const inline = target.closest<HTMLElement>("[data-youtube-inline]");
    if (inline) {
      e.preventDefault();
      const iframe = document.createElement("iframe");
      iframe.src = youtubeSrc(inline.dataset.youtubeInline || "");
      iframe.title = inline.dataset.youtubeTitle || "Video YouTube";
      iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      iframe.allowFullscreen = true;
      inline.replaceChildren(iframe);
      inline.removeAttribute("data-youtube-inline");
      return;
    }

    const modal = target.closest<HTMLElement>("[data-youtube-modal]");
    if (modal) {
      e.preventDefault();
      openerRef.current = modal;
      document.body.style.overflow = "hidden";
      setMedia({ kind: "youtube", id: modal.dataset.youtubeModal || "", title: modal.dataset.youtubeTitle || "Video YouTube" });
      return;
    }

    const zoom = target.closest<HTMLElement>("[data-zoom-src]");
    if (zoom) {
      openerRef.current = zoom;
      document.body.style.overflow = "hidden";
      setMedia({ kind: "image", src: zoom.dataset.zoomSrc || "", alt: zoom.dataset.zoomAlt || "" });
    }
  };

  return (
    <div onClick={onClick}>
      {children}
      {media && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4 md:p-10"
          role="dialog"
          aria-modal="true"
          aria-label={media.kind === "youtube" ? media.title : "Pratinjau gambar"}
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
        >
          <button
            ref={closeRef}
            type="button"
            onClick={close}
            className="absolute top-4 right-4 w-11 h-11 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white/20 z-10"
            aria-label="Tutup"
          >
            <CloseIcon />
          </button>
          {media.kind === "image" ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={media.src} alt={media.alt} className="max-w-full max-h-full rounded-lg object-contain" />
          ) : (
            <div className="w-full max-w-5xl aspect-video">
              <iframe
                src={youtubeSrc(media.id)}
                title={media.title}
                className="w-full h-full rounded-lg"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
