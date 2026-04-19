# SodaPop Website — Setup & Deployment Guide

## Complete File / Folder Tree

```
soda-pop/
├── public/
│   ├── images/               ← Place all 7 brand JPEGs here
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── app/
│   │   ├── api/contact/
│   │   │   └── route.ts      ← Contact form API (email, rate-limit, CSRF, honeypot)
│   │   ├── globals.css
│   │   ├── layout.tsx        ← SEO metadata, JSON-LD, fonts
│   │   └── page.tsx          ← Homepage (composes all sections)
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx    ← Sticky nav, hamburger, language toggle
│   │   │   └── Footer.tsx    ← Links, social, copyright
│   │   ├── sections/
│   │   │   ├── Hero.tsx      ← Hero with bottle animation
│   │   │   ├── TrustSignals.tsx
│   │   │   ├── Products.tsx  ← 6 flavour cards with images
│   │   │   ├── Categories.tsx
│   │   │   ├── BestSellers.tsx
│   │   │   ├── Features.tsx  ← USP cards + comparison table + gallery
│   │   │   ├── Promotions.tsx
│   │   │   ├── Pricing.tsx   ← 3-tier pricing
│   │   │   ├── Reviews.tsx   ← 6 reviews + star rating + JSON-LD
│   │   │   ├── FAQ.tsx       ← Accordion + FAQPage JSON-LD
│   │   │   └── Contact.tsx   ← Full contact form + Line OA + WhatsApp
│   │   └── ui/
│   │       ├── BottleAnimation.tsx  ← SVG bottle that pops its cap!
│   │       ├── CookieBanner.tsx     ← PDPA/GDPR consent
│   │       ├── LanguageToggle.tsx   ← EN / ไทย switcher
│   │       ├── ScrollReveal.tsx     ← Intersection Observer reveal
│   │       └── SkipLink.tsx         ← Accessibility skip link
│   ├── contexts/
│   │   └── LanguageContext.tsx
│   ├── data/
│   │   └── content.ts        ← All bilingual copy, products, reviews, FAQs
│   ├── types/
│   │   └── index.ts
│   └── utils/
│       └── rateLimit.ts      ← In-memory rate limiter (5 req/IP/hr)
├── .env.example
├── .gitignore
├── next.config.js
├── package.json
├── postcss.config.js
├── tailwind.config.ts
└── tsconfig.json
```

---

## Step 1 — Copy Brand Images

Copy the 7 brand JPEG files to `public/images/`:

```bash
cp "Business Suite_creation_1149470260639302.jpeg" soda-pop/public/images/
cp "Business Suite_creation_1227778959427604.jpeg" soda-pop/public/images/
cp "Business Suite_creation_1318070056832455.jpeg" soda-pop/public/images/
cp "Business Suite_creation_1998462837706119.jpeg" soda-pop/public/images/
cp "Business Suite_creation_2364619270726901.jpeg" soda-pop/public/images/
cp "Business Suite_creation_1507717917600431.jpeg" soda-pop/public/images/
cp "Business Suite_creation_2364794924030986.jpeg" soda-pop/public/images/
```

Also add a 1200×630 Open Graph image:
```bash
# Place any brand image as:
cp "Business Suite_creation_1998462837706119.jpeg" soda-pop/public/images/og-image.jpg
```

---

## Step 2 — Environment Variables

```bash
cd soda-pop
cp .env.example .env.local
```

Edit `.env.local` and fill in your values:

| Variable | Description |
|---|---|
| `SMTP_HOST` | e.g. `smtp.gmail.com` |
| `SMTP_PORT` | `587` (TLS) or `465` (SSL) |
| `SMTP_USER` | Your email address |
| `SMTP_PASS` | Gmail App Password (not your login password) |
| `CONTACT_TO_EMAIL` | Where to receive form submissions |
| `NEXT_PUBLIC_SITE_URL` | Your live domain, e.g. `https://www.sodapop.th` |

**Gmail App Password setup:**
1. Go to Google Account → Security → 2-Step Verification → App passwords
2. Create an app password for "Mail"
3. Use that 16-character password as `SMTP_PASS`

---

## Step 3 — Install & Run Locally

```bash
cd soda-pop
npm install
npm run dev
```

Open http://localhost:3000

---

## Step 4 — Production Build

```bash
npm run build
npm run start
```

---

## Deployment

### Vercel (recommended — free tier)

```bash
npm i -g vercel
vercel login
vercel --prod
```

1. Link to your project when prompted
2. Add environment variables in Vercel Dashboard → Settings → Environment Variables
3. Set `NEXT_PUBLIC_SITE_URL` to your Vercel URL or custom domain

### Netlify

```bash
npm i -g netlify-cli
netlify login
netlify init
netlify build
netlify deploy --prod
```

Create `netlify.toml` in project root:
```toml
[build]
  command = "npm run build"
  publish = ".next"

[[plugins]]
  package = "@netlify/plugin-nextjs"
```

### cPanel / Shared Hosting (Node.js)

1. Build locally: `npm run build`
2. Upload the following to your server:
   - `.next/`
   - `public/`
   - `package.json`
   - `next.config.js`
3. On the server: `npm install --production && npm start`
4. Point your domain to port 3000 via Apache/Nginx reverse proxy

---

## Content Replacement Guide

| What to change | Where |
|---|---|
| Business name / brand | `src/data/content.ts` → `BRAND_NAME` |
| Product names & descriptions | `src/data/content.ts` → `FLAVORS` array |
| Prices | `src/data/content.ts` → `price` field in each FLAVOR |
| Reviews | `src/data/content.ts` → `REVIEWS` array |
| FAQ content | `src/data/content.ts` → `FAQS` array |
| Pricing plans | `src/data/content.ts` → `PRICING_PLANS` array |
| Line OA ID | `src/components/layout/Header.tsx`, `Footer.tsx`, `Contact.tsx` → `@hjkshj` |
| WhatsApp number | Same files → `660989998878` |
| SEO title/description | `src/app/layout.tsx` → `metadata` object |
| Site URL | `.env.local` → `NEXT_PUBLIC_SITE_URL` |
| Contact email | `.env.local` → `CONTACT_TO_EMAIL` |
| Open Graph image | `public/images/og-image.jpg` (1200×630px) |
| sitemap.xml lastmod | `public/sitemap.xml` |
| robots.txt sitemap URL | `public/robots.txt` |

---

## Performance Checklist

- [x] WebP images via Next.js `<Image>`
- [x] `loading="lazy"` on below-fold images
- [x] `loading="eager"` on first 3 product images
- [x] Font preloading in `<head>`
- [x] Preconnect hints for Google Fonts
- [x] `prefers-reduced-motion` respected in all animations
- [x] No render-blocking scripts (Next.js handles this)
- [x] Critical CSS handled by Next.js inline extraction
- [x] Fluid typography via Tailwind `clamp()`

## Accessibility Checklist

- [x] Skip-to-main link (first element in body)
- [x] ARIA landmarks: `banner`, `navigation`, `main`, `contentinfo`
- [x] All images have descriptive alt text
- [x] All form inputs have associated labels
- [x] `aria-expanded`, `aria-controls` on accordion/menu
- [x] Visible focus indicators (never `outline: none`)
- [x] Keyboard navigation: Tab, Enter, Escape for menus/accordion
- [x] Colour contrast ≥ 4.5:1 for body text
- [x] All tap targets ≥ 44×44px
