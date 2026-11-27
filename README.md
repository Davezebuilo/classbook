# ClassBook

**Nigeria’s digital yearbook.** A permanent profile for every graduating class: find classmates, leave a mark, be remembered.

Designed in Figma and built end to end as a front-end portfolio piece. Everything is for show: there is no backend, and forms, payments and uploads are simulated in the browser.

→ **Case study:** [`CASE_STUDY.md`](./CASE_STUDY.md)

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build
npm run images     # re-encode design/source-images → public/images (AVIF + WebP, 1x/2x)
```

## Stack

| | |
|---|---|
| Build | Vite 8, React 19, TypeScript 7 |
| Styling | Tailwind CSS v4 (tokens in `src/index.css` `@theme`) |
| Motion | Framer Motion (component state, layout, gestures) + GSAP (timelines, ScrollTrigger, SplitText) |
| Routing | React Router (lazy-loaded routes) |
| Icons | Lucide; LinkedIn / Instagram / X glyphs exported from the Figma file |
| Images | `sharp` pipeline → AVIF with WebP fallback via `<picture>` |

## Routes

| Path | Figma frame |
|---|---|
| `/` | 01 — Landing Page |
| `/register-university` | 02 — University Registration |
| `/signup` | 03 — Student Sign Up |
| `/payment` | 04 — Payment |
| `/payment/success` | 05 — Payment Success |
| `/builder` | 06 — Profile Builder |
| `/browse` | 07 — Yearbook Browse |
| `/u/:uni/:year/:slug` | 08 — Public Student Profile (+ 10 — Remember Me modal) |
| `/card/:slug` | 09 — Shareable Profile Card (real PNG export) |
| `/signin` | 11 — Sign In |
| `/request-university` | 12 — Request University |
| `/dashboard` | Student dashboard / overview |
| `/dashboard/profile` | Student dashboard / profile |
| `/dashboard/nudges` | Student dashboard / nudges |
| `/dashboard/archive` | Student dashboard / archive |

## Structure

```
design/
  source-images/        original rasters pulled from Figma (named by role)
  screens/              WebP exports of every Figma frame (reference + case study)
scripts/
  optimize-images.mjs   sharp: AVIF + WebP at 1x/2x of each image's largest slot
public/images/          generated — do not edit by hand
src/
  index.css             design tokens (@theme), utilities, keyframes, reduced-motion
  lib/                  motion vocabulary, GSAP setup, clipboard hook, PNG card renderer
  data/people.ts        demo content lifted from the frames
  components/
    ui/                 Button, Field (Input/Textarea/Select), Picture, Toggle, Segmented,
                        Modal, Dropzone, CopyButton, Toast, Logo
    motion/             Reveal, SplitHeadline, CountUp, Magnetic, Tilt
    layout/             SiteLayout, SiteHeader, SiteFooter, AuthLayout, DashboardLayout, AnimatedOutlet
  features/
    landing/            Hero, HowItWorks, CtaBanner, Spotlight, Audiences
    profile/            RememberMeModal
  pages/                one file per route; dashboard/* for the student area
```
