# BND Arena

BND Arena is the public gaming clubhouse from BND House, an India-first independent creative studio. It includes an arcade, community event formats and a shareable player card.

## Run locally

Use Node.js 20.19+ or 22.12+ and npm.

```sh
npm ci
npm run dev
npm run build
npm run preview
```

The dev server prints its local URL. Vite writes the production output to `dist/` for static hosting.

## Public build

- Filterable gaming discovery with original arena and cover artwork
- Reaction Challenge and keyboard-enabled Target Rush
- Device-local personal bests and a player card that can be copied as text
- Public event format previews. Schedules and registrations require confirmed event information.

Live matchmaking, member accounts and messaging require a shared service and moderation controls. See [Delivery and NDA dependencies](docs/delivery.md) for the private portal scope. The public build contains no NDA documents or member records.

The server-side YouTube handoff is documented in [docs/youtube.md](docs/youtube.md). It is intentionally kept outside the browser bundle.
