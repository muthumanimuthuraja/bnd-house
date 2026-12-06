# BND House

BND House is an India-first independent creative studio covering gaming, film, music and travel. This repository contains the first working public website and gaming experience.

## Run locally

Use Node.js 20.19+ or 22.12+ and npm.

```sh
npm ci
npm run dev
npm run build
npm run preview
```

The dev server prints its local URL. Vite writes the production build to `dist/`. The current site uses static HTML, CSS and JavaScript and can be hosted by a static web server.

## Included

- Responsive landing page and filterable creative studio showcase
- Gaming area with a keyboard-playable reaction challenge, false-start detection and a session best
- Studio and collaboration sections
- Original generated arena artwork in WebP

Collaboration enquiries require an approved contact channel. The public site currently collects no form submissions. The reaction game keeps its best time in memory for the current page session.

See [Delivery and NDA dependencies](docs/delivery.md) for the remaining product scope and the review decisions needed before implementation.
