# Pulkit Sujaan — Portfolio

Personal portfolio built with Next.js (App Router), React, TypeScript, and Tailwind CSS v4. Designed as a bold editorial showcase with full-viewport snap scrolling on the home page and dedicated routes for projects and contact details.

## Routes

- **`/`** (`app/page.tsx`) — Full-viewport (`100svh`) snap-scrolling home page:
  - **Hero** (`app/components/Hero.tsx`) — Edge-to-edge `PORTFOLIO` headline, portrait cutout, short bio, social links, and location.
  - **Intro** (`app/components/Intro.tsx`) — `HELLO, I’M PULKIT SUJAAN` heading, bio, email, handle, and bottom-anchored portrait with red circle accent.
  - **Work** (`app/components/Work.tsx`) — Featured project preview linking directly to `/work#<slug>` and a **View all work →** redirect to `/work`.
  - **Skills** (`app/components/Skills.tsx`) — Basic structured capabilities grid ready for final Figma refinements.
  - **Get in Touch** (`app/components/GetInTouch.tsx`) — Closing CTA linking to `/contact` and opening your Google Drive resume.
- **`/work`** (`app/work/page.tsx`) — Free-scrolling project archive with category filters (`All`, `Full-Stack`, `Frontend`, `Systems`), engineering highlights, stack tags, and live/source links.
- **`/contact`** (`app/contact/page.tsx`) — Two-column contact hub with a minimal prefilled email form on the left and copyable email, resume link, and all social/coding handles on the right.

## Updating Content

All copy, links, resume URL, projects, skills, and handles live in a single typed file:

- [`app/data/portfolio.ts`](app/data/portfolio.ts)

Update `SITE.resumeUrl` with your Google Drive link, replace placeholder URLs/copy, and mark up to 2 projects with `featured: true` to show them on `/`.

## Tech Stack

- **Framework:** Next.js `16.5.1` (App Router)
- **UI:** React `19.3.1`, TypeScript `5`
- **Styling:** Tailwind CSS `4.3.3` with CSS container queries (`[container-type:size]`) and home-scoped desktop scroll snapping (`html:has(.snap-page)`)
- **Fonts:** [`Anton`](https://fonts.google.com/specimen/Anton) (display) and [`Montserrat`](https://fonts.google.com/specimen/Montserrat) (body), loaded via `next/font/google`

## Design Tokens

Defined in `app/globals.css`:

- `--background`: `#171717`
- `--foreground`: `#ffffff`
- `--accent`: `#e82f30`
- `--navbar-h`: `clamp(48px, min(11.97svh, 14vw), 115px)`

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm run dev` — Start the Next.js development server
- `npm run build` — Build for production
- `npm run start` — Run the production server
- `npm run lint` — Run ESLint
