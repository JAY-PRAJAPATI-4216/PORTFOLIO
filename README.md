# Jay Prajapati — Personal Developer Portfolio

A modern, multi-page personal portfolio web application built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4**, and **Framer Motion**. Designed around a calm, light-first architectural glassmorphism system with expressive editorial typography, an experimental floating navigation dock, and real-world project showcases.

---

## Highlights & Features

- **Experimental Floating Glass Navigation**:
  - Desktop asymmetrical translucent navigation dock with spring-animated active pill (`layoutId`), theme switcher, and conditional availability indicator.
  - Mobile compact top strip + bottom glass dock with an expandable index drawer and accessible touch targets across `320px` to ultrawide displays.
- **Light-First Design System + Optional Dark Mode**:
  - Built on CSS design tokens with `backdrop-filter` glass surfaces, subtle inner highlights, ambient parallax layers, and persistent light/dark theme switching.
- **Expressive Typography Pairing**:
  - Self-hosted via `next/font/google`: **Space Grotesk** (headings), **DM Sans** (body), **IBM Plex Mono** (technical labels), and **Instrument Serif** (editorial italic emphasis).
- **Motion & Accessibility**:
  - Scroll-triggered reveals, smooth page transitions, 3D pointer-reactive portrait frame, magnetic button interactions, and a session-gated monogram preloader—all honoring `prefers-reduced-motion`.
- **Real Project Showcases & Case Studies**:
  - Dedicated `/projects` filterable showcase and static-generated `/projects/[slug]` case-study pages featuring **Panchamrut Solar Energy** and **Kinjal Construction**.
- **Server-Validated Contact Flow**:
  - `/contact` form backed by `/api/contact` with client & server validation, honeypot spam protection, and server-side WhatsApp inquiry formatting (`CONTACT_WHATSAPP_NUMBER` kept out of client bundles).
- **SEO & Production Hardening**:
  - Per-route canonical metadata, dynamic Open Graph image (`/opengraph-image`), custom SVG favicon, `sitemap.xml`, `robots.txt`, JSON-LD (`WebSite` & `Person`) structured data, disabled production browser source maps (`productionBrowserSourceMaps: false`), and client-side inspection deterrents.

---

## Design Tokens

| Role | Token | Value |
| :--- | :--- | :--- |
| Primary Background | `--bg-primary` | `#F5F8F4` (Soft Arctic Ivory) |
| Secondary Background | `--bg-secondary` | `#ECEBFA` (Mist Lavender) |
| Primary Accent | `--accent-periwinkle` | `#8585F5` (Electric Periwinkle) |
| Secondary Accent | `--accent-mint` | `#A9EBD7` (Mint Glacier) |
| Tertiary Accent | `--accent-coral` | `#FFB7A7` (Powder Coral) |
| Primary Text | `--text-primary` | `#29283C` (Deep Midnight Plum) |
| Secondary Text | `--text-secondary` | `#777B91` (Muted Slate) |
| Glass Surface | `--glass-bg` | `rgba(255, 255, 255, 0.58)` |
| Glass Border | `--glass-border` | `rgba(133, 133, 245, 0.16)` |

---

## Tech Stack

- **Framework**: Next.js `16.4.6` (App Router & Turbopack)
- **Language**: TypeScript `6` (strict mode)
- **UI & Styling**: React `19`, Tailwind CSS `v4` (`@tailwindcss/postcss`)
- **Animations**: Framer Motion
- **Icons**: Lucide React & custom SVG iconography
- **Linting**: ESLint `9` (`eslint-config-next`)

---

## Application Routes

| Route | Purpose |
| :--- | :--- |
| `/` | Hero section, 3D glass portrait frame, interactive 4-pillar lens, stack preview, featured projects, and CTA |
| `/about` | Biography, technical interests, development philosophy, skills summary, and milestone highlights |
| `/projects` | Filterable showcase (`All`, `Web Development`, `Experiments`) with live deployment links |
| `/projects/[slug]` | Static-generated case studies (overview, problem, solution, features, stack, process, screenshots) |
| `/skills` | Interactive capability matrix across 6 engineering & design domains |
| `/journey` | Filterable timeline covering education, live client builds, and engineering focus |
| `/contact` | Validated inquiry form connected to `/api/contact` |
| `/api/contact` | Server route validating inquiries and returning formatted WhatsApp handoff URLs |
| `/sitemap.xml` · `/robots.txt` | Dynamic search engine indexing & metadata routes |

---

## Project Structure

```text
├── public/
│   ├── favicon.svg
│   └── images/
│       ├── profile-portrait.jpg
│       └── projects/
├── src/
│   ├── app/
│   │   ├── about/page.tsx
│   │   ├── api/contact/route.ts
│   │   ├── contact/page.tsx
│   │   ├── journey/page.tsx
│   │   ├── projects/
│   │   │   ├── page.tsx
│   │   │   └── [slug]/page.tsx
│   │   ├── skills/page.tsx
│   │   ├── globals.css
│   │   ├── icon.svg
│   │   ├── layout.tsx
│   │   ├── not-found.tsx
│   │   ├── opengraph-image.tsx
│   │   ├── page.tsx
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   ├── components/
│   │   ├── animations/MotionPrimitives.tsx
│   │   ├── layout/
│   │   ├── navigation/FloatingNav.tsx
│   │   ├── projects/
│   │   ├── sections/
│   │   └── ui/
│   ├── data/
│   │   ├── education.ts
│   │   ├── profile.ts
│   │   ├── projects.ts
│   │   ├── skills.ts
│   │   └── social-links.ts
│   └── lib/metadata.ts
├── .env.example
├── next.config.ts
└── package.json
```

---

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env.local` (ignored by Git):

```bash
cp .env.example .env.local
```

Update `.env.local` with your site URL and WhatsApp destination number (international format without `+`):

```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
CONTACT_WHATSAPP_NUMBER=91XXXXXXXXXX
```

### 3. Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Scripts & Quality Checks

```bash
# TypeScript type checking
npx tsc --noEmit

# ESLint check
npm run lint

# Production build
npm run build

# Start production server
npm run start
```

---

## Managing Portfolio Content

All personal information, project case studies, skills, milestones, and social channels are centralized inside `src/data/`:

- `src/data/profile.ts` — Identity, introduction, headline, availability toggle, portrait metadata, and SEO defaults.
- `src/data/projects.ts` — Project entries, categories, live URLs, case-study narratives, and screenshots.
- `src/data/skills.ts` — Categorized engineering & design technologies.
- `src/data/education.ts` — Academic milestones, live builds, and engineering focus entries.
- `src/data/social-links.ts` — Verified external links (unconfigured entries are automatically hidden).

---

## Deployment

Deploy seamlessly to **Vercel** or **Netlify**:

1. Push this repository to GitHub (`.env.local` is excluded by `.gitignore`).
2. Set `NEXT_PUBLIC_SITE_URL` and `CONTACT_WHATSAPP_NUMBER` in your hosting provider's environment variables.
3. Build command: `npm run build`.
