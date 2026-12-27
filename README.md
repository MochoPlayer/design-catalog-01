# Design Catalog — 01

A standalone Vite + React + TypeScript catalog of visual styles, design specifics, and motion references. It runs locally with no Grok Build server required.

## Run locally

Requires Node.js 22 or newer.

```bash
npm install
npm run dev
```

Open [http://127.0.0.1:5173](http://127.0.0.1:5173).

`npm run dev` starts the catalog with an optional local API for shared name storage. If that API is missing, the app falls back to the browser:

- Inline Specifics renames and Reset custom names persist in `localStorage` (`design-catalog-01-specifics-names`)
- Light / Dark persists in `localStorage` (`design-catalog-01-theme`)
- The current view persists in the URL hash and in `localStorage` / `sessionStorage` (`design-catalog-01-nav-state`)

Hash routes include `#styles`, `#styles/web`, `#styles/video`, `#styles/ux`, `#styles/custom`, `#specifics/color-light`, `#specifics/typography`, `#specifics/texture-material`, `#specifics/hierarchy-layout`, and `#motion`.

## Build

```bash
npm run build
npm run preview
```

`npm run build` typechecks the app and writes a static site to `dist/`. `npm run preview` serves that build on [http://127.0.0.1:4173](http://127.0.0.1:4173).

## Static deployment

After `npm run build`, host the contents of `dist/` on any static file server. The site works at the root or in a subfolder. To use it without a server, open `dist/offline.html` directly. Keep the adjacent `assets/` folder and `favicon.svg` with it. Hash routing does not need server rewrite rules.

On a static host there is no catalog API. Renames, theme, and view state stay in that browser's storage, and the catalog remains editable on that machine.
