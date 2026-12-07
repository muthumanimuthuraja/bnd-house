# Delivery and NDA dependencies

## First public build

The site previews a cinematic direction with an indigo palette, lime highlights and original arena imagery. It covers the studio introduction, gaming, film, music, travel and collaboration. The site uses Vite and plain web technologies so this first public build can be run without PHP or a database. The brief proposes Laravel, Livewire and MySQL or MariaDB for evaluation before building the private application. Confirm the hosting plan, supported runtimes, deployment access, backups and scheduling capabilities before selecting that stack.

## Visual directions for founder review

| Direction | Public website | Gaming |
| --- | --- | --- |
| Arena After Dark, used in this first build | Dark photographic hero, angular typography and lime accents | Gaming identity built around arena lighting and high-contrast controls |
| Studio Journal | Editorial typography, warm black-and-white film photography and layouts led by creator stories | Match and stream coverage presented as editorial features |
| Broadcast Desk | Dark navy, cool blue accents and modular production schedules | Stream schedule, event lineups and live broadcast information when available |

## Remaining scope

- Add approved team profiles, portfolio work, production credits, media and stream links, and the collaboration contact channel.
- Build the authenticated BND House Core portal with invitations, role-based access, project approvals, audit events and offboarding.
- Build an NDA workflow for approved document versions, verified execution status and restricted document access. Add the contribution and rights register with explicit clearance and approval states.
- Complete accessibility, authorization, backup and deployment verification before release.

## Confidential records

The uploaded planning brief refers to BND-NDA-001. Obtain the authoritative NDA package and approved workflow from the project owner or legal reviewer before mapping clauses, approving consent or signature copy, or enabling document submission. Keep signed agreements and private member information in controlled storage outside the source repository. Archive document versions and verify authorization on each download. Keep NDA execution, project permissions and intellectual property clearance as separate records and decisions.

## BND Arena public redesign

**Context and task.** Build a public gaming and community destination for BND House with an India-first identity and a layout suitable for mobile and desktop players.

**Work delivered.** The redesign uses a violet racing-arena visual direction. The arcade includes two playable games and device-local personal bests. Community features include proposed event formats and a device-local player card that can be copied as text.

**Source boundary.** The supplied complete and detailed NDA PDFs cover internal communications, private gaming sessions, unpublished streams, account access and agreement execution. Keep those materials and any member records in controlled private systems. The public event formats are original product content. Live events, community sign-in, moderation, squad matchmaking and NDA execution require further implementation and approved operational inputs.

## Streaming integration handoff

The public site links to the approved YouTube channel at `https://youtube.com/@blinknextdoor`. Live status, current video, viewer count and replay metadata should come from a server-side YouTube Data API integration. Keep the API key in Hostinger environment variables or a server-side secret store. Never expose it in Vite client code or commit it to Git.

The static front end provides a channel subscribe action, a live-page action and a device-local reminder. Real notifications require a backend with consent, unsubscribe, delivery logs and rate limiting. A live embed should use a server-approved active video ID.
