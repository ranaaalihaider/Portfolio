# Design System — Ali Haider Portfolio & Software Products (Light)

Synced from Google Stitch Project `14409297149460512182` (**Ali Haider — Portfolio & Products Design System**).

This design system powers the personal developer portfolio and multi-product umbrella platform (`https://www.alihaider.site`) in a refined **Editorial Light Minimalism with Kinetic Accents** architectural style.

---

## 1. Visual Principles

- **Crisp Porcelain Surfaces**: Alternate `#FFFFFF` (`surface`) and `#F8FAFC` (`surface-container-low`) across sections, with `#F3F6FC` (`surface-container`) and soft tonal accents (`#EEF4FF`, `#ECFAFF`, `#F1F2FF`) for cards and navigation.
- **No Visual Clutter**: Never use `backdrop-blur`, frosted glassmorphism, neon glow blobs, or gradient text (`bg-clip-text`).
- **Distinct Product vs. Project Structures**:
  - **My Products**: Interactive horizontal product showcase slider (7/5 split) with platform chips, `Live` badges, direct landing page CTA, and bottom Quick Product Switcher Strip.
  - **Featured Projects**: Category-filterable 3-column case-study grid with preview images, mono tech stack tags, Screenshots modal, GitHub, and Live Demo links.
- **Purposeful Kinetic Motion**: Smooth `transform` and `opacity` reveals (`cubic-bezier(0.22, 1, 0.36, 1)`) and subtle dashed SVG orbit rings behind the hero portrait, always honoring `prefers-reduced-motion`.

---

## 2. Color Tokens

| Token | Value | Role |
|---|---|---|
| `primary` | `#1D4ED8` | Primary Cobalt Blue CTAs, active tabs, brand badge |
| `on-primary` | `#FFFFFF` | Text on primary surfaces |
| `primary-container` | `#DBEAFE` | Soft blue pills & secondary icon containers |
| `on-primary-container` | `#1E3A8A` | Ink inside `primary-container` |
| `secondary` | `#0369A1` | Ocean Cyan metadata labels, dates, button hover |
| `surface` | `#FFFFFF` | Primary page canvas & alternating sections |
| `on-surface` | `#0F172A` | Primary Deep Slate headings and text |
| `surface-container-low` | `#F8FAFC` | Alternating porcelain sections & tag backgrounds |
| `surface-container` | `#F3F6FC` | Elevated cards, header bar, footer, slider frame |
| `card-blue` / `card-cyan` / `card-indigo` | `#EEF4FF` / `#ECFAFF` / `#F1F2FF` | Tinted profile, service, and ecosystem accent cards |
| `on-surface-variant` | `#475569` | Secondary descriptions & muted metadata |
| `outline` / `outline-variant` | `#CBD5E1` / `#E2E8F0` | `1px` crisp structural borders & dividers |
| `success` / `success-container` | `#047857` / `#D1FAE5` | Live release status badges |

---

## 3. Typography Pairing

Loaded via `next/font/google` in `src/app/layout.tsx`:

| Role | Font Family | Desktop Scale | Mobile Scale |
|---|---|---|---|
| Display Hero H1 | `Wix Madefor Display` | `52px / 60px` (`-1px`, `700`) | `32px / 38px` (`-0.5px`, `700`) |
| Section Headline H2 | `Wix Madefor Display` | `36px / 44px` (`-0.5px`, `600`) | `26px / 32px` (`-0.25px`, `600`) |
| Card Title H3 | `Wix Madefor Display` | `20px–24px` (`600`) | `20px` (`600`) |
| Body Copy & Buttons | `Instrument Sans` | `15px–17px` (`400` / `500`) | `14px–15px` (`400` / `500`) |
| Mono Labels, Dates & Stack Tags | `Spline Sans Mono` | `12px / 16px` (`500`) | `12px / 16px` (`500`) |

---

## 4. Layout, Shapes & Spacing

- **Container**: `max-w-7xl` (`1280px`) with `px-6 lg:px-8` horizontal margin and `py-12 lg:py-20` vertical section rhythm.
- **Border Radius**: `12px` (`rounded-xl`) on cards & slider frames, `8px` (`rounded-lg`) on buttons & icon boxes, `6px` (`rounded-md`) on mono chips, `9999px` (`rounded-full`) on filter/status pills.
- **Product Hero Artwork**: Always use real product interface captures (`16:10` / `16:9` in `public/images/products/<slug>-hero.png`) displayed with `object-contain` so no device frames clip across viewports.
