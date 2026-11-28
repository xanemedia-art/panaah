# Kriday Villa — Master Design System (UI/UX Pro Max)

## 1. Brand & Property Identity
- **Brand Wordmark**: `KRIDAY VILLA`
- **Display Name**: Kriday Villa — A Boutique Himalayan Resort & Pool Sanctuary
- **Domain**: `https://kridayteaan.com`
- **Location**: Duhangan Road, Jagatsukh, Manali, Himachal Pradesh 175143, India (`2,050m` elevation · `32.1976° N, 77.2143° E`)
- **Scale & Signature Anchor**: 12 handcrafted timber suites (Studio Suites, Garden Suite, Family Attic), orchard lawns, seasonal outdoor freshwater swimming pool, hearth dining pavilion, and gated SUV parking.
- **Compliance**: Himachal Tourism Registered Boutique Resort · Certified Hospitality & Culinary Hygiene Compliance.

## 2. Visual Direction
- **Style Stack**: `Liquid Glass` + `Motion-Driven` + `Kinetic Typography` + `Bento Box Grid` + `Parallax Storytelling`
- **Palette (Obsidian & Champagne Gold)**:
  - `--bg-primary`: `#141619`
  - `--bg-elevated`: `#1b1e23`
  - `--bg-card`: `#1f2228`
  - `--bg-glass`: `rgba(20, 22, 25, 0.78)`
  - `--gold`: `#d4af37`
  - `--gold-bright`: `#f4c84a`
  - `--gold-soft`: `rgba(212, 175, 55, 0.28)`
  - `--gold-hairline`: `rgba(212, 175, 55, 0.18)`
  - `--text-primary`: `#f5f1e8`
  - `--text-secondary`: `#b9b5ab`
  - `--text-muted`: `#7c7a74`
- **Typography**:
  - Wordmark / Display: `Cinzel`, serif (single-line `KRIDAY VILLA` lockup via `white-space: nowrap` and responsive `clamp(1.75rem, 6.2vw, 5.8rem)`)
  - Editorial Headings / Quotes: `Cormorant Garamond`, serif
  - UI / Body / Labels: `Inter`, sans-serif (`16px+` mobile inputs; `tabular-nums` for tariffs, GST slabs, and counters)

## 3. Motion Choreography Tiers
- **Hero**: `SplitText` 3D character rise (`expo.out`), 3-layer `ScrollTrigger` parallax, particle dust canvas, hover/focus-paused scene rotation, magnetic CTA (`pointer: fine` only).
- **Text**: Mask-clip line wipes, scroll-scrubbed luminance quotes, tabular numeral count-up.
- **Section Backdrops**: Distinct per-section atmosphere (volumetric dusk + canvas, blueprint grid + warm amber wash, topographic contours + liquid glass, radial cedar glow, subtle film-grain matte).
- **Cards & Grids**: Bento center-wave stagger (`from: 'center'`), desktop-only `ScrollTrigger` sticky scrollytelling pin, `picture { display: contents; }` for `<ResponsiveImage>` WebP/JPG sources.

## 4. Editorial AEO & Direct Booking Surfaces
- **Comparison Tables**: `.editorial-table-wrap` + `.editorial-table` (with `tr.is-featured` champagne-gold row highlight and horizontal scroll fallback on small viewports).
- **Accessible FAQ Accordions**: `.faq-stack` + native `<details class="faq-item"><summary class="faq-trigger">...</summary><div class="faq-answer">...</div></details>`.
- **Trust & Compliance**: `.compliance-banner`, `.guarantee-strip` (0% OTA fee, `KRIDAY10`/`STAY3` privilege, 7-day free cancellation), and `.not-found-card`.

## 5. Mobile-First & Accessibility Rules
- Minimum `44×44px` touch targets with `>= 8px` spacing.
- `min-height: 100dvh` hero framing and single-line `KRIDAY VILLA` display lockup verified across 375px mobile and 1280px+ desktop with zero horizontal overflow.
- Top-layer native `<dialog>` gallery lightbox with `closedby="any"` and animation fallbacks.
- Complete bypass / static readable final states under `prefers-reduced-motion: reduce`.
