# PANAAH — Master Design System (UI/UX Pro Max)

## 1. Visual Direction
- **Style Stack**: `Liquid Glass` + `Motion-Driven` + `Kinetic Typography` + `Bento Box Grid` + `Parallax Storytelling`
- **Palette (Preserved Obsidian & Champagne Gold Gradients)**:
  - `--bg-primary`: `#141619`
  - `--bg-elevated`: `#1b1e23`
  - `--bg-card`: `#1f2228`
  - `--bg-glass`: `rgba(20, 22, 25, 0.72)`
  - `--gold`: `#d4af37`
  - `--gold-bright`: `#f4c84a`
  - `--text-primary`: `#f5f1e8`
  - `--text-secondary`: `#b9b5ab`
  - `--text-muted`: `#7c7a74`
- **Typography**:
  - Wordmark / Display: `Cinzel`, serif
  - Editorial Headings / Quotes: `Cormorant Garamond`, serif
  - UI / Body / Labels: `Inter`, sans-serif (16px+ on mobile inputs; `tabular-nums` for tariffs & counters)

## 2. Motion Choreography Tiers
- **Hero**: `SplitText` 3D character rise (`expo.out`), 3-layer `ScrollTrigger` parallax, particle dust canvas, play/pause auto-rotation, magnetic CTA (`pointer: fine` only).
- **Text**: Mask-clip line wipes, scroll-scrubbed luminance quotes, tabular numeral count-up, pauseable alpine marquee ticker.
- **Section Backdrops**: Distinct per-section atmosphere (volumetric dusk + canvas, blueprint grid + amber wash, topographic contours + liquid glass, radial cedar glow, subtle film-grain matte).
- **Cards & Grids**: Bento center-wave stagger (`from: 'center'`), `quickTo` subtle desktop hover lift, desktop-only `ScrollTrigger` sticky scrollytelling pin.

## 3. Mobile-First & Accessibility Rules
- Minimum `44×44px` touch targets with `>= 8px` spacing.
- `min-height: 100dvh` hero framing and `env(safe-area-inset-bottom)` Bottom Sanctuary Dock (`< 768px`).
- Mobile horizontal `scroll-snap-type: x mandatory` reels for Rooms & Gallery with explicit prev/next buttons.
- Complete bypass / static readable final states under `prefers-reduced-motion: reduce`.
