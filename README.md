# Portfolio — Iqbal Baihaqi Abdullah

Next.js (App Router, static export) + Tailwind CSS 3 + GSAP.

## Development

```bash
npm install
npm run dev          # http://localhost:3000  (dashboard: /admin.html)
```

Konten diambil dari `data.json` di root repo saat build. Edit langsung, atau lewat
dashboard `/admin.html` lalu "Download data.json" dan timpa file di root.

Setiap item portfolio punya halaman detail statis di `/project/<slug>/` (slug dari
field `slug`, atau dari judul). Link lama `project.html?p=<slug>` diarahkan ke sana.

Bagian "Tentang Proyek" (`longDescription`) memakai Markdown: `## judul`, **tebal**,
daftar, kutipan, link, gambar/GIF `![alt](assets/x.gif "Caption")`, video
`![alt](assets/x.mp4)`, video ala GIF `![gif:alt](assets/x.mp4)`, dan link YouTube
sendirian di satu baris jadi embed. Video kreator yang memainkan project diisi di
`videos` (YouTube id, judul, channel, thumbnail).

Tema: tombol System / Light / Dark di navbar, disimpan di `localStorage`.

## Build

```bash
npm run build        # hasil statis di out/
npm run test:seo     # build + cek SEO (butuh Python)
```

Push ke `main` → GitHub Actions build lalu rsync `out/` ke VPS (`/var/www/balee.web.id`).
