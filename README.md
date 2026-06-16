# Juicy n Smoothie

Digital restaurant menu SPA for **Juicy n Smoothie** — a QR-based menu system built with Vite + React.

## Features

- **QR Menu** — Customers scan a QR code to view the full menu on their phone
- **Live Menu** — Items, categories, prices, and offers loaded from a configurable remote JSON URL
- **Offer Popup** — Entry popup with auto-minimize, multi-offer navigation, and floating badge
- **Discount System** — `originalPrice` field shows strikethrough + "Discount" badge on items
- **Admin Panel** — Password-protected panel to edit menu, restaurant info, offers, social links
- **Dark Mode** — Toggle between light and dark themes
- **Comment System** — Customer feedback form → email notification via Resend + Netlify function
- **SEO Ready** — OG tags, Twitter Card, JSON-LD schema.org, sitemap, robots.txt
- **Security Headers** — CSP, HSTS, X-Frame-Options via `_headers`
- **SPA Deployment** — `_redirects` for Netlify SPA fallback

## Tech Stack

- **Framework:** React 18 + Vite 6
- **Styling:** Tailwind CSS 3 + framer-motion
- **Icons:** lucide-react
- **Email:** Resend API via Netlify Functions
- **Hosting:** Netlify (SPA + serverless functions)

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

## Build

```bash
npm run build
```

Output in `dist/` ready for deployment.

## Deploy to Netlify

1. Push to GitHub
2. Connect repo in Netlify dashboard
3. Set build command: `npm run build`
4. Set publish directory: `dist`
5. Add environment variable `RESEND_API_KEY` in Netlify dashboard for comment email notifications
6. Deploy

The `_redirects` and `_headers` files in the project root are picked up automatically by Netlify.

### Auto-deploy

Netlify auto-deploys on every push to the connected branch. No manual redeploy needed unless auto-deploy is disabled in your Netlify settings.

## Admin Panel

Access the admin panel via the footer link. First visit prompts you to set a password (SHA-256 hashed, stored in localStorage).

Tabs:
- **Menu** — Add/remove items, set prices and discounts
- **Restaurant** — Edit name, tagline, contact info
- **Offers** — Create and manage multiple offers with popup/enable toggles
- **Social** — Update social media links
- **Publish** — Download data as JSON, upload to a URL, and point the app to it

## Data Flow

1. Default data lives in `src/data.js`
2. Admin edits are saved to `localStorage`
3. Optionally, set a remote JSON URL in the Publish tab — the app fetches from that URL on load
4. For production, use the Publish tab to export data and host the JSON file somewhere public
