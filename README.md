<p align="center">
  <img src="public/logo-nav.png" alt="LaunchNest" width="320" />
</p>

<h1 align="center">LaunchNest — Landing Pages That Convert</h1>

<p align="center">
  The official landing page for <strong>LaunchNest</strong>, a landing page design &amp; development studio.<br />
  Clean, conversion-focused pages for businesses — built with the same stack it sells.
</p>

---

## About

LaunchNest designs and builds modern, conversion-focused landing pages with React and Next.js: clean layouts, fast load times and smooth mobile experiences, so a business presents its offer clearly and turns visitors into leads.

This repository is the studio's own site — a single, fully static landing page that practices what it preaches.

## Features

- **Conversion-focused structure** — hero, services, social proof, audience, process, about, FAQ and a strong contact CTA
- **Light, brand-driven design** — navy `#0e1b33` + orange `#f5921e`, Outfit / Work Sans typography
- **CSS/SVG hero mockup** — an animated browser-window wireframe with a self-drawing growth chart, zero image weight
- **Infinite trust marquee & shimmer CTA buttons** — adapted from [21st.dev](https://21st.dev) components
- **Mobile-first & accessible** — semantic markup, keyboard-friendly, `prefers-reduced-motion` respected, no horizontal overflow at any breakpoint
- **SEO-ready** — metadata API, OpenGraph tags, semantic headings
- **Fully static** — prerenders to static content (~109 kB first-load JS), deployable anywhere

## Tech Stack

| | |
|---|---|
| Framework | [Next.js 15](https://nextjs.org) (App Router) |
| UI | [React 19](https://react.dev) + [Tailwind CSS v4](https://tailwindcss.com) |
| Language | TypeScript |
| Fonts | [Outfit](https://fonts.google.com/specimen/Outfit) (headings) · [Work Sans](https://fonts.google.com/specimen/Work+Sans) (body) via `next/font` |

## Getting Started

```bash
# install dependencies
npm install

# start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
# production build + serve
npm run build
npm start
```

## Project Structure

```
app/
  layout.tsx      # metadata, fonts, OpenGraph
  page.tsx        # section composition
  globals.css     # Tailwind v4 theme tokens + animations
components/
  Navbar.tsx      # sticky nav with mobile menu
  Hero.tsx        # headline, CTAs, trust marquee
  HeroMockup.tsx  # CSS/SVG browser-window mockup
  Services.tsx    # what LaunchNest builds
  WhyUs.tsx       # the three pillars
  Audience.tsx    # who it's for
  Process.tsx     # brief → design → build → launch
  About.tsx       # the developer behind LaunchNest
  Faq.tsx         # native <details> accordion
  Cta.tsx         # contact band (WhatsApp / email)
  Footer.tsx
  ui/
    Marquee.tsx       # infinite scroll marquee (from 21st.dev)
    ShimmerButton.tsx # shine-sweep CTA button (from 21st.dev)
lib/
  site.ts         # contact links & nav config
```

## Before Deploying

Update `metadataBase` in [`app/layout.tsx`](app/layout.tsx) to the production domain so OpenGraph URLs resolve correctly.

## Contact

**Aisar Abou Hassan** — Front-End Developer · Landing Page Specialist

- WhatsApp: [+55 61 99653-9121](https://wa.me/5561996539121)
- Email: [aysarahassan.lis@gmail.com](mailto:aysarahassan.lis@gmail.com)
- GitHub: [@Aysar06](https://github.com/Aysar06)
- Brasília, Brazil · works worldwide
