# IronPulse

<p align="center">
  <strong>Train heavy. Recover smart. Show up daily.</strong><br />
  A bold, responsive landing page concept for a strength and conditioning gym.
</p>

<p align="center">
  <img src="public/images/hero-gym.png" alt="Athlete training on the IronPulse strength floor" width="900" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16.4.6-black?logo=next.js" alt="Next.js 16.4.6" />
  <img src="https://img.shields.io/badge/React-19-149eca?logo=react" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-5.7-3178c6?logo=typescript" alt="TypeScript 5.7" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06b6d4?logo=tailwindcss" alt="Tailwind CSS 4" />
</p>

## About

IronPulse is a one-page gym website designed to make it easy to explore training options and take the next step. It pairs an editorial, high-contrast visual style with clear program details, a weekly class schedule, membership tiers, and a free-intro call to action.

## What’s inside

- **A strong first impression** — full-bleed gym photography, bold typography, and clear calls to action.
- **Programs for different goals** — strength foundations, barbell performance, conditioning, and open-floor training.
- **A scannable weekly schedule** — class times, levels, days, and coaches in a semantic, horizontally scrollable table.
- **Straightforward membership options** — drop-in, Core, and Unlimited tiers.
- **Responsive and accessible details** — keyboard-friendly navigation, a skip link, descriptive image text, and reduced-motion-aware animation.

## Getting started

### Requirements

- Node.js 20.9 or later
- pnpm 12 or later

### Run locally

```bash
git clone https://github.com/lokesh007-de/IRONFORGE.git
cd IRONFORGE
corepack enable
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

### Available scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Start the local development server |
| `pnpm build` | Create a production build |
| `pnpm start` | Run the production server |

## Built with

- [Next.js](https://nextjs.org/) App Router and React
- TypeScript
- Tailwind CSS 4
- Base UI and Lucide icons
- Vercel Analytics in production

## Project structure

```text
app/                 App Router page, layout, and global styles
components/          Page sections and shared UI
lib/                 Shared utilities
public/              Icons, placeholder assets, and gym imagery
```

## Customization

The page is composed from sections in `components/` and assembled in `app/page.tsx`. Update the program, schedule, and membership content in their corresponding components; adjust site-wide colors and styles in `app/globals.css`.

> **Demo content:** IronPulse is a website concept. The address, class details, prices, phone number, and `.example` email address are sample content and are not connected to a real booking or payment service.
