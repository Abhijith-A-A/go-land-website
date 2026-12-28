# GO.Land Design System (`DESIGN.md`)

> Single source of truth for layout, color, typography, spacing, elevation, motion, accessibility, and bilingual RTL/LTR governance across all 13 pages of the **GO.Land** website (Delek Mall, Katzrin, Golan Heights).

---

## 1. Design System Pairing (Design-System-First Methodology)

Following a design-system-first workflow anchored in official big-tech systems (referenced via **@Jackmudr**), **GO.Land** combines:

1. **Apple Human Interface Guidelines (HIG)**
   - Layout clarity, generous whitespace, calm visual hierarchy, strong photographic framing, multi-device adaptation, and comfortable touch targets (**≥44px** on every interactive control; **48px+** for primary mobile thumb-zone controls).
2. **Google Material Design 3 (M3)**
   - Tonal surface hierarchy (Canvas → Surface Container → Surface High → Inverse Basalt → Pine Container) without heavy nested drop shadows or card-inside-card clutter, responsive window-size classes across phone/tablet/desktop, clear state layers, accessible contrast ratios (WCAG 2.1 AA minimum, AAA on body text), and single-purpose elevation tiers.
3. **Microsoft Fluent 2 — Strict 4px Spacing Scale**
   - Every margin, padding, gap, control min-height, icon size, and radius step snaps strictly to a **4px base grid** (`4 · 8 · 12 · 16 · 20 · 24 · 32 · 40 · 48 · 64 · 80 · 96px`). One explicit optical hairline (`1px`) and thin progress/border strokes (`2px`/`3px`) are the only sub-4px exceptions.

**Why this pairing:** GO.Land is a **mobile-first, bilingual (Hebrew RTL primary / English LTR) family entertainment destination**. Combining Apple HIG's tactile warmth and touch ergonomics with M3's tonal surface layering and Fluent 2's strict 4px spatial rhythm keeps every page warm, neighborly, spacious, and immediately usable by parents, teens, soldiers, and event planners standing in Katzrin on a phone — zero guesswork, zero ad-hoc magic numbers.

### Reused & Project-Scoped Skills (`~/.agents/SKILL_POLICY.md`)
No duplicate global skills were installed. This system reuses existing global skills and encapsulates GO.Land's rules in a project-local skill:
- `.agents/skills/goland-design-system/SKILL.md` — reusable GO.Land token enforcement & rendered screenshot QA loop (per @Jackmudr's design-system-first method).
- `modern-web-guidance` — logical properties, RTL, `<dialog>`, forms, validation, scroll-driven animations, WCAG 2.2.2/2.4.11/2.5.8.
- `impeccable` — craft floor, surface hierarchy, contrast auditing, visual polish.
- `design-taste-frontend` — art direction grounded in the real venue photographs, plain language, opening clarity.
- `animate` — compositor-only motion choreography, spring/ease-out tokens, interruption, hover & reduced-motion gating.

---

## 2. Hard Governance Rule

**NO ad-hoc or arbitrary pixel values, hex colors, font sizes, radii, or shadows inside React components or pages.**
- Forbidden examples: `rounded-[26px]`, `min-h-[46px]`, `h-[40px]`, `text-[13px]`, `text-[11px]`, `gap-1.5` (6px), `top-2.5` (10px), `bg-[#C86D2D]`.
- Required: consume semantic CSS custom properties (`var(--space-*)`, `var(--surface-*)`, `var(--ink-*)`, `var(--radius-*)`, `var(--text-*)`, `var(--elev-*)`) and mapped Tailwind v4 `@theme` utilities defined in `src/index.css`.
- Allowed structural exceptions: `1px` hairline borders, `2px`/`3px` focus rings & progress bars, and `aspect-[2000/1116]` matching the intrinsic dimensions of all 6 real venue photos.

---

## 3. Visual World & Palette (Sampled from the 6 Real Venue Photos)

The real venue photography inside `src/assets/photos/` defines our material palette:
- **Golan limestone & warm lodge plaster** → Cream Canvas (`#F7F1E5`)
- **Honey oak lanes & mezzanine kraft table runner** → Sand Tonal Surfaces (`#EDE2CE`, `#E2D2B5`)
- **Golan volcanic basalt columns & dark iron mullions** → Basalt Inverse (`#1C1713`, `#28211B`)
- **Reclaimed cedar timber beams** → Timber Accent (`#5C3E28`)
- **`GO.Land VR` geometric arena wall & Golan hills outside the window** → Lodge Pine (`#2B4C3B`, `#1F382B`, dark-mode sage `#6FA888`)
- **Edison lantern glow & golden hour warmth** → Ember Action (`#A8501A`, hover `#8E4113`) & Lantern Gold (`#E3B04B`)
- **Saloon warm vest glow & terracotta party balloons** → Clay Accent (`#8F3224`)

**Explicitly removed anti-patterns:** No cold minimal tech blues, no dark nightclub/casino vibes, no clashing cyan (`#38BDF8`) or purple (`#A855F7`) neon accents, no tropical/beach visuals, no cartoon clutter, and no heavy WebGL canvas behind content.

### Color Roles & Verified WCAG 2.1 Contrast Ratios

| Token | Hex | Role | Verified Pairing | Contrast |
|---|---|---|---|---|
| `--surface-canvas` | `#F7F1E5` | Primary warm page background | `--ink-primary` (`#261E18`) | **14.57:1 (AAA)** |
| `--surface-container` | `#EDE2CE` | M3 tonal band / card / table fill | `--ink-primary` (`#261E18`) | **12.78:1 (AAA)** |
| `--surface-container-high` | `#E2D2B5` | Active hover / selected tonal surface | `--ink-primary` (`#261E18`) | **11.1+:1 (AAA)** |
| `--surface-elevated` | `#FDF9F2` | Inputs, popovers, dialog sheets | `--ink-primary` (`#261E18`) | **15.5+:1 (AAA)** |
| `--surface-inverse` | `#1C1713` | Hero scrim, scoreboard, footer basalt | `--ink-inverse` (`#F7F1E5`) | **15.80:1 (AAA)** |
| `--surface-inverse-elev` | `#28211B` | Scoreboard digits / dark cards | `--ink-inverse` (`#F7F1E5`) | **13.5+:1 (AAA)** |
| `--surface-pine` | `#2B4C3B` | Brand container, WhatsApp, Glatt Kosher, IDF, VR accent | `--ink-inverse` (`#F7F1E5`) | **8.49:1 (AAA)** |
| `--surface-pine-deep` | `#1F382B` | Pine hover / inactive punch slot | `--ink-inverse` (`#F7F1E5`) | **11.0+:1 (AAA)** |
| `--ink-primary` | `#261E18` | Primary headings & body text on light | on `#F7F1E5` / `#EDE2CE` | **14.57 / 12.78:1** |
| `--ink-muted` | `#5C4D40` | Secondary copy, captions, helper text | on `#F7F1E5` / `#EDE2CE` | **7.21 / 6.32:1 (AA+)** |
| `--ink-inverse` | `#F7F1E5` | Primary text on basalt & pine | on `#1C1713` / `#2B4C3B` | **15.80 / 8.49:1** |
| `--ink-inverse-muted` | `#D7C9B4` | Secondary text on basalt (tinted warm, never gray) | on `#1C1713` | **10.6+:1 (AAA)** |
| `--brand-ember` | `#A8501A` | Primary CTA button fill | `#FFFFFF` label | **5.49:1 (AA)** |
| `--brand-ember-hover` | `#8E4113` | Primary CTA hover/active fill | `#FFFFFF` label | **7.20:1 (AAA)** |
| `--brand-ember-text` | `#9C4814` | Ember text / prices on light surfaces | on `#F7F1E5` | **5.57:1 (AA)** |
| `--brand-gold` | `#E3B04B` | Scoreboard digits, highlights, focus ring on dark | on `#1C1713` / `#2B4C3B` | **8.95 / 4.81:1 (AA+)** |
| `--accent-vr` | `#235340` | VR Arena text/chip on light (matches real VR wall) | on `#F7F1E5` | **7.83:1 (AAA)** |
| `--accent-vr-on-dark` | `#6FA888` | VR highlight on basalt | on `#1C1713` | **6.46:1 (AA)** |
| `--accent-laser` | `#8F3224` | Laser Tag text/chip on light (matches warm saloon) | on `#F7F1E5` | **7.05:1 (AAA)** |
| `--accent-laser-on-dark` | `#E3A44E` | Laser Tag lantern highlight on basalt | on `#1C1713` | **8.20:1 (AAA)** |
| `--border-hairline` | `rgba(38, 30, 24, 0.14)` | Subtle dividers & tonal seams | decorative | — |
| `--border-field` | `#7D6A58` | Form control borders on cream (`#705E4E` on sand) | on `#F7F1E5` / `#EDE2CE` | **4.58 / 4.81:1 (AA)** |
| `--state-error` | `#9E231B` | Validation errors on light (+ icon, never color alone) | on `#F7F1E5` | **6.89:1 (AA)** |
| `--focus-light` | `#8E4113` | Keyboard `:focus-visible` outline on light | on `#F7F1E5` / `#EDE2CE` | **6.4+:1 (AA)** |
| `--focus-dark` | `#E3B04B` | Keyboard `:focus-visible` outline on dark | on `#1C1713` | **8.95:1 (AAA)** |

> **Contrast fix note:** The previous `#C86D2D` CTA with `#F7F1E5` text scored only **3.29:1** (failed WCAG AA for normal button labels). `--brand-ember: #A8501A` with `#FFFFFF` lifts it to **5.49:1** while preserving the warm burnt-amber lodge feel.

---

## 4. Strict 4px Spacing Scale (Fluent 2)

| Token | Value | Primary Usage |
|---|---|---|
| `--space-1` | `0.25rem` (`4px`) | Icon-to-badge nudge, progress rail offset, label-to-hint micro-gap |
| `--space-2` | `0.5rem` (`8px`) | Inline icon-text gap, chip row gap, tight label-to-input gap |
| `--space-3` | `0.75rem` (`12px`) | Button horizontal compact padding, mobile grid gutter, form helper spacing |
| `--space-4` | `1rem` (`16px`) | Default mobile container gutter, compact card padding, form row gap |
| `--space-5` | `1.25rem` (`20px`) | Standard card padding on mobile, comfortable control horizontal padding |
| `--space-6` | `1.5rem` (`24px`) | Desktop card padding, split layout mobile gap, form group separation |
| `--space-8` | `2rem` (`32px`) | Subsection spacing, tablet/desktop horizontal padding, dialog padding |
| `--space-10` | `2.5rem` (`40px`) | Desktop grid gutter, header-to-content breathing room |
| `--space-12` | `3rem` (`48px`) | Mobile section vertical padding, large CTA touch height |
| `--space-16` | `4rem` (`64px`) | Tablet section vertical padding |
| `--space-20` | `5rem` (`80px`) | Desktop section vertical padding |
| `--space-24` | `6rem` (`96px`) | Hero / major full-bleed band breathing room |

**Rule:** Never use half-steps (`6px`, `10px`, `14px`, `18px`, `22px`, `26px`, `28px`, `34px`). More vertical space above headings than below them.

---

## 5. Typography Scale (Hebrew + Latin Matched)

Loaded via Google Fonts with `display=swap`:
- **Display (`--font-display`)**: `'Rubik', system-ui, sans-serif` — weights `500, 600, 700, 800` (full Hebrew + Latin rounded warmth).
- **Body (`--font-body`)**: `'Assistant', system-ui, sans-serif` — weights `400, 500, 600, 700` (full Hebrew + Latin clean readability).
- **Script Accent (`--font-script`)**: `'Caveat', 'Rubik', cursive` — weights `600, 700` (**Latin only**; when `lang="he"`, Hebrew uses `Rubik` weight `600` italic-free warm tagline styling so mixed fallback never breaks glyph rhythm).

All font sizes use `rem` / fluid `clamp()` (with `max <= 2.5 * min` for WCAG 1.4.4 200% zoom compliance). Unitless line-heights. Minimum running size `12px` (`0.75rem`) for metadata/scoreboard labels only; body prose stays `16px–18px`; form inputs are always **`max(1rem, 1em)`** to prevent iOS auto-zoom.

| Token | Value | Line-Height | Tracking | Usage |
|---|---|---|---|---|
| `--text-xs` | `0.75rem` (`12px`) | `1.33` | `0.02em` | Scoreboard unit labels, captions, chip metadata |
| `--text-sm` | `0.875rem` (`14px`) | `1.43` | `0` | Navigation links, buttons, table meta, form hints |
| `--text-base` | `1rem` (`16px`) | `1.6` | `0` | Primary body copy, inputs, table rows |
| `--text-lg` | `1.125rem` (`18px`) | `1.55` | `0` | Lead paragraphs, prominent card body |
| `--text-xl` | `1.25rem` (`20px`) | `1.35` | `-0.01em` | Card titles, dialog subtitles |
| `--text-2xl` | `clamp(1.375rem, 1.15rem + 0.9vw, 1.75rem)` | `1.25` | `-0.015em` | Section subheadings (`h3`), script taglines |
| `--text-3xl` | `clamp(1.75rem, 1.35rem + 1.8vw, 2.5rem)` | `1.15` | `-0.02em` | Section headings (`h2`) |
| `--text-hero` | `clamp(2.25rem, 1.65rem + 3vw, 4.25rem)` | `1.06` | `-0.03em` | Page `h1` hero headline (never > `6rem`) |

**Text Rules:**
- `text-wrap: balance` strictly on short headings (`h1, h2, h3`) and `th` — never on `*`.
- `text-wrap: pretty` on body `p` and `li`.
- Running prose capped at `max-inline-size: 65ch`.
- Tabular numerals (`font-variant-numeric: tabular-nums`) on all prices (`₪`), hours, countdown digits, and estimators.
- **`GO.Land` brand lock**: Always wrapped in `.brand-lock` (`direction: ltr; unicode-bidi: isolate; display: inline-block; font-family: var(--font-display); font-weight: 800;`). Exact casing: `GO.Land`.

---

## 6. Border Radius, Hairlines, Elevation & Z-Index

### Border Radius Scale (4px-aligned)
- `--radius-xs`: `4px` — tiny progress bar segments, scoreboard ticks
- `--radius-sm`: `8px` — chips, inline focus outlines, table badges
- `--radius-md`: `12px` — form inputs, interactive tiles, secondary buttons
- `--radius-lg`: `16px` — cards, tonal panels, dropdowns, popovers
- `--radius-xl`: `20px` — large feature cards, photo frames, drawers
- `--radius-2xl`: `24px` — hero preview frames, modal dialogs, full-width banners
- `--radius-pill`: `9999px` — primary CTAs, floating header pill, segmented controls, filter chips

### Elevation Tiers (Declare Once — Never Border + Wide Shadow Together)
- `--elev-0`: `none` — Flat M3 tonal bands (`canvas` / `container` / `container-high`) with optional `1px` hairline.
- `--elev-1`: `0 4px 16px -4px rgba(28, 23, 19, 0.14), 0 1px 4px -1px rgba(28, 23, 19, 0.08)` — Floating header pill, sticky controls, popovers, dropdowns.
- `--elev-2`: `0 16px 40px -12px rgba(28, 23, 19, 0.30), 0 4px 12px -4px rgba(28, 23, 19, 0.14)` — Lightbox, navigation drawer, detail dialog, toast, floating WhatsApp button.

### Z-Index Layers
- `--z-base`: `0` — Standard flow content
- `--z-sticky`: `20` — Sticky table headers / local sub-bars
- `--z-header`: `40` — Floating detached header pill & mobile thumb-zone bar & floating WhatsApp FAB
- `--z-overlay`: `50` — Popovers, command palette, kebab menu
- `--z-modal`: `60` — Native `<dialog>` top layer (drawer, lightbox, detail modal)
- `--z-toast`: `70` — Non-blocking toast region

---

## 7. Responsive Breakpoints, Grid, Whitespace & Thumb Zone

- **Mobile (`< 640px`, reference `390px`)**: Single-column vertical stack, `16px` (`--space-4`) inline gutters, full-width primary CTAs (`min-block-size: 48px`), sticky **bottom thumb-zone bar** (4 equal slots: Call · WhatsApp · Book · Menu, padded with `env(safe-area-inset-bottom)`), `scroll-padding-bottom` set to clear the bar (WCAG 2.4.11).
- **Tablet (`640px – 1023px`)**: `24px`–`32px` gutters, 2-column balanced grids, container-query card adaptations (`@container`).
- **Desktop (`>= 1024px` / `xl: 1280px`, reference `1280px`)**: Centered `max-inline-size: 1280px` (`80rem`) content container inside **full-bleed** alternating tonal bands (no outer card-inside-a-card frame!). 12-column asymmetric **bento grid** and **zigzag** 50/50 split sections. Desktop floating pill navigation displays primary links + More kebab menu + Quick Search (`⌘K`) + Pause Motion toggle + Language switcher (`EN` / `עב`).
- **Touch targets**: Minimum `44px` (`--target-min`) on all interactive controls (`button`, `a` in nav/toolbars, `input`, `select`, checkbox `<label>`). `48px` (`--target-primary`) on mobile CTAs & thumb bar.
- **Media aspect ratio**: All 6 real venue photos are `2000×1116` (`aspect-ratio: 2000 / 1116`) to prevent CLS; hero photo uses `fetchPriority="high"`, below-the-fold images use `loading="lazy" decoding="async"`.
- **Horizontal overflow**: Never mask bugs with `overflow-x: hidden` on `html`/`body`. Fix wide children with `min-inline-size: 0`, `flex-wrap: wrap`, and labeled horizontal scroll regions where tabular/carousel scroll is intentional.

---

## 8. RTL / LTR Mirroring Rules (Hebrew Primary)

- **Default document state**: `<html lang="he" dir="rtl">` (Hebrew primary; toggle switches cleanly to `<html lang="en" dir="ltr">`).
- **CSS Logical Properties only** for directional spacing, alignment, borders, and positioning: `margin-inline-start/end`, `padding-inline-start/end`, `inset-inline-start/end`, `border-inline-start/end`, `text-align: start/end`.
- **Directional icons**: Mirror navigation arrows (`ArrowLeft` / `ArrowRight`, `ChevronLeft` / `ChevronRight`) using `rtl:-scale-x-100`. Keep symmetrical/universal icons (phone, clock, check, search, pin) unmirrored.
- **LTR-locked islands**: `<Brand />` (`GO.Land`), phone numbers (`+972-58-497-6543`), email addresses (`alan@go-land.co.il`), and countdown scoreboard digit row (`DAYS / HRS / MIN` or Hebrew equivalents in numeric order) use `dir="ltr"`.
- **Scroll progress rail & marquee**: Progress rail scales from `inline-start` (`transform-origin: right center` in RTL, `left center` in LTR). Marquee pauses on hover/focus and reverses naturally in RTL.
- **Forms & Drawers**: Mobile bottom sheet opens upward on both directions; desktop detail drawer slides in from `inline-end` (left in RTL, right in LTR).

---

## 9. Motion Tokens & Choreography

Every animation passes the `animate` gate: named purpose, compositor properties (`transform`, `opacity`, `clip-path`), **zero `ease-in` on UI**, **zero `scale(0)`**, **zero `transition: all`**, hover transforms gated with `@media (hover: hover) and (pointer: fine)`.

| Token | Value | Usage |
|---|---|---|
| `--ease-out` | `cubic-bezier(0.23, 1, 0.32, 1)` | Entrances, reveals, hover lifts, route crossfades |
| `--ease-in-out` | `cubic-bezier(0.77, 0, 0.175, 1)` | On-screen morphs & angle crossfades |
| `--ease-drawer` | `cubic-bezier(0.32, 0.72, 0, 1)` | Mobile sheet & side drawer |
| `--dur-press` | `120ms` | Button tap feedback (`scale(0.97)`) |
| `--dur-fast` | `160ms` | Tooltips, chips, color shifts |
| `--dur-ui` | `240ms` | Tabs, dropdowns, route fade |
| `--dur-panel` | `360ms` | Drawers, dialogs, accordions |
| `--dur-ambient` | `32s` | Continuous venue photo marquee (pausable) |
| Spring (UI) | `{ stiffness: 420, damping: 34 }` | Shared-element active nav pill & segmented tab indicator |
| Spring (Playful) | `{ stiffness: 320, damping: 24 }` | Bowling punch card stamp pop & saved-heart bounce |

**Mandatory Motion Controls:**
1. `@media (prefers-reduced-motion: reduce)` switches spatial motion/parallax/marquee to calm instant/opacity states while preserving final visibility (`opacity: 1`).
2. Visible **Pause Motion / Play Motion** toggle button in the header — **accessible on both mobile AND desktop** (WCAG 2.2.2) — freezes ambient marquee, hero zoom drift, parallax, lantern cones, pointer hints, and pulsing accents immediately, persisted in `localStorage`.

### Creative & Interactive Motion Modules (All Token-Aligned)
- **`StatsStrip`** — Animated lodge numeric ribbon (`10` Lanes · `24` Laser Players · `6` VR Players · `17+` Modes · `30%` IDF) with scroll-triggered spring count-up and timber ruler ticks.
- **`ScrollytellingStage`** — Sticky split-screen scroll-choreographed floor explorer with continuous `useScroll` / `useTransform` clip-path curtain wipes, depth parallax layers, rotating lodge elevation compass, and direct chapter jump pills (adapts cleanly to a spring-animated tabbed view on mobile).
- **`InteractiveVenueMap`** — Interactive SVG architectural lodge blueprint covering all 5 venue zones with click/hover/keyboard lantern cones, **Time-of-Day Ambience Switcher** (`Afternoon` / `Saturday Night` / `League Night`), and live iris-revealed preview card using the real venue photography.
- **`VenueLensSlider`** — Draggable + keyboard `role="slider"` dual-perspective photo comparator comparing Laser Tag Old West Street ↔ Upper Balcony and Bowling Lodge ↔ Party Mezzanine.
- **`InteractiveBowlingLane`** — Direct pointer click/drag-to-aim trajectory on the honey-oak SVG lane, spring pin-scatter physics, wood-spark impact burst, strike lane impulse, and live 10-frame scoreboard sheet.
- **`PointerHint`** — Optional fine-pointer spring-tracked floating context pill (`Drag` / `Explore` / `Inspect`) inside interactive media stages; never hides OS cursor and disables automatically under touch, reduced motion, or Pause Motion.

---

## 10. Business Rules & Copy Constraints (Non-Negotiable)

- **Name**: Always `GO.Land` (Latin LTR inside Hebrew too). Never "Go Land", "GoLand", or "GO LAND".
- **Tagline**: `Where Golanis Get Together` / `איפה הגולנים נפגשים`.
- **Location**: Delek Mall, Katzrin, Golan Heights.
- **VR rule**: Describe shared virtual gameplay, missions, and game modes ONLY. Never describe players standing beside each other in the same physical room. Never claim GO.Land is the only VR arena in the Golan or Upper Galilee.
- **Kashrut & Shabbat**: Glatt kosher meat kitchen certified by Moatza Datit Golan. Closed Shabbat & chagim.
- **Accessibility placeholder**: Keep `[ACCESSIBILITY COORDINATOR CONTACT]` visible verbatim on the Accessibility page.
- **Exact pricing, hours, packages, and food menu**: Stored solely in `src/data/*.ts` and never duplicated inconsistently across components.
- **Forms**: Target `alan@go-land.co.il` (clearly marked demo/ready-to-connect submission state); online booking link uses Wix Bookings placeholder URL from `src/data/siteConfig.ts`.

---

## 11. Visual & Technical QA Checklist

Before shipping to `main` and `gh-pages`:
1. `tsc -b && vite build` passes cleanly with zero errors.
2. Static audit confirms: zero hardcoded old neon colors (`#38BDF8`, `#A855F7`), zero forbidden VR phrases, `GO.Land` casing exact everywhere, `[ACCESSIBILITY COORDINATOR CONTACT]` present, default `lang="he"` + `dir="rtl"`.
3. Token audit confirms no scattered arbitrary `[px]` radii, font sizes, or heights in components/pages.
4. Browser QA verifies both **Mobile (`390px`)** and **Desktop (`1280px`)**, in **both Hebrew RTL (default) and English LTR**:
   - Alignment, generous whitespace, clear visual hierarchy
   - All 6 real venue photos load cleanly with crisp framing (`aspect-[2000/1116]`), no distortion
   - Contrast ≥4.5:1 on body/buttons/labels, ≥3:1 on borders/focus rings
   - Pause Motion toggle visible on mobile & desktop and actually stops marquee/ambient motion
   - Navigation drawer, Command Palette (`⌘K`), Lightbox, Party Stepper, Visit Estimator, Food/Prices tabs, and Contact Combobox work via click and keyboard (`Tab`, `Esc`, `Arrow` keys)
   - No horizontal overflow at `390px` or `1280px`
   - Zero console errors or failed network requests.
