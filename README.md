# Breiddy García · Portfolio

Personal portfolio of Breiddy García, full stack .NET developer. Live at
<https://fka-breiddy.vercel.app>.

Built with React 18, TypeScript, Vite and Tailwind CSS v4. The page is
**prerendered at build time** (static HTML + hydration) so search engines and
link previews see the full content without running JavaScript.

## Scripts

```bash
npm install
npm run dev      # local dev server
npm run build    # type-check, client build, SSR build and prerender into dist/
npm run preview  # serve dist/
npm run lint
```

## Project structure

```
src/
├── app/App.tsx               # page composition
├── main.tsx                  # client entry (hydrates prerendered HTML)
├── entry-server.tsx          # build-time render used by scripts/prerender.mjs
├── config/site.ts            # personal data & SEO info (single source of truth)
├── lib/                      # framework-agnostic helpers
├── components/
│   ├── layout/               # decorative/layout pieces (OrbitBackground)
│   └── ui/                   # small reusable primitives (Section, TextLink, Divider)
├── features/                 # one folder per page section
│   ├── hero/
│   ├── skills/               # Skills.tsx + skills.data.ts
│   └── projects/             # cards, lazy gallery, types and data
└── styles/globals.css
public/
├── robots.txt, sitemap.xml, site.webmanifest, og-image.png
└── static/images/<project>/*.webp
```

### Adding a project

Add an entry to `src/features/projects/projects.data.ts` and put its
screenshots (WebP, max 1600px wide) in `public/static/images/<project>/`.
The first image is used as the card cover.

## SEO checklist

- Title, description, canonical, Open Graph and Twitter tags in `index.html`
- `ProfilePage` + `Person` JSON-LD structured data
- `robots.txt` and `sitemap.xml` (update `lastmod` when content changes)
- Prerendered HTML, semantic landmarks and a single `<h1>`

After deploying, submit the sitemap in
[Google Search Console](https://search.google.com/search-console) to get
indexed faster.
