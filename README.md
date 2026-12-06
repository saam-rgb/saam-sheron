# Saam Sheron — Portfolio

React 18 + Vite + TypeScript (strict), Tailwind 3 (named tokens only), React Router 6, Motion, Lucide. Static SPA, no backend. Deployed on Vercel.

## Run locally

```bash
npm install
npm run dev          # http://localhost:5173
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server. Placeholders show a console warning. |
| `npm run typecheck` | `tsc -b`, no emit. |
| `npm run check:placeholders` | Lists every placeholder still on the site, grouped by page. Fails while any remain. |
| `npm run build` | **Production build.** Runs the placeholder check, type-check, Vite build, then pre-renders per-route `<head>` metadata. **Fails while placeholders remain.** |
| `npm run build:preview` | Same as build, with `ALLOW_PLACEHOLDERS=true`. For previews only. |
| `npm run preview` | Serves `dist/`. |
| `npm run audit:a11y` | axe audit on every route (mobile + desktop). Needs Chrome installed and the site served (see the script header). |

## Where to edit content

All copy lives in typed files in [src/content/](src/content/). Pages and components only render it.

| File | Controls |
| --- | --- |
| `site.ts` | Name, role, hero, facts, approach, About, Contact (email, location, availability), nav, resume link |
| `projects.ts` | Selected Work cards, project status, features, last-updated |
| `experience.ts`, `capabilities.ts` | Experience timeline and capability groups |
| `healthcare.ts`, `trailed.ts`, `restaurant.ts` | The three case studies (including the Trailed architecture diagram data) |
| `seo.ts` | Titles, descriptions, canonical URLs, JSON-LD, sitemap routes |

A value written as `{ placeholder: 'hint' }` (or a bracketed string) renders as a visible placeholder. Replace it with real text. Don't invent numbers, user counts or completion claims.

Update `SITE_URL` in `seo.ts`/`site.ts` and in `public/robots.txt` and `public/sitemap.xml` if the domain changes.

## Add your resume

Replace [public/resume.pdf](public/resume.pdf) with your real PDF, keeping the filename. Delete `public/RESUME-TODO.txt`.

## Add your portrait

1. Put the images in `public/`, e.g. `portrait-1200.jpg` plus `portrait-800.webp` and `portrait-1200.webp` (4:5 ratio works best).
2. In `src/content/site.ts`, set `hero.portrait.image`:

```ts
image: {
  src: '/portrait-1200.jpg',
  webpSrcSet: '/portrait-800.webp 800w, /portrait-1200.webp 1200w',
  width: 1200,
  height: 1500,
  alt: 'Saam Sheron',
}
```

Always give real `width`/`height` so the layout doesn't shift. The About section's second photo works the same way. Replace `public/og/default.png` (1200×630) to change the link-preview image.

## Deploy to Vercel

1. Push the repo and import it in Vercel. Framework preset: **Vite**. Build command: `npm run build`. Output: `dist`.
2. [vercel.json](vercel.json) already rewrites all routes to `index.html` (so refreshing `/work/trailed` works) and sets caching and security headers.
3. The production build **fails while placeholders remain**. Until you've filled them in, add an environment variable `ALLOW_PLACEHOLDERS=true` for the **Preview** environment only. Don't set it for Production.
4. Before going live: `npm run check:placeholders` should pass, then `npm run build`.

## Notes

- Unknown URLs render the in-app 404 (marked `noindex`), but Vercel's SPA rewrite returns HTTP 200 for them.
- Fonts are self-hosted (`@fontsource`); nothing is loaded from third-party origins.
