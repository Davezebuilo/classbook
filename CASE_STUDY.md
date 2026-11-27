# ClassBook — Designing (and building) Nigeria’s digital yearbook

> **Role:** Product designer & front-end engineer · end to end
> **Scope:** Research, product strategy, UX, UI, design system, motion, front-end build
> **Tools:** Figma · Vite · React · TypeScript · Tailwind CSS · Framer Motion · GSAP
> **Deliverable:** 16 screens + 1 modal in Figma, shipped as a responsive, animated front end

![ClassBook landing page](design/screens/01-landing-page.webp)

---

## 1. The problem

Most Nigerian graduating classes never get a yearbook. Printed ones are expensive and logistically painful, and only a handful of private universities produce them. The rest of us leave with a group chat that goes quiet, a few blurry photos, and a slow loss of the people we spent four or five years with.

Social networks don’t fill the gap. LinkedIn is a résumé, Instagram is a feed, and neither is organised around the one thing that ties a class together: **the school, the year, the faculty.** Ten years on, “Who was that guy from Electrical, class of ’24?” has no answer.

**ClassBook is a permanent, searchable, digital yearbook for every Nigerian university.** It costs one small fee, lasts a lifetime, and is designed to be found.

> 📝 *[Add your research artefacts here: number of graduates you spoke to, the survey you ran, the one quote that made the problem real for you. Keep them honest; they carry this section.]*

## 2. Who it’s for

| | Need | What ClassBook gives them |
|---|---|---|
| **Graduating student** | “I want to be remembered properly, not as a WhatsApp DP.” | A curated yearbook profile: portrait, quote, superlative, where I’m headed, shoutouts |
| **Alumnus, years later** | “I’m trying to find that one classmate.” | Browse by university → year → faculty, and a one-tap way to say *“remember me?”* |
| **University** | “Our alumni records are spreadsheets and goodwill.” | An institutional archive, verified graduates, engagement they can actually see |

These three audiences shaped the information architecture. Students are the product, alumni are the network effect, and universities are the distribution.

## 3. Product decisions

**A one-time ₦500 fee, not a subscription.** A yearbook is something you buy once. ₦500 is low enough to be an impulse decision for a graduating student, and it does a second job: it filters out spam profiles. The price appears on the hero CTA (*“Get Started — It’s ₦500”*), on the sign-up button and in the student panel, so nobody is surprised at checkout.

**Search is the hero.** The first interactive element on the landing page is a university search bar, because the first question every visitor has is *“is my school on here?”* If it isn’t, the answer is one click away: **Request your university.** A dead end becomes a lead.

**Trust before payment.** The payment screen carries *Secured by Paystack*, a familiar Nigerian processor, along with three local payment methods (card, bank transfer, USSD) and a calm side panel that restates the value: *“One-time fee for a lifetime of memories.”*

**The profile builder previews as you type.** Profile forms are where enthusiasm dies. A live preview turns every field into instant gratification, and a completeness meter quietly nudges people toward the optional, personal fields that make a yearbook worth reading.

**“Remember me?” is the core social loop.** I didn’t want to build another inbox. A nudge is the lightest possible gesture: one tap and your name. It’s low-stakes to send and delightful to receive, and it brings people back to the dashboard.

## 4. Information architecture & flows

```
Visitor ─┬─ Landing ─ Search university ─┬─ Browse (University → Year → Faculty) ─ Public profile ─ “Remember me?”
         │                               └─ Not found → Request university
         ├─ Join ─ Sign up ─ Pay ₦500 ─ Success ─ Profile builder ─ Publish ─ Public profile ─ Share card
         └─ University ─ Register institution

Student (signed in) ─ Dashboard: Overview · Profile · Nudges · Archive
```

The public side and the signed-in side are two layouts with one visual language. Public pages use a top bar and footer. The dashboard uses a persistent sidebar that becomes a floating tab bar on mobile.

![Flow screens](design/screens/03-student-sign-up.webp)

## 5. Visual direction

The brief I gave myself was **“archival, not nostalgic.”** Yearbooks risk feeling twee. I wanted ClassBook to feel like an institution: serious, permanent, a little ceremonial, but still warm.

- **Typography.** *DM Serif Display* carries every headline. It has the weight of an engraved plaque and the warmth of a book cover. *Inter* handles UI and body text. *Public Sans* is reserved for institutional details like footer links, price tags and metadata. The italic gradient word (*Forever.*, *classmates.*, *Profile.*) is the brand’s one flourish, and I use it only once per screen.
- **Colour.** A deep ink navy (`#12172E`) stands in for the archive: night-time, permanence, gold-leaf-on-leather. Against it, one electric blue (`#3D5CFC`) does every job that needs attention, with a blue-to-plum gradient (`#7D2496`) saved for emotional moments. Everything else is a disciplined grey ramp.
- **Surfaces.** Dark story panels against light working surfaces. The split auth layout tells the story on the left and asks for the work on the right, and that pattern repeats across the product (the builder’s preview, the dashboard’s legacy card, the archive’s print upsell).

### Design tokens

The Figma file had no published styles, so I audited every fill, font and radius across all 17 frames and turned the result into a token set in Tailwind v4’s `@theme`:

| Token | Value | Used for |
|---|---|---|
| `brand` | `#3D5CFC` | Primary actions, links, active states (157 uses) |
| `brand-soft` | `#E8EDFF` | Secondary buttons, chips, selected surfaces |
| `ink` | `#12172E` | Dark panels, headings |
| `navy` | `#000A1E` | Display type, deepest panels |
| `plum` | `#7D2496` | Gradient partner, used only in the signature word |
| `body` / `slate` / `muted` | `#44474E` / `#64748B` / `#6B6B73` | Text ramp |
| `line` / `mist` / `canvas` | `#E6E6E6` / `#F3F4F5` / `#FAFAFA` | Borders and surfaces |
| Radii | 8 · 10 · 12 · 20 · full | 8 for controls, 12–20 for cards, full for pills and avatars |
| Shadows | `0 32 64 -12 / 6%` | One soft “card” elevation, plus a hover “lift” |

## 6. Screens

| | |
|---|---|
| ![](design/screens/06-profile-builder.webp) **Profile builder.** Form on the left, a live yearbook entry on the right, and a marquee of the community underneath as social proof. | ![](design/screens/08-public-student-profile-page.webp) **Public profile.** Editorial layout: big portrait, big name, a pull quote, highlights in a bento grid, and a shareable card. |
| ![](design/screens/07-yearbook-browse.webp) **Yearbook browse.** University hero, archive filters (year chips, faculty, name), and a portrait-first grid. | ![](design/screens/student-dashboard-overview.webp) **Dashboard overview.** Visits, the legacy card ready to share, new classmates and the latest nudges. |
| ![](design/screens/student-dashboard-nudges.webp) **Nudges.** A timeline of people thinking of you, with inline replies and a one-tap heart. | ![](design/screens/student-dashboard-archive.webp) **Archive vault.** Visibility, archival controls, profile health, and a physical print upsell. |

## 7. From Figma to code

I built ClassBook myself, so design decisions didn’t get lost in handoff. The build is in this repo.

### Stack

- **Vite + React + TypeScript** for a fast dev loop and typed components.
- **Tailwind CSS v4**, with tokens in one `@theme` block. The same names I used in Figma (`brand`, `ink`, `mist`) appear in class names, so the code reads like the design file.
- **Framer Motion + GSAP**, each for what it does best (more below).
- **Route-level code splitting**, so the landing page doesn’t pay for the dashboard.

### Component architecture

```
components/ui        Button · Field · Picture · Toggle · Segmented · Modal · Dropzone · CopyButton · Toast
components/motion    Reveal · SplitHeadline · CountUp · Magnetic · Tilt
components/layout    SiteLayout · AuthLayout · DashboardLayout · AnimatedOutlet
features/            landing sections, profile modal
pages/               one file per Figma frame
```

Three layouts cover all 16 screens. `AuthLayout` alone serves sign in, sign up and university registration: each passes a headline, an accent word and a footer slot (stats or trust badges).

### Images

The Figma file held 31 raster images, 2.75 MB in total, some of them 512px PNGs displayed at 40px. I wrote a small `sharp` pipeline (`scripts/optimize-images.mjs`) that:

1. Takes each source image and the **largest box it fills anywhere in the design**.
2. Computes the width it needs to *cover* that box (portrait crops on square sources need more width than you’d think).
3. Encodes **AVIF (q55) and WebP (q78) at 1× and 2×**, never upscaling.

A `<Picture>` component serves AVIF, then WebP, then a WebP `<img>` fallback, lazy-loads anything below the fold, and fades each image in once it decodes, so nothing pops.

**Result: 2.75 MB of source images became 434 KB of AVIF, and that covers both densities.** A given visitor downloads only one of them. The Figma frame exports in this case study went from 5.1 MB of PNG to 912 KB of WebP.

## 8. Motion: mind-blowing, but sensible

My rule: **motion must explain something or reward something. Otherwise it doesn’t ship.**

I split the work between two libraries on purpose:

| | Framer Motion | GSAP |
|---|---|---|
| Thinks in | **State.** Something changed, so animate to it. | **Time.** A sequence plays, or scroll position drives it. |
| Used for | Presses, toggles, selected pills (`layoutId`), list re-ordering, modals, page transitions, toasts | Headline reveals (SplitText), staged entrances, count-ups, marquees, confetti, parallax |

One shared vocabulary (`src/lib/motion.ts`) keeps it coherent: a single ease-out curve `cubic-bezier(.22,1,.36,1)`, a *snappy* spring for things you touch and a *soft* spring for things that arrive.

### Signature moments

- **Masked headline rise.** Every display headline splits into words that rise out of a mask with a slight rotation, like type being set. The gradient word keeps its gradient through the split, which took some CSS care: each split word re-applies the clipped gradient.
- **Steps that arrive in order.** On *How It Works*, the three cards rise in sequence and each number badge spins into place a beat after its card. I first tried scroll-scrubbing the cards with a connecting thread; a visitor who stopped mid-scroll saw half-faded cards, and the thread only peeked through the gaps between them. Now the entrance is a timed, one-shot trigger, so nothing is ever left half-visible.
- **The portrait unveil.** On the public profile, the graduation portrait wipes up from the bottom like a print pulled from a sleeve. It scales down from 125% as it reveals, then drifts against the scroll.
- **Payment success.** The ring pops, the check draws itself (`pathLength`), a pulse radiates twice, and a contained confetti burst fires from behind the badge. The whole thing is over in about a second.

### Micro-interactions

| Where | Interaction | Why |
|---|---|---|
| Buttons | Lift 1px on hover, compress to 97% on press, trailing arrow nudges right, loading spinner keeps the button’s width | Every press is acknowledged, and loading never shifts the layout |
| Hero search | Typewriter placeholder cycles real university names; field scales up on focus; keyboard-navigable autocomplete | The input explains itself before you touch it |
| Stats | Count up from zero on first view (GSAP), with the final value exposed to screen readers | Numbers feel earned, not printed |
| Forms | Validation appears only after the first submit attempt; invalid submit does a small headshake; password reveal toggles with a crossfade | Errors are a conversation, not an ambush |
| Character limits | Counter hidden until you type, warms to gold past 85%, red at the limit | Limits stay visible without nagging |
| School picker | Loudest control on the sign-up card; dropdown ends with “My school isn’t listed →” | The first decision gets the most weight, and there’s always a way forward |
| Payment methods | Selection ring slides between options (`layoutId`), radio dot springs in, helper text fades in | You can *see* what changed |
| Profile builder | Live preview; chips pop in and out; photo crossfades; completeness bar springs | Instant reward for every field |
| Community marquee | Infinite GSAP loop that slows to 25% when hovered | You can actually read the person you’re looking at |
| Browse | Year chips slide between options; grid ↔ list morphs with layout animation; results filter with exit/enter; empty state with “Clear filters” | Filters feel physical, not like page reloads |
| Copy link | The button itself flips to a ✓ for 1.6s, with a live-region announcement | Feedback happens where your eyes already are |
| Remember me? | Bell rings on hover; modal springs in; waving hand; sent state swaps to 💌 | The emotional moment gets the most personality |
| Nudges | Timeline rail draws on scroll; nodes pop; send button wakes when you type; replies fly in as chat bubbles; heart button bursts particles | Small social gestures feel rewarding |
| Dashboard | Sidebar rail slides between items; bell rings; settings cog turns on hover; ⌘K focuses search | The workspace feels alive, quietly |
| Archive | Public/Private segmented pill, spring toggles, profile-health bar fills once | Settings with consequences deserve clear state |
| Share card | 3D tilt with a moving sheen; **real 1080×1080 PNG export** drawn on canvas | The share card is an object you can actually take with you |

### Restraint

- Everything respects `prefers-reduced-motion`. Framer’s `MotionConfig reducedMotion="user"`, a GSAP guard in every timeline, and a global CSS rule that collapses keyframe animations.
- The magnetic hover effect is used only on the single most important CTA in a view.
- Hover effects check `pointerType` so they never trap touch users.
- The header hides while you read down and returns the moment you scroll up.

## 9. Accessibility

- Semantic landmarks, one `h1` per page, labelled `nav`s.
- Visible `:focus-visible` rings in brand blue, offset so they never clip.
- Custom controls carry real roles: `switch`, `radiogroup`/`radio`, `combobox`/`listbox`, `dialog` with focus trap, Esc to close and focus return.
- Errors are wired with `aria-invalid` and `aria-describedby`. Copy and count-up results are announced through live regions.
- Decorative motion and blooms are `aria-hidden`. Every portrait has descriptive alt text.

## 10. What I changed between Figma and code

Building the design myself surfaced things a static file can’t:

- **The scrubbed cards** (above). Scrubbing content to scroll looked great in my head and failed in the browser, so I cut it.
- **GSAP vs CSS transitions.** Cards had CSS hover transitions on `transform` while GSAP animated the same property; they fought and left cards stuck mid-entrance. GSAP now drives a wrapper and hover lives on the element inside.
- **Duplicate panel.** The dashboard profile frame had two panels titled *“Where I’m headed”*. The second one’s placeholder was *“Dedicated to…”*, so in code it became **Dedication**.
- **Copy fixes.** *“Join you ClassBook”* → *“Join ClassBook”*, *“Its been a while”* → *“It’s been a while”*.
- **The crest.** The university mark in Figma was a cropped ellipse over a wide logo lockup. In code I cut a clean square crest from it, and the watermark rotates slowly behind the hero.
- **Mobile.** The frames are 1440px desktop. Every screen now reflows down to 375px with no horizontal scroll, and the dashboard sidebar becomes a floating tab bar.

## 11. What’s next

- **Real backend:** auth, Paystack checkout, image upload with server-side AVIF.
- **University admin:** bulk CSV import, graduate verification queue, engagement analytics.
- **Signatures:** classmates sign each other’s yearbook pages, the original yearbook ritual.
- **Print:** generate the linen-bound physical edition straight from the archive.
- **Measure:** profile completion rate, nudge send/reply rate, and share-card downloads per profile.

## 12. Reflection

Designing and building ClassBook myself changed how I design. Thinking in tokens meant the Figma colours became code that reads the same way. Thinking in states and sequences (what changes, and what plays) made the motion purposeful instead of decorative. And shipping it showed me where the design was weakest, before any user had to find out.

The yearbook is an old idea. The goal was to make it permanent.

---

*Built with Vite, React, TypeScript, Tailwind CSS, Framer Motion and GSAP. All demo content and portraits are placeholders.*
