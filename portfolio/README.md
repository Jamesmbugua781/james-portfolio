# James Mbugua — Portfolio

A dark, terminal-inspired portfolio built with React, TypeScript, Vite and
Tailwind CSS. Installable as a PWA.

## Getting started

```bash
npm install
npm run dev
```

Open the printed local URL (usually http://localhost:5173).

## Adding your photo

Open `src/components/About.tsx` and find the placeholder block:

```tsx
<div className="aspect-square w-full max-w-[280px] rounded-lg border border-dashed border-border bg-surface flex flex-col items-center justify-center text-center gap-2 mx-auto md:mx-0">
  <span className="font-mono text-xs text-muted px-6">Drop your photo here</span>
  ...
</div>
```

Replace its contents with:

```tsx
<img
  src="/your-photo.jpg"
  alt="James Mbugua"
  className="aspect-square w-full max-w-[280px] rounded-lg object-cover mx-auto md:mx-0 border border-border"
/>
```

Place `your-photo.jpg` in the `public/` folder.

## Updating project links

Real repo URLs go in `src/components/Projects.tsx` — swap the placeholder
`repo` values (`movie-explorer`, `e-commerce-app`, `ai-chatbot`) for your
actual GitHub repo names.

## Icons

`public/icons/icon-192.png` and `icon-512.png` are placeholder app icons
(dark background, "JM" mark). Swap them for your own square logo/photo at
the same file names and sizes to change the installed PWA icon.

## Building for production

```bash
npm run build
npm run preview
```

`npm run build` outputs a `dist/` folder containing the production site,
manifest, and generated service worker (via `vite-plugin-pwa`).

## Making it installable (PWA)

The PWA setup (manifest + service worker) is already wired up via
`vite-plugin-pwa` in `vite.config.ts`. Two things to know:

1. **Install prompts only appear on HTTPS** (or `localhost`). `npm run dev`
   works for browsing but browsers generally only offer the "Install
   app" prompt on a deployed HTTPS site or in a production preview.
2. Deploy the contents of `dist/` (after `npm run build`) to any static
   host — **Vercel**, **Netlify**, **GitHub Pages**, etc. all work well
   for a Vite app. Once deployed, visiting the site in Chrome/Edge on
   desktop or Android will show an install icon in the address bar or a
   home-screen prompt on mobile.

## Deploying to Vercel (quickest option)

```bash
npm i -g vercel
vercel
```

Follow the prompts — Vercel auto-detects Vite projects.

## Tech

- React 18 + TypeScript
- Vite
- Tailwind CSS
- vite-plugin-pwa (installable PWA, offline caching)
- lucide-react (icons)
