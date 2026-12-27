---
name: dotSAT7
description: Production-grade AI engineering, interactive prototyping, and governed automation design system for dark web surfaces and light client documents.
colors:
  neural-purple: "#9333ea"
  neural-purple-bright: "#a855f7"
  signal-cyan: "#22d3ee"
  print-cyan: "#0891b2"
  power-orange: "#f97316"
  power-orange-bright: "#fb923c"
  print-orange: "#ea580c"
  deep-obsidian: "#0b1120"
  band-slate: "#0e1528"
  surface-slate: "#11192c"
  elevated-slate: "#172136"
  footer-void: "#070b14"
  ink-light: "#f8fafc"
  ink-secondary: "#cbd5e1"
  ink-muted: "#94a3b8"
  ink-obsidian: "#090d16"
  document-paper: "#ffffff"
  document-ink: "#0f172a"
  status-emerald: "#34d399"
  status-amber: "#fcd34d"
  status-coral: "#f87171"
typography:
  display:
    fontFamily: "Outfit, system-ui, -apple-system, sans-serif"
    fontSize: "3.75rem"
    fontWeight: 800
    lineHeight: 1.08
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Outfit, system-ui, -apple-system, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Outfit, system-ui, -apple-system, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "-0.02em"
  body:
    fontFamily: "\"DM Sans\", system-ui, -apple-system, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: "0em"
  body-lg:
    fontFamily: "\"DM Sans\", system-ui, -apple-system, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: "0em"
  label:
    fontFamily: "\"DM Sans\", system-ui, -apple-system, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "0.06em"
  mono:
    fontFamily: "\"JetBrains Mono\", ui-monospace, monospace"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "0em"
rounded:
  control: "8px"
  card: "14px"
  panel: "16px"
  pill: "9999px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  section-y: "96px"
components:
  button-primary:
    backgroundColor: "{colors.neural-purple}"
    textColor: "{colors.ink-light}"
    rounded: "{rounded.control}"
    padding: "14px 28px"
  button-primary-hover:
    backgroundColor: "{colors.neural-purple-bright}"
  button-secondary:
    backgroundColor: "{colors.surface-slate}"
    textColor: "{colors.ink-light}"
    rounded: "{rounded.control}"
    padding: "14px 28px"
  button-secondary-hover:
    backgroundColor: "{colors.elevated-slate}"
  surface-card:
    backgroundColor: "{colors.surface-slate}"
    textColor: "{colors.ink-light}"
    rounded: "{rounded.card}"
    padding: "28px"
  glass-panel:
    backgroundColor: "{colors.surface-slate}"
    textColor: "{colors.ink-light}"
    rounded: "{rounded.panel}"
    padding: "32px"
  power-dot:
    backgroundColor: "{colors.power-orange}"
    textColor: "{colors.ink-obsidian}"
    rounded: "{rounded.pill}"
    size: "48px"
  language-pill-active:
    backgroundColor: "{colors.neural-purple}"
    textColor: "{colors.ink-light}"
    rounded: "{rounded.pill}"
    padding: "4px 10px"
  input-field:
    backgroundColor: "{colors.deep-obsidian}"
    textColor: "{colors.ink-light}"
    rounded: "{rounded.control}"
    padding: "10px 16px"
---

# Design System: dotSAT7

## Overview

**Creative North Star: "The Orbital Control Room"**

dotSAT7's visual language reflects an engineering studio that treats AI as reliable production infrastructure rather than theatrical hype. Imagine an orbital telemetry station built for clarity under pressure: deep obsidian surfaces recede quietly, crisp 1px borders delineate every module, cyan marks live signals and interactive cues, neural purple drives primary commitment actions, and electric orange anchors the brand's signature **Power of 7** principles.

Every visual decision serves legibility, trust, and decision speed across two real-world environments: dark web interfaces (`dotsat7.com` and interactive architecture proofs) and light client-facing documents (PDF proposals, Word, Google Docs, and print). We deliberately reject generic AI-template clichés — no gradient-filled headlines, no colored neon text-shadow halos, no decorative pixel grids or film-grain SVG overlays, and no nested cards competing for attention.

**Key Characteristics:**
- Dark-first web engineering surfaces paired with a high-contrast light ink palette dedicated to white-paper proposals and documents.
- Tonal layering and crisp 1px hairline borders instead of heavy chromatic glows or decorative glassmorphism.
- Geometric display clarity (`Outfit`) paired with neutral readable body copy (`DM Sans`) and tabular telemetry numerals (`JetBrains Mono`).
- Orbital 3D/vector brand identity (`dotsat⁷`) anchored by a geodesic neural globe and 7 orange satellites.

## Colors

A disciplined dark-space palette where color signals function — action (purple), data/signal (cyan), principle/identity (orange) — paired with darkened high-contrast equivalents for white documents and print.

### Primary
- **Neural Purple** (`#9333ea`): Primary conversion actions (Discovery Call buttons, active language pills, active route underlines, text selection).
- **Neural Purple Bright** (`#a855f7`): Hover states for primary buttons, active card hover border tint (`rgba(168, 85, 247, 0.45)`), and forecast series accents.

### Secondary
- **Signal Cyan** (`#22d3ee`): Dark-UI signal color for the `dot` wordmark prefix, keyboard `:focus-visible` outlines, checkmarks, telemetry highlights, and historical chart series.
- **Print Cyan** (`#0891b2`): Darkened cyan reserved exclusively for light backgrounds (Word, Google Docs, PDF proposals, light Brand Kit lockups) so legibility stays strong on white paper.

### Tertiary
- **Power Orange** (`#f97316`) & **Power Orange Bright** (`#fb923c`): Reserved for the exponent `7`, the 7 orbiting satellites, and the `.power-dot` principle badges. Always paired with **Ink Obsidian** (`#090d16`) text inside filled orange badges (7.6:1 WCAG AAA contrast).
- **Print Orange** (`#ea580c`): Deeper orange anchor used in light-background vector logos and print documents.

### Neutral
- **Deep Obsidian** (`#0b1120`): Primary page canvas and input interior background (`color-scheme: dark`, `<meta name="theme-color">`).
- **Band Slate** (`#0e1528`): Alternating section band background to separate major narrative chapters cleanly without heavy dividers.
- **Surface Slate** (`#11192c`): Standard card and panel fill (used at 72%–82% opacity over dark bands).
- **Elevated Slate** (`#172136`): Hover fill for interactive cards and open FAQ accordions.
- **Footer Void** (`#070b14`): Grounding footer canvas.
- **Ink Light** (`#f8fafc`): Solid primary headings and primary button text (never gradient-clipped).
- **Ink Secondary** (`#cbd5e1`): Long-form body copy and supporting descriptions.
- **Ink Muted** (`#94a3b8`): Metadata labels, captions, secondary footnotes, and chart axis ticks.
- **Ink Obsidian** (`#090d16`): High-contrast dark numeral ink inside orange `.power-dot` badges.
- **Document Paper** (`#ffffff`) & **Document Ink** (`#0f172a`): Canonical surface and primary wordmark/body ink for Google Docs, Word, and white PDF proposals.

### Semantic Status
- **Status Emerald** (`#34d399`): Verified step completion, positive ROI savings, low-risk metrics, and good-fit indicators.
- **Status Amber** (`#fcd34d`): Telemetry warnings, loading/in-flight adapter logs.
- **Status Coral** (`#f87171`): Problem callouts and high-urgency risk icons.

### Named Rules

**The Signal-Not-Slop Rule.** Purple, cyan, and orange carry distinct roles (action, signal, identity) and are never blended into rainbow heading gradients or zero-offset colored glows.

**The Dual-Surface Ink Rule.** Never place bright dark-mode cyan (`#22d3ee`) or white wordmarks onto white documents; switch to Print Cyan (`#0891b2`), Document Ink (`#0f172a`), and Print Orange (`#ea580c`) via the `brand/*-light` assets.

## Typography

**Display Font:** `Outfit` (weights 500–800, geometric, tight `-0.025em` tracking, `text-wrap: balance`) gives headlines and the `dotsat⁷` wordmark engineered precision without feeling rigid.
**Body Font:** `DM Sans` (weights 400–700, `1.65` line-height, `text-wrap: pretty`) delivers effortless scanning in both English and Portuguese across marketing pages and proposals.
**Telemetry / Code Font:** `JetBrains Mono` (weight 400–500) is reserved strictly for real execution logs, latency/cost readouts, HEX swatches, and API snippets — never as decorative "tech costume" for prose.

### Hierarchy
- **Display** (`Outfit`, 800, `3.75rem` / `60px` desktop, `2.25rem`–`3rem` mobile, line-height `1.08`, tracking `-0.025em`): Page hero `<h1>` only. Solid white (`#f8fafc`), never gradient-clipped.
- **Headline** (`Outfit`, 700, `2.25rem` / `36px`–`40px`, line-height `1.15`, tracking `-0.025em`): Major section `<h2>` headers with generous top breathing room.
- **Title** (`Outfit`, 700, `1.125rem`–`1.25rem` / `18px`–`20px`, line-height `1.3`, tracking `-0.02em`): Card `<h3>` titles, engagement phases, and principle headings.
- **Body Large** (`DM Sans`, 400, `1.125rem`–`1.25rem` / `18px`–`20px`, line-height `1.65`, measure `65ch` max): Hero subtitles and section lead paragraphs.
- **Body** (`DM Sans`, 400, `0.875rem`–`1rem` / `14px`–`16px`, line-height `1.65`): Card descriptions, FAQ answers, and legal copy.
- **Label** (`DM Sans`, 600, `0.75rem` / `12px`, uppercase, tracking `0.06em`): Metadata field headers (`Problem`, `Architecture Pattern`, KPI labels). Never stacked as decorative kickers above main section headings.
- **Mono / Tabular Data** (`JetBrains Mono` or `.tabular-nums`, `0.8125rem` / `13px`, `font-variant-numeric: tabular-nums`): ROI figures, step counters (`01`–`05`), latency (`1277ms`), costs (`$0.04`), and HEX codes.

### Named Rules

**The Earned Monospace Rule.** Monospace and tabular numerals appear only on numbers, telemetry logs, code identifiers, and color tokens; narrative headings and buttons stay in `Outfit` and `DM Sans`.

## Layout

- **Max Container Width:** `1280px` (`max-w-7xl`), centered with responsive horizontal gutters (`16px` mobile, `24px` tablet, `32px` desktop). Narrow reading/calculator sections constrain to `896px` (`max-w-4xl`) or `768px` (`max-w-3xl`).
- **Grid Structure:** 12-column desktop grid for asymmetric splits (Hero `7/5`, Intro `5/7`, Brand Palette `7/5`, Chatbot `4/8`), 5-column horizontal sequence for the Demo-First process, 4-column grid for Interactive Proofs, and 2-column grid for The Power of 7 and Engagement Phases.
- **Breakpoints:** Standard Tailwind responsive breakpoints — `sm` (`640px`), `md` (`768px`), `lg` (`1024px`), `xl` (`1280px`).
- **Section Rhythm:** Major sections alternate between **Deep Obsidian** (`#0b1120`) and **Band Slate** (`#0e1528`), separated by subtle `1px` borders (`rgba(30, 41, 59, 0.7)`) and `96px` (`py-24`) vertical padding (`64px`–`80px` on tool/demo views).
- **Anchor & Fixed Header Offset:** Fixed `64px` top navigation bar paired with `scroll-margin-top: 5.5rem` (`88px`) on all `[id]` targets so anchor links never tuck under the header. Footer carries `96px` bottom padding (`pb-24`) to clear floating utility controls cleanly.

## Elevation & Depth

dotSAT7 relies on **tonal layering + crisp `1px` hairline borders + subtle neutral shadows**. Depth communicates hierarchy quietly without glowing neon outlines.

- **Layer 0 (Canvas):** `#0b1120` / `#0e1528` alternating page bands.
- **Layer 1 (Cards):** `rgba(17, 25, 44, 0.72)` fill with `1px solid rgba(148, 163, 184, 0.14)` border. Hover shifts fill to `rgba(23, 33, 54, 0.88)`, lifts `-4px`, and warms border to `rgba(168, 85, 247, 0.45)`.
- **Layer 2 (Interactive Panels & Modals):** `.glass-panel` uses `rgba(17, 25, 44, 0.82)` with `backdrop-filter: blur(16px)`, `1px solid rgba(148, 163, 184, 0.14)`, and a single neutral drop shadow.
- **Layer 3 (Fixed Chrome & Overlays):** Top navigation bar (`rgba(11, 17, 32, 0.88)` + `blur(12px)`) and modal backdrops (`rgba(2, 6, 23, 0.80)` + `blur(4px)`).

### Shadow Vocabulary
- **Panel Elevation:** `0 18px 40px -24px rgba(0, 0, 0, 0.75)` — neutral dark grounding shadow for `.glass-panel` containers (ROI Calculator, ERP Simulator, Architecture Modals).
- **Badge Elevation:** `0 8px 18px -6px rgba(0, 0, 0, 0.55)` — grounded dark shadow under `.power-dot` circular principle numbers.
- **Primary CTA Depth:** `0 10px 25px -10px rgba(59, 7, 100, 0.5)` — restrained deep-shadow lift under primary Discovery Call buttons (never a zero-offset neon halo).

### Named Rules

**The Neutral Depth Rule.** Declare elevation cleanly once with a `1px` border and a directional dark shadow — zero-offset colored glows (`box-shadow: 0 0 20px ...`) and decorative background blobs are forbidden.

## Shapes

- **Controls & Inputs (`8px` radius):** Buttons, `<input>`, `<select>`, and `<textarea>` controls use crisp, technical `8px` corners (`rounded-lg`).
- **Cards & Accordions (`14px` radius):** `.surface-card`, `.principle-card`, and `details.faq-item` use `14px` corners (`0.875rem`) for balanced approachability without soft bubbly bloat.
- **Feature Panels & Modals (`16px` radius):** `.glass-panel` workspaces and media frames use `16px` corners (`rounded-2xl`).
- **Pills & Badges (`9999px` full radius):** Language switcher controls (`EN | PT`), tech stack chips, `.power-dot` principle badges (`48×48px`), and the floating back-to-top / Typebot launcher buttons.
- **Brand Mark Geometry:** Continuous lowercase `dotsat` on one baseline (`dot` cyan, `sat` unified bold ExtraBold) with superscript Black `7`, paired with a 3D-projected geodesic icosahedron wireframe and a tilted continuous orbital ring carrying 7 satellites.

## Components

### Primary Button
Direct, commitment-driven action control reserved for booking a Discovery Call or executing a primary simulation.
- **Anatomy:** `8px` radius, `14px 28px` padding, **Neural Purple** (`#9333ea`) fill, **Ink Light** (`#f8fafc`) SemiBold (`600`) text, optional leading `16px` Lucide icon.
- **States:** Hover shifts to `#a855f7`; `:focus-visible` renders a `2px` **Signal Cyan** (`#22d3ee`) ring with `2px` offset; disabled reduces contrast cleanly during async simulation runs.

### Secondary Button
Low-friction exploration control for navigating to Interactive Proofs, ProtoVision, or sending email requirements.
- **Anatomy:** `8px` radius, `14px 28px` padding, **Surface Slate** (`#11192c`) fill, `1px solid #334155` border, **Ink Light** (`#f8fafc`) SemiBold text.
- **States:** Hover transitions background to **Elevated Slate** (`#172136`) and border to `#64748b`; `:focus-visible` shows `2px` cyan ring.

### Surface Card & Holo Card
Modular content container for Services, Interactive Proofs, Engagement Phases, and Brand Kit previews — never nested inside another card.
- **Anatomy:** `14px` radius, `24px`–`28px` padding, `rgba(17, 25, 44, 0.72)` fill, `1px solid rgba(148, 163, 184, 0.14)` border. Optional `.holo-card` adds a subtle directional border sheen that strengthens on hover.
- **States:** Hover translates `-4px` on Y (`cubic-bezier(0.22, 1, 0.36, 1)`, `280ms`), brightens fill to `rgba(23, 33, 54, 0.88)`, and tints border to `rgba(168, 85, 247, 0.45)`.

### Glass Panel
Interactive workspace surface used for the ROI Calculator, ERP Orchestration Simulator, NLP Classifier, RAG Chat, Forecast Dashboard, and Architecture Modals.
- **Anatomy:** `16px` radius, `24px`–`32px` padding, `rgba(17, 25, 44, 0.82)` fill with `blur(16px)`, `1px` subtle border, Panel Elevation shadow. Internal subdivisions use crisp `1px` border dividers rather than nested cards.

### Power of 7 Badge & Principle Card (Signature Component)
The visual anchor of dotSAT7's founding philosophy.
- **Anatomy:** `.principle-card` (`14px` radius, `28px` padding) containing a `48×48px` circular `.power-dot` filled with `linear-gradient(135deg, #fb923c, #f97316)` and **Ink Obsidian** (`#090d16`) ExtraBold numerals (`1`–`7`).
- **States:** Hover lifts card `-3px`, shifts border to `rgba(249, 115, 22, 0.42)`, and scales `.power-dot` to `1.06`.

### Language Switcher Pill
Compact bilingual toggle (`EN | PT`) persisted in `localStorage` and synchronized with `<html lang="en|pt-BR">`.
- **Anatomy:** Full-pill track (`#0f172a` with `1px solid rgba(51, 65, 85, 0.8)`), two `<button>` controls with `aria-pressed` and `aria-label`. Active pill uses `#9333ea` fill with `#ffffff` text; inactive uses `#94a3b8` text.

### Form Inputs & Native Selects
High-legibility dark controls built for Windows and macOS dark mode parity.
- **Anatomy:** `8px` radius, `10px 16px` padding, `#0b1120` background, `1px solid #334155` border, `#f8fafc` text, `#64748b` placeholder (`≥4.5:1` for input text). Explicit `background-color: #11192c; color: #f8fafc;` on `<select>` and `<option>`.
- **States:** `:focus-visible` applies `2px solid #22d3ee` outline with `2px` offset; every control pairs with an explicit `<label for>`.

### FAQ Accordion (`details.faq-item`)
Native zero-JS disclosure component for B2B objection handling.
- **Anatomy:** `14px` radius, `24px` padding, `#11192c` at 68% opacity, rotating `chevron-down` icon (`220ms ease`).
- **States:** `[open]` elevates fill to `rgba(23, 33, 54, 0.82)` and tints border to `rgba(168, 85, 247, 0.42)`.

### Orbital Brand Mark (`dotsat⁷`)
Dual-delivery brand mark: interactive Three.js neural globe + 7 orbiting satellites (`js/logo3d.js`) on the web, matched identically by font-independent outlined vector SVGs and high-resolution transparent PNGs in `brand/` for proposals, Word, Google Docs, and social profiles.

## Do's and Don'ts

### Do:
- **Do** use solid **Ink Light** (`#f8fafc`) for headings on dark surfaces and **Document Ink** (`#0f172a`) on white proposal/document surfaces.
- **Do** pair **Ink Obsidian** (`#090d16`) text inside **Power Orange** (`#f97316` / `#fb923c`) badges to maintain WCAG AAA contrast (`7.6:1`).
- **Do** use `brand/dotsat7-*-light.png` or `.svg` for Word, Google Docs, and white PDFs, and `brand/dotsat7-*-dark.*` for dark slides and web banners.
- **Do** keep `"s"` and `"at"` visually unified in lowercase ExtraBold inside the `dotsat⁷` wordmark.
- **Do** declare explicit `width`/`height` on images, serve `.webp` via `<picture>` with `.png` fallback, and compile Tailwind statically into `css/tailwind.min.css`.
- **Do** respect `@media (prefers-reduced-motion: reduce)` by halting Three.js orbital loops, neural canvas animation, and CSS transitions.
- **Do** pair every interactive action with a visible `:focus-visible` cyan ring (`#22d3ee`), explicit `<label>` or `aria-label`, and `aria-live="polite"` on dynamic simulation outputs.

### Don't:
- **Don't** apply `bg-clip-text` gradient fills to headings, metrics, or body text.
- **Don't** add zero-offset colored glows (`box-shadow: 0 0 20px rgba(168, 85, 247, ...)`), decorative SVG grain (`feTurbulence`), pulsing status dots, or floating neon blobs.
- **Don't** nest bordered cards inside other bordered cards; use crisp `1px` horizontal or vertical dividers inside `.glass-panel` workspaces.
- **Don't** stack uppercase eyebrow/kicker labels above every section heading.
- **Don't** use `transition: all` — list explicit compositor-friendly properties (`transform`, `border-color`, `background-color`, `opacity`).
- **Don't** ship relative asset paths to Typebot's `customIconSrc` (always resolve absolute URLs via `new URL(..., window.location.href).href`).
- **Don't** reintroduce `cdn.tailwindcss.com` in production HTML pages.
