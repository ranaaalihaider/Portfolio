# Design System — Ali Haider Portfolio & Product Studio

This document defines the visual language, typography scale, spacing discipline, and component standards for the **Portfolio + Multi-Product Umbrella Platform**. Every new section and every newly added software product must follow these terms so the site looks intentionally crafted and never feels generic or AI-generated.

---

## 1. Visual Philosophy (Anti-Generic / Modern Craft)

1. **Restraint Over Spectacle**: Prefer deep slate surfaces, crisp `1px` hairline borders, high-contrast typography, and real product photography over loud neon gradients, heavy glow blobs, or floating decorative clutter.
2. **Disciplined Typography (No Oversized Text)**:
   - Never use `5rem+` shouting hero headlines.
   - Maintain a tight, editorial typographic scale across mobile, tablet, and desktop.
3. **Asymmetric Editorial Layouts**:
   - Product showcase cards use a **7 / 5 split** on desktop (hero visual on the left, structured details & action bar on the right) and stack cleanly on mobile.
4. **Authentic Visuals**:
   - Every software product must have a dedicated **16:9 studio-grade hero image** showing real device/interface framing in matching dark-slate lighting (no stock clip-art, no garbled AI text).
5. **Product Autonomy With Shared Cohesion**:
   - Individual product landing pages (e.g., `/products/ppt-remote-and-mouse`) may maintain their own Light/Dark theme and brand accent (e.g., Teal `#00897b` / `#14b8a6`), connected back to the main portfolio via the slim `.umbrella-bar` breadcrumb strip.

---

## 2. Color & Surface Tokens

| Token | Value | Usage |
|---|---|---|
| `--background` | `#020617` | Primary canvas background |
| `--card` | `#0f172a` | Elevated cards, dropdowns, slider containers |
| `--border` | `#1e293b` | `1px` structural hairline borders |
| `--foreground` | `#f8fafc` | Primary headings and body emphasis |
| `--muted-foreground` | `#94a3b8` | Secondary descriptions, metadata, captions |
| `--primary` | `#3b82f6` | Primary brand actions, active indicators |
| Product Accent (PPT Remote) | `#14b8a6` (Dark) / `#00897b` (Light) | Product badges, checkmarks, laser highlight |
| Status Live | `#10b981` (`emerald-400/500`) | Live release pills & availability dot |

### Surface Rules
- Use `border border-border` (`1px solid #1e293b`) to separate layers instead of thick drop shadows.
- Glass overlays on top of product photography use `bg-[#0b1120]/85 backdrop-blur-md border border-white/10`.

---

## 3. Typography Scale (Strict Non-Oversized Caps)

Font family: `Inter` (`--font-inter`), `antialiased`, `tabular-nums` for counters and version numbers.

| Role | Mobile | Tablet (`sm`/`md`) | Desktop (`lg`) | Weight & Tracking |
|---|---|---|---|---|
| Eyebrow / Kicker | `11px`–`12px` | `12px` | `12px` | `font-semibold uppercase tracking-[0.16em]` |
| Page H1 (Hero) | `30px` (`text-3xl`) | `36px` (`text-4xl`) | `44px` (`lg:text-[2.75rem]`) | `font-bold tracking-tight leading-[1.15]` |
| Section H2 | `24px` (`text-2xl`) | `30px` (`text-3xl`) | `30px` (`text-3xl`) | `font-semibold tracking-tight` |
| Product Card H3 | `20px` (`text-xl`) | `24px` (`text-2xl`) | `24px` (`text-2xl`) | `font-semibold tracking-tight` |
| Body Copy | `14px` (`text-sm`) | `15px`–`16px` (`text-base`) | `15px`–`16px` (`text-base`) | `leading-relaxed text-muted-foreground` |
| Micro Badges / Meta | `11px` | `11px`–`12px` | `12px` | `font-medium` |

**Hard Limits**:
- Hero `<h1>` must never exceed `48px` (`3rem`).
- Section `<h2>` must never exceed `32px` (`2rem`).
- Keep descriptions to **2–3 concise sentences** per product card.

---

## 4. Product Hero Slider Specification

Component: `Landing Page/src/components/ProductsShowcaseSection.tsx`

### Layout & Behavior
- **Desktop (`lg`)**: 12-column grid — `lg:col-span-7` clickable hero media + `lg:col-span-5` structured summary, 4 concise highlights, platform pills, and CTAs.
- **Mobile (`< lg`)**: Full-width `16:10` clickable hero image stacked cleanly above product summary and touch-friendly buttons.
- **Interaction**:
  - Clicking anywhere on the hero visual navigates directly to the product's dedicated landing page (`product.href`).
  - Auto-advances every `6.5s`, pausing automatically on mouse hover, keyboard focus, or `prefers-reduced-motion`.
  - Supports **touch swipe** (mobile), **Left/Right keyboard arrows**, **Prev/Next buttons**, and **segmented pagination indicators**.

### Art Direction for Future Product Hero Images
When adding a new product, save a **16:9 JPEG/WebP** hero visual to:
`Landing Page/public/images/products/<slug>-hero.jpg`

Prompt / shooting guidelines:
- Deep dark-slate studio background (`#080d18`–`#0f172a`) with subtle directional lighting.
- Realistic device framing (laptop, desktop monitor, phone, or clean browser frame) showing abstract/clean UI geometry with zero garbled text.
- Subtle brand accent highlight matching `product.accentColor`.
- Balanced negative space around edges so corner badges never overlap key subject areas.
- Target file size under `650 KB` (`1200×675` or `1600×900`) for fast LCP.

---

## 5. Responsive Breakpoints & Mobile Rules

| Breakpoint | Behavior |
|---|---|
| `< 640px` (Mobile) | Single-column layout, compact `64px` sticky header with quick `Products` pill + drawer accordion, swipeable slider, zero horizontal overflow (`overflow-x-hidden`). |
| `640px – 1023px` (Tablet) | 2-column grids where appropriate; slider remains stacked for comfortable visual framing. |
| `>= 1024px` (Desktop) | Full desktop navbar with interactive `Products` dropdown menu, 12-column hero & slider split, 3-column multi-link footer. |

### Accessibility Baseline
- Exactly one semantic `<main>` landmark per page.
- Full keyboard support (`Escape` closes menus, `ArrowLeft`/`ArrowRight` navigates slider, visible `focus-visible` rings).
- Descriptive `alt` text on every product hero and logo image.
- Minimum `40px` interactive touch target heights on mobile buttons.
