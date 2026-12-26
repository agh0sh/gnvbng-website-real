# Gainesville Bengali Association (GNVBNG) — Website

The public website for the **Gainesville Bengali Association**, a volunteer-run
501(c)(3) nonprofit celebrating Bengali culture, community, and tradition in
Gainesville, Florida since 2010.

The site is a fast, static brochure for the association: its story, leadership,
yearly festival calendar (Saraswati Puja, Holi, Poila Boishakh, Freshers'
Welcome, Durga Puja), event archives, the annual _Kumirdanga_ magazine,
nonprofit certification, and ways to donate or get involved.

## Design

A warm, festival-inspired identity built around a deep maroon and antique gold
palette on cream — echoing Durga Puja colors and _alpana_, the rice-paste floor
art drawn for Bengali celebrations. Fraunces (serif display) pairs with Inter
for body text. Custom SVG alpana dividers, a slow crossfading hero slideshow,
scroll-triggered entrances via Framer Motion, and a fully responsive,
accessible layout (semantic HTML, skip link, focus states, reduced-motion
support, alt text throughout).

## Tech stack

- **React 19 + TypeScript** with **Vite 7**
- **React Router 7** — route-level code splitting, one lazy chunk per page
- **Framer Motion** — entrance and crossfade animations (reduced-motion aware)
- **Lucide** icons
- Hand-written CSS design system (`src/index.css`) — no CSS framework, no
  backend, no environment variables. The whole site builds to static files.

Content is data-driven: board members, events, donation details, and links all
live in `src/data/site.ts` and `src/data/events.ts`, so non-developers can
update the site by editing two files.

## Getting started

```bash
npm install
npm run dev        # http://localhost:5173
```

| Script            | What it does                             |
| ----------------- | ---------------------------------------- |
| `npm run dev`     | Start the Vite dev server (port 5173)    |
| `npm run build`   | Type-check and build to `dist/`          |
| `npm run preview` | Preview the production build (port 4173) |
| `npm run lint`    | ESLint (React Hooks + TypeScript rules)  |
| `npm run format`  | Prettier                                 |

## Project structure

```
src/
  components/   SiteHeader, SiteFooter, HeroSlideshow, EventSpotlight,
                EventCard, PageHero, AlpanaDivider, Reveal
  data/         site.ts (nav, team, donations, links) · events.ts (calendar,
                archives, magazine editions)
  hooks/        usePageMeta — per-page <title> and meta description
  pages/        Home, About, Team, Nonprofit, Events, EventsArchive,
                Magazine, Contact, Donate, NotFound
  index.css     Design system: tokens, layout, components
public/         Logo, manifest, illustrated fallback artwork, PDFs
```

## Deployment

Any static host works — the build output in `dist/` is self-contained.
For Vercel or Netlify, use the default Vite preset
(build command `npm run build`, output directory `dist`) and add an SPA
fallback rewrite so client-side routes resolve to `index.html`
(Vercel: `{ "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }`
in `vercel.json`; Netlify: `/* /index.html 200` in `public/_redirects`).

## Content notes

- Event and hero photography is hotlinked from the association's existing
  image hosts, with local illustrated fallbacks (`public/images/`) if a photo
  fails to load. Swapping in first-party photos is a welcome contribution.
- The association does not have a public email inbox yet; the Contact page
  routes people to the Facebook group and P.O. Box instead.
- Donation details (Zelle / Venmo / PayPal), board roster, and Florida
  charitable-registration lines are maintained in `src/data/site.ts` — please
  keep them accurate when editing.

## License

Site code is maintained for the Gainesville Bengali Association. Community
content, photography, and magazine PDFs belong to the association and their
contributors.
