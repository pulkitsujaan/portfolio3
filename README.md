# Pulkit Sujaan — Portfolio

Personal portfolio built with Next.js (App Router), React, TypeScript, and Tailwind CSS v4. Designed as a bold editorial showcase with full-viewport snap scrolling on the home page and dedicated routes for projects and contact details.

## Routes

- **`/`** (`app/page.tsx`) — Full-viewport (`100svh`) snap-scrolling home page with staggered load fade-in, scroll-triggered fade in/out (`ScrollFade`), and a sticky bottom red scroll progress bar (`ScrollProgressBar`):
  - **Hero** (`app/components/Hero.tsx`) — Edge-to-edge `PORTFOLIO` headline, portrait cutout, pixel-font bio blurb, icon-only social links, and location.
  - **Intro** (`app/components/Intro.tsx`) — `HELLO, I’M PULKIT SUJAAN` heading, bio, email, handle, and bottom-anchored portrait with red circle accent.
  - **Work** (`app/components/Work.tsx`) — Featured project preview linking directly to `/work#<slug>` and a **View all work →** redirect to `/work`.
  - **Skills** (`app/components/Skills.tsx`) — 4-column capabilities grid.
  - **Get in Touch** (`app/components/GetInTouch.tsx`) — Closing CTA linking to `/contact` and opening your Google Drive resume.
- **`/work`** (`app/work/page.tsx`) — Free-scrolling project archive with category filters (`All`, `Full-Stack`, `Frontend`, `Systems`), live site preview screenshots, engineering highlights, stack tags, and live/source links.
- **`/contact`** (`app/contact/page.tsx`) — Two-column contact hub with a working Gmail SMTP contact form on the left and copyable email, resume link, and all social/coding handles on the right.
- **`/api/contact`** (`app/api/contact/route.ts`) — Server endpoint sending contact submissions via `nodemailer` (Gmail SMTP) with validation and HTML escaping.

## Updating Content

All copy, links, resume URL, projects, skills, and handles live in a single typed file:

- [`app/data/portfolio.ts`](app/data/portfolio.ts)

## Environment Variables

For the `/contact` form to send emails, add these variables to `.env.local` (gitignored) and your hosting provider (e.g. Vercel):

```env
EMAIL_USER=your-gmail-address@gmail.com
EMAIL_PASS=your-gmail-app-password
```

## Tech Stack

- **Framework:** Next.js `16.5.1` (App Router, Turbopack, `cacheComponents`, `partialPrefetching`)
- **UI:** React `19.3.1`, TypeScript `5`, `next/image` (WebP assets)
- **Styling:** Tailwind CSS `4.3.3`, container queries (`[container-type:size]`), home-scoped desktop scroll snapping (`html:has(.snap-page)`), custom dark scrollbar, and `::selection` / `:focus-visible` styling
- **Email:** `nodemailer` (Gmail SMTP)
- **Fonts:** [`Anton`](https://fonts.google.com/specimen/Anton) (display), [`Montserrat`](https://fonts.google.com/specimen/Montserrat) (body), and [`Pixelify Sans`](https://fonts.google.com/specimen/Pixelify+Sans) (hero metadata) via `next/font/google`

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
