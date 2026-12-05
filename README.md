# Sorolrekha Academy Website

Official React and Vite website for **Sorolrekha Academy (সরলরেখা একাডেমি)** — National University Honours Mathematics (1st–4th Year) online courses.

## Quick Start

Use Node.js 20.19+ on the 20.x release line, or Node.js 22.12+.

1. Install packages:
   ```bash
   npm install
   ```
2. Set the site URL and, if you use Meta Pixel, its ID in `.env.local`:
   ```env
   VITE_SITE_URL=https://sorolrekhaacademy.com
   VITE_META_PIXEL_ID=YOUR_15_DIGIT_PIXEL_ID
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Build for production:
   ```bash
   npm run build
   npm run preview
   ```

The build writes static pages, assets, `sitemap.xml`, and `robots.txt` to `dist/`. Deploy that directory with the Vite preset on Vercel. For other static hosts, configure extensionless URLs to serve their matching `.html` files and use `404.html` for missing pages.

Existing `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_META_PIXEL_ID` settings work as fallbacks. New settings use the `VITE_` names above.

## Edit Prices, Courses, and Payment Numbers

Edit one file: `src/data/site.ts`
- `SITE_CONFIG.payment.bkashNumber` — Your bKash number
- `SITE_CONFIG.payment.nagadNumber` — Your Nagad number
- `SITE_CONFIG.contact` — Phone, WhatsApp, Email, Facebook, YouTube, Play Store links
- `COURSES` — Course titles, prices, syllabus, and slugs

## Facebook Ads Landing Page URLs

Use these direct course landing pages as your Facebook Ad destination URLs:
- `/courses/nu-honours-1st-year-complete-math`
- `/courses/nu-honours-2nd-year-complete-math`
- `/courses/nu-honours-3rd-year-complete-math`
- `/courses/nu-honours-4th-year-complete-math`
- `/courses/real-analysis-mastery`
- `/courses/calculus-1-and-linear-algebra`

## Meta Pixel Events Included

- `PageView`: Fires automatically on every page visit and route change.
- `ViewContent`: Fires when a visitor opens a course landing page (with course ID, name, and BDT price).
- `InitiateCheckout`: Fires when a student starts filling the enrollment form.
- `Lead`: Fires when a student submits the enrollment form or contact form.
- `Contact`: Fires when a visitor clicks WhatsApp, Messenger, or Phone links.
