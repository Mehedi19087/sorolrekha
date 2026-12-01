# Sorolrekha Academy Website

Official Next.js website for **Sorolrekha Academy (সরলরেখা একাডেমি)** — National University Honours Mathematics (1st–4th Year) online courses.

## Quick Start

1. Install packages:
   ```bash
   npm install
   ```
2. Add your real Meta Pixel ID and domain in `.env.local`:
   ```env
   NEXT_PUBLIC_SITE_URL=https://sorolrekhaacademy.com
   NEXT_PUBLIC_META_PIXEL_ID=YOUR_15_DIGIT_PIXEL_ID
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Build for production:
   ```bash
   npm run build
   npm start
   ```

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
