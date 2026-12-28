---
name: goland-design-system
description: Design-system and visual verification workflow for the GO.Land website (Apple HIG + Material Design 3 + Microsoft Fluent 2 4px grid). Read DESIGN.md before editing UI, enforce unified tokens, and verify rendered screenshots on desktop (1280px) and mobile (390px) in both Hebrew RTL and English LTR.
---

# GO.Land Frontend Design System Skill

Project-scoped skill encapsulating the **@Jackmudr** design-system-first workflow for **GO.Land** (Delek Mall, Katzrin, Golan Heights).

## 1. Before Any Frontend Edit
1. Read `DESIGN.md` and `src/index.css` first.
2. Confirm the active design-system pairing:
   - **Apple HIG** — calm hierarchy, generous whitespace, touch targets ≥ 44px (≥ 48px primary mobile controls), crisp photography framing.
   - **Google Material Design 3** — tonal surface layering (`canvas` → `container` → `container-high` → `elevated` → `inverse` → `pine`), WCAG AA/AAA contrast, single elevation tier per layer.
   - **Microsoft Fluent 2** — strict `4px` spacing scale (`4 · 8 · 12 · 16 · 20 · 24 · 32 · 40 · 48 · 64 · 80 · 96px`).
3. Verify business & copy rules:
   - Brand lock: always `GO.Land` (exact casing, Latin LTR inside Hebrew RTL).
   - Default locale: `<html lang="he" dir="rtl">` with clean EN/LTR toggle.
   - VR rule: describe shared virtual gameplay, missions, and modes only; never describe physical co-location or claim exclusivity.
   - Kashrut/Shabbat: Glatt kosher meat kitchen certified by Moatza Datit Golan; closed Shabbat & chagim.
   - Accessibility: keep `[ACCESSIBILITY COORDINATOR CONTACT]` verbatim on the Accessibility page.

## 2. Hard Token Enforcement
- Never introduce arbitrary hex colors, off-grid margins/paddings, ad-hoc font sizes, or `transition: all`.
- Consume semantic CSS custom properties (`var(--space-*)`, `var(--surface-*)`, `var(--ink-*)`, `var(--radius-*)`, `var(--ease-*)`, `var(--dur-*)`) and mapped Tailwind v4 utilities.
- Motion rules:
  - Compositor-only properties (`transform`, `opacity`, `clip-path`).
  - Zero `scale(0)` entrances; zero `ease-in` on UI.
  - Hover transforms gated behind `@media (hover: hover) and (pointer: fine)`.
  - Both `@media (prefers-reduced-motion: reduce)` and the visible header **Pause Motion** toggle (`motion-paused`) must stop continuous animations and preserve final visible state (`opacity: 1`).
- Logical CSS properties only (`margin-inline-*`, `padding-inline-*`, `inset-inline-*`, `border-inline-*`).

## 3. Mandatory Build & Visual Verification Loop
1. Run `npm run build` (`tsc -b && vite build`). Confirm zero TypeScript or bundler errors.
2. Run static grep checks for banned colors (`#38BDF8`, `#A855F7`), arbitrary `transition-all`, missing brand lock casing, and VR copy rules.
3. Start `vite preview` (or dev server) on loopback and render screenshots using Chromium at:
   - **Desktop RTL (Hebrew)**: `1280×800` (hero + mid-page scrollytelling/interactive blueprint + footer)
   - **Desktop LTR (English)**: `1280×800`
   - **Mobile RTL (Hebrew)**: `390×844` (hero + interactive stage + sticky bottom thumb bar)
4. Inspect every screenshot for:
   - Alignment, balanced whitespace, no clipping or overlap
   - Clear visual hierarchy and ≥ 4.5:1 text contrast
   - All 6 venue photos crisp with `aspect-[2000/1116]`
   - Zero horizontal overflow (`scrollWidth <= innerWidth`)
   - Interactive controls respond cleanly (Scene switcher, Scrollytelling jump pills, Venue Blueprint zones & ambience toggle, Lens Slider, Bowling drag-to-aim & roll, Pause Motion toggle)
5. Fix every defect discovered, rebuild, and re-verify before reporting completion.
