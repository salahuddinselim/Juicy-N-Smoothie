# 🍹 Juicy n Smoothie

**Digital QR menu for Juicy n Smoothie** — scan the code on the table, get the full menu on your phone. Built as a fast, animated, mobile-first single-page app.

🔗 Live: [juicynsmoothie.netlify.app](https://juicynsmoothie.netlify.app/)

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white&labelColor=20232a)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white&labelColor=20232a)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38B2AC?logo=tailwindcss&logoColor=white&labelColor=20232a)
![Framer Motion](https://img.shields.io/badge/Framer%20Motion-11-black?logo=framer&logoColor=white)
![Netlify](https://img.shields.io/badge/Deploy-Netlify-00C7B7?logo=netlify&logoColor=white)
![License](https://img.shields.io/badge/License-Proprietary-lightgrey)

---

## Table of contents

- [What this is](#what-this-is)
- [Features](#features)
- [Tech stack](#tech-stack)
- [How data flows](#how-data-flows)
- [Project structure](#project-structure)
- [Getting started](#getting-started)
- [Environment variables](#environment-variables)
- [Admin panel](#admin-panel)
- [Deployment](#deployment)
- [Roadmap](#roadmap)
- [License](#license)

## What this is

A restaurant scans-to-menu web app for **Juicy n Smoothie** (Dhaka, Bangladesh). No app install, no PDF — customers scan a QR code at the table and land on a fast, animated, mobile-first menu they can search, filter by category, and browse in light or dark mode. It's mainly used **on phones**, so mobile performance and UX are the priority everywhere in the codebase.

```mermaid
flowchart LR
    QR["📱 Customer scans<br/>table QR code"] --> Site["Juicy n Smoothie<br/>web app"]
    Site --> Menu["Browse menu<br/>search · filter · dark mode"]
    Site --> Offer["See today's offers<br/>entry popup"]
    Site --> Contact["Contact & feedback<br/>form → email"]
```

## Features

- 📋 **Live digital menu** — categorized, searchable, size/price variants, discount badges
- 🔥 **Offers system** — entry popup (auto-minimizes, multi-offer carousel), dismiss persists for the day
- 🌗 **Dark mode** — toggle, persisted per device
- 🔎 **Instant search** — with autocomplete suggestions in the navbar
- 📱 **Mobile-first** — bottom nav bar, sticky category pills, safe-area/notch handling, tuned animations
- 💬 **Feedback form** — customer comments + star rating, emailed via Resend
- 🔐 **Admin panel** — password-protected (client-side, SHA-256), edit menu/offers/restaurant info/social links, no rebuild needed to publish changes
- ⚡ **Performance-tuned** — lazy-loaded admin bundle, code-split vendor/animation chunks, trimmed font weights, `LazyMotion` for a smaller animation bundle
- 🔍 **SEO ready** — OpenGraph, Twitter Card, JSON-LD `Restaurant` schema, sitemap, robots.txt
- 🛡️ **Locked-down headers** — CSP, HSTS, X-Frame-Options via Netlify `_headers`

## Tech stack

| Layer | Choice |
|---|---|
| Framework | React 18 + Vite 6 |
| Styling | Tailwind CSS 3 |
| Animation | Framer Motion 11 (`LazyMotion` + `m`) |
| Icons | lucide-react |
| Email | [Resend](https://resend.com) via a Netlify serverless function |
| Hosting | Netlify (static SPA + functions) |
| Data store | `src/data.js` defaults → `localStorage` → optional remote JSON URL |

> Sanity CMS is planned to replace the manual JSON-publish workflow described below — see [Roadmap](#roadmap).

## How data flows

There's no traditional backend yet. The admin panel edits data locally, and publishing means exporting a JSON file and pointing the live site at it:

```mermaid
flowchart TD
    subgraph Browser["Customer's browser"]
        App["App.jsx"]
        LS[("localStorage<br/>jns_data")]
    end

    Default["src/data.js<br/>(default menu/offers/info)"] --> App
    RemoteURL{{"Remote data URL<br/>set?"}} -- yes --> Fetch["fetch(dataUrl)"] --> App
    RemoteURL -- no --> LS --> App

    subgraph Admin["Admin panel (password-gated)"]
        Edit["Edit menu / offers /<br/>restaurant / social"] --> Save["Save to localStorage"]
        Save --> Export["Export data as JSON"]
        Export --> Upload["Upload JSON to a public host<br/>(Netlify Drop, GitHub, JSONBin, ...)"]
        Upload --> SetURL["Paste public URL into<br/>Publish tab → saved as jns_data_url"]
        SetURL -.-> RemoteURL
    end

    Comment["Comment form"] --> Fn["Netlify function<br/>send-comment.js"]
    Fn --> Resend["Resend API"]
    Resend --> Email["📧 Email to restaurant"]
```

## Project structure

```
├── src/
│   ├── App.jsx                 # root: loads data, renders sections, dark mode/search state
│   ├── data.js                 # default menu/restaurant/offers data + localStorage helpers
│   ├── index.css               # Tailwind layers + custom glass/gradient/animation CSS
│   ├── components/
│   │   ├── HeroSection.jsx     # landing hero
│   │   ├── Navbar.jsx          # sticky nav, search + suggestions, mobile menu
│   │   ├── CategoryTabs.jsx    # sticky category pill filter
│   │   ├── MenuSection.jsx     # filters/groups menu items
│   │   ├── MenuCard.jsx        # individual menu item card
│   │   ├── SpecialOffer.jsx    # offers section on the page
│   │   ├── OfferPopup.jsx      # entry modal for today's offers
│   │   ├── AboutSection.jsx
│   │   ├── ContactSection.jsx  # contact info, map embed, comment form
│   │   ├── CommentForm.jsx     # feedback form → Resend
│   │   ├── Footer.jsx
│   │   ├── MobileBottomNav.jsx # fixed bottom tab bar (mobile only)
│   │   ├── AdminPanel.jsx      # lazy-loaded, password-gated CMS-lite
│   │   ├── LoadingScreen.jsx
│   │   ├── Toast.jsx           # global toast notifications
│   │   └── ErrorBoundary.jsx
├── netlify/
│   └── functions/
│       └── send-comment.js     # serverless function: comment form → Resend email
├── public/                     # favicon, robots.txt, sitemap.xml
├── _headers                    # Netlify security headers (CSP, HSTS, ...)
├── _redirects                  # Netlify SPA fallback
└── index.html                  # meta tags, OG/Twitter cards, JSON-LD schema
```

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3001](http://localhost:3001) (configured in `vite.config.js`).

```bash
npm run build     # production build → dist/
npm run preview   # preview the production build locally
```

## Environment variables

Copy `.env.example` to `.env` and fill in:

| Variable | Required | Purpose |
|---|---|---|
| `RESEND_API_KEY` | Yes (for the comment form) | Auth key for the [Resend](https://resend.com/api-keys) API |
| `FROM_EMAIL` | No | Sender address for feedback emails (default: `onboarding@resend.dev`) |
| `TO_EMAIL` | No | Where feedback emails are delivered |
| `ALLOWED_ORIGIN` | No | Origin allowed to call the comment endpoint via CORS (default: `https://juicynsmoothie.netlify.app`) |

These are read by `netlify/functions/send-comment.js` at runtime — set them in the **Netlify dashboard** (Site settings → Environment variables) for production, not just locally.

## Admin panel

Open via the footer's **⚙️ Admin Panel** link.

- First visit prompts you to set a password (hashed with SHA-256, stored in `localStorage` — this is basic protection against casual access, not a real auth system).
- **Menu** — add/remove items, prices, discount (`originalPrice`) fields
- **Restaurant** — name, tagline, contact info, hours
- **Offers** — create/manage multiple offers, toggle `enabled` and `popup` independently
- **Social** — Facebook/Instagram/Twitter links
- **Publish** — export data as JSON, upload it somewhere public, paste the URL back in so all visitors fetch the updated data (see [How data flows](#how-data-flows))

## Deployment

Auto-deploys via Netlify on every push to `main`.

1. Connect the repo in the Netlify dashboard
2. Build command: `npm run build` · Publish directory: `dist`
3. Add `RESEND_API_KEY` (and optionally `FROM_EMAIL`/`TO_EMAIL`) as environment variables
4. `_headers` and `_redirects` are picked up automatically — no extra config needed

## Roadmap

- [ ] Replace the manual JSON-publish workflow with **Sanity CMS** (real image uploads, proper content editing, no more copy-pasting URLs)
- [ ] Expand **Resend** usage beyond the comment form (e.g. order/offer notifications)
- [ ] Further mobile performance passes (image optimization via Sanity's CDN, animation budget review)

## License

All rights reserved — see [`LICENSE`](./LICENSE). This is a proprietary project for Juicy n Smoothie, built by [SabrWare](https://sabrware.com).
