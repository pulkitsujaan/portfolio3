# Pulkit Sujaan — Portfolio

Personal portfolio built with Next.js (App Router), React, TypeScript, and Tailwind CSS v4. Designed as a series of full-viewport editorial sections with a persistent header and smooth desktop scroll snapping.

## Sections

- **Navbar** (`app/components/Navbar.tsx`) — Fixed full-width header displaying the name and current date, with a responsive height (`--navbar-h`).
- **Hero** (`app/components/Hero.tsx`) — Full-bleed background with edge-to-edge `PORTFOLIO` display typography, overlapping portrait cutout, bio blurb, social links, and location.
- **Intro** (`app/components/Intro.tsx`) — `HELLO, I’M PULKIT SUJAAN` display heading, short bio, email and handle, and bottom-anchored portrait with red circle accent.
- **Work** (`app/components/Work.tsx`) — Mirrored bottom-left portrait with red circle accent alongside the `MY WORK` heading and project entries.

## Tech Stack

- **Framework:** Next.js `16.5.1` (App Router)
- **UI:** React `19.3.1`, TypeScript `5`
- **Styling:** Tailwind CSS `4.3.3` with CSS container queries (`[container-type:size]`) and desktop scroll snapping (`scroll-snap-type: y mandatory`)
- **Fonts:** [`Anton`](https://fonts.google.com/specimen/Anton) (display) and [`Montserrat`](https://fonts.google.com/specimen/Montserrat) (body), loaded via `next/font/google`

## Design Tokens

Defined in `app/globals.css`:

- `--background`: `#171717`
- `--foreground`: `#ffffff`
- `--accent`: `#e82f30`
- `--navbar-h`: `clamp(48px, min(11.97svh, 14vw), 115px)`

## Getting Started

Install dependencies and run the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

- `npm run dev` — Start the Next.js development server
- `npm run build` — Build for production
- `npm run start` — Run the production server
- `npm run lint` — Run ESLint

## Project Structure

```text
app/
  components/
    Hero.tsx
    Intro.tsx
    Navbar.tsx
    Work.tsx
  globals.css
  layout.tsx
  page.tsx
public/
  images/
    hero-bg.png
    hero-portrait.png
    intro-ellipse.svg
    intro-portrait.png
    work-ellipse.svg
    work-portrait.png
```

## Responsive Behavior

- **Desktop (`>= 768px`):** Each section fills `100svh` below the fixed navbar and snaps smoothly one section at a time (`prefers-reduced-motion` is respected).
- **Mobile (`< 768px`):** Sections keep their side-by-side editorial proportions using `aspect-[1438/846]` and CSS container query units.

## Current Status

Layout and responsive alignment are in place for the Navbar, Hero, Intro, and Work sections. Placeholder copy (bio, socials, location, and project entries) is ready to be replaced with final content.
