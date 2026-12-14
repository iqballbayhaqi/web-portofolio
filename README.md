# Portfolio — Iqbal Baihaqi Abdullah

Next.js (App Router, static export) + Tailwind CSS 3 + GSAP.

## Development

```bash
npm install
npm run dev          # http://localhost:3000  (dashboard: /admin.html)
```

Konten diambil dari `data.json` di root repo saat build. Edit langsung, atau lewat
dashboard `/admin.html` lalu "Download data.json" dan timpa file di root.

## Build

```bash
npm run build        # hasil statis di out/
```

Push ke `main` → GitHub Actions build lalu rsync `out/` ke VPS (`/var/www/balee.web.id`).
