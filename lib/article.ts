import { Marked, type Tokens } from "marked";
import { asset } from "./data";
import type { CreatorVideo } from "./data";

/**
 * Renders a project's `longDescription` (Markdown) into article HTML at build time.
 *
 * On top of normal Markdown (headings, **bold**, lists, > quotes, [links](…)):
 *   ![alt](assets/foto.png "Caption")   image or GIF, with caption, click to zoom
 *   ![alt](assets/klip.mp4 "Caption")    video (.mp4 / .webm / .mov) with controls
 *   ![gif:alt](assets/klip.mp4)          video that plays like a GIF (muted, looping)
 *   https://youtu.be/VIDEO_ID           a YouTube link alone on its line becomes an embed
 *
 * Paths may be relative to the site root ("assets/…"), like everywhere else in data.json.
 */

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

const VIDEO = /\.(mp4|webm|mov)(\?.*)?$/i;

/** The video id of a YouTube watch / share / shorts / embed URL, or null. */
export function youtubeId(url: string): string | null {
  const m = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/))([\w-]{11})/);
  return m ? m[1] : null;
}

/** Click-to-load YouTube embed: just a thumbnail until clicked (see components/Lightbox.tsx). */
export function youtubeEmbedHtml(id: string, title = "Video YouTube", thumbnail?: string) {
  const thumb = thumbnail ? asset(thumbnail) : `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
  return `<figure class="article-media"><div class="yt-lite" data-youtube-inline="${esc(id)}" data-youtube-title="${esc(title)}">
<img src="${esc(thumb)}" alt="${esc(title)}" loading="lazy">
<button type="button" class="yt-lite-play" aria-label="Putar video: ${esc(title)}"><svg viewBox="0 0 68 48" width="68" height="48" aria-hidden="true"><path d="M66.5 7.7a8.5 8.5 0 0 0-6-6C55.3.3 34 .3 34 .3s-21.3 0-26.5 1.4a8.5 8.5 0 0 0-6 6C.1 12.9.1 24 .1 24s0 11.1 1.4 16.3a8.5 8.5 0 0 0 6 6C12.7 47.7 34 47.7 34 47.7s21.3 0 26.5-1.4a8.5 8.5 0 0 0 6-6C67.9 35.1 67.9 24 67.9 24s0-11.1-1.4-16.3z" fill="#f00"/><path d="M45 24 27 14v20z" fill="#fff"/></svg></button>
</div></figure>`;
}

function mediaHtml(href: string, alt: string, title: string | null) {
  const src = esc(asset(href));
  const caption = title ? `<figcaption>${esc(title)}</figcaption>` : "";
  const gifLike = alt.startsWith("gif:");
  const label = esc(gifLike ? alt.slice(4).trim() : alt);

  if (VIDEO.test(href)) {
    const attrs = gifLike ? "autoplay muted loop playsinline" : "controls playsinline preload=\"metadata\"";
    return `<figure class="article-media"><video src="${src}" ${attrs} aria-label="${label}"></video>${caption}</figure>`;
  }
  return `<figure class="article-media"><button type="button" class="article-zoom" data-zoom-src="${src}" data-zoom-alt="${label}" aria-label="Perbesar gambar${label ? `: ${label}` : ""}"><img src="${src}" alt="${label}" loading="lazy"></button>${caption}</figure>`;
}

// Videos of the project being rendered, so an embed can reuse their title and local thumbnail.
let knownVideos: CreatorVideo[] = [];

const marked = new Marked({
  gfm: true,
  breaks: true,
  renderer: {
    // A paragraph that is only an image/video or only a YouTube link becomes a
    // block-level figure instead of being wrapped in <p>.
    paragraph({ tokens }: Tokens.Paragraph) {
      const meaningful = tokens.filter((t) => !(t.type === "text" && !t.raw.trim()) && t.type !== "br");
      if (meaningful.length === 1) {
        const only = meaningful[0];
        if (only.type === "image") {
          const img = only as Tokens.Image;
          return mediaHtml(img.href, img.text, img.title ?? null);
        }
        const href = only.type === "link" ? (only as Tokens.Link).href : only.type === "text" ? only.raw.trim() : "";
        const id = href && youtubeId(href);
        if (id) {
          const known = knownVideos.find((v) => v.youtubeId === id);
          return youtubeEmbedHtml(id, known?.title, known?.thumbnail || undefined);
        }
      }
      return `<p>${this.parser.parseInline(tokens)}</p>\n`;
    },
    image({ href, title, text }: Tokens.Image) {
      return mediaHtml(href, text, title ?? null);
    },
    link({ href, title, tokens }: Tokens.Link) {
      const external = /^https?:\/\//.test(href);
      const t = title ? ` title="${esc(title)}"` : "";
      const target = external ? ' target="_blank" rel="noopener noreferrer"' : "";
      return `<a href="${esc(external ? href : asset(href))}"${t}${target}>${this.parser.parseInline(tokens)}</a>`;
    },
  },
});

export function renderArticle(markdown: string, videos: CreatorVideo[] = []): string {
  knownVideos = videos;
  try {
    return marked.parse(markdown, { async: false }) as string;
  } finally {
    knownVideos = [];
  }
}
