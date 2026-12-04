# Products Architecture — Portfolio + Multi-Product Umbrella Platform

This repository combines **Ali Haider's Engineering Portfolio** with an extensible **Multi-Product Software Umbrella** so standalone software applications can be launched, marketed, indexed by search engines, and maintained under one unified domain.

---

## 1. Workspace Directory Map

```text
Portfolio/
├── DESIGN_SYSTEM.md                  # Visual language, typography caps & slider specs
├── PRODUCTS_ARCHITECTURE.md          # This guide — umbrella structure & product onboarding
├── SEO_BLUEPRINT.md                  # Metadata, sitemap, robots, JSON-LD & backlink rules
├── Landing Page/                     # Main Next.js 16 + Tailwind v4 Portfolio & Umbrella Hub
│   ├── next.config.ts                # Clean URL rewrites for /products/<slug>
│   ├── scripts/sync-products.mjs     # Syncs static product builds from ../Products/
│   ├── public/
│   │   ├── images/products/          # 16:9 hero showcase visuals for slider & OG cards
│   │   └── products/
│   │       └── ppt-remote-and-mouse/ # Synced production static site served at /products/ppt-remote-and-mouse
│   └── src/
│       ├── data/products.ts          # SINGLE SOURCE OF TRUTH for all software products
│       ├── lib/site.ts               # Base domain & URL helpers (NEXT_PUBLIC_SITE_URL)
│       ├── lib/structured-data.ts    # Person, WebSite, ItemList, SoftwareApplication, BreadcrumbList JSON-LD
│       ├── components/
│       │   ├── Navbar.tsx            # Umbrella header with desktop dropdown & mobile accordion
│       │   ├── ProductsShowcaseSection.tsx  # Auto-sliding hero showcase on landing page
│       │   └── Footer.tsx            # Multi-column SEO internal backlink footer
│       └── app/
│           ├── page.tsx              # Main Portfolio + Products Showcase Landing Page (/)
│           ├── products/page.tsx     # Dedicated Products Directory Hub (/products)
│           ├── sitemap.ts            # Auto-generated /sitemap.xml
│           └── robots.ts             # Auto-generated /robots.txt
└── Products/                         # Standalone source folders for each software product
    └── PPT_Remote_and_Mouse Web/     # Source for PPT Remote & Mouse (HTML/CSS/JS + GitHub Releases updater)
```

---

## 2. Live URL Routing Architecture

| Route | Purpose | Rendered By |
|---|---|---|
| `/` | Main Portfolio + Products Hero Showcase Slider | `src/app/page.tsx` |
| `/products` | Complete Software Products Catalog & Hub | `src/app/products/page.tsx` |
| `/products/ppt-remote-and-mouse` | Full Dedicated Landing Page for **PPT Remote & Mouse** | `src/app/products/[slug]/route.ts` (statically prerendered from `public/products/<slug>/index.html`) |
| `/sitemap.xml` | Dynamic XML Sitemap covering `/` + `/products` + all registered products | `src/app/sitemap.ts` |
| `/robots.txt` | Crawler instructions pointing bots to `/sitemap.xml` | `src/app/robots.ts` |

> **Important Navigation Rule**: Links from Next.js pages to static rewritten product pages (`/products/<slug>`) use native `<a href={product.href}>` tags rather than Next.js `<Link>` so the browser transitions cleanly into the standalone product app without triggering an RSC payload fetch.

---

## 3. How to Add a New Product (5-Step Onboarding Checklist)

Follow these 5 steps whenever you launch a new software product under this umbrella:

### Step 1 — Create the Product Source Folder
Create a folder inside `Products/`, for example:
`Products/My_New_Product Web/`

Include:
- Complete SEO `<head>` tags (canonical URL, Open Graph, Twitter Card, `SoftwareApplication` + `BreadcrumbList` JSON-LD — see `SEO_BLUEPRINT.md`).
- Top `.umbrella-bar` breadcrumb linking back to `/` (Ali Haider) and `/products` (All Products).
- Footer links back to `/` and `/products`.

### Step 2 — Add the 16:9 Hero Showcase Image
Generate or export a clean studio hero visual following `DESIGN_SYSTEM.md` and save it to:
- `Landing Page/public/images/products/<slug>-hero.jpg`
- `Products/<Product Folder>/assets/og-preview.jpg`

### Step 3 — Register the Product in `src/data/products.ts`
Add one object to the `softwareProducts` array in `Landing Page/src/data/products.ts`:

```ts
{
  slug: "my-new-product",
  name: "My New Product",
  shortName: "Short Display Name",
  tagline: "Concise 6–10 word value proposition",
  summary: "Two clear sentences explaining what it solves and how it works.",
  category: "Desktop Utility",
  version: "v1.0.0",
  status: "live",
  platforms: ["Windows 10 / 11", "Web"],
  connectivity: ["Offline Ready"],
  heroImage: "/images/products/my-new-product-hero.jpg",
  heroImageAlt: "Descriptive SEO alt text for My New Product",
  logo: "/products/my-new-product/assets/logo.png",
  accentColor: "#3b82f6",
  href: "/products/my-new-product",
  sourceFolder: "Products/My_New_Product Web",
  githubReleasesUrl: "https://github.com/ranaaalihaider/<repo>/releases",
  price: "0",
  priceCurrency: "USD",
  highlights: [
    "Key capability 1",
    "Key capability 2",
    "Key capability 3",
    "Key capability 4",
  ],
  lastUpdated: "2026-12-04",
  seo: {
    title: "My New Product — Tagline",
    description: "140–160 char meta description.",
    keywords: ["My New Product", "Primary keyword", "Ali Haider"],
    operatingSystem: "Windows 10, Windows 11",
    applicationCategory: "UtilitiesApplication",
  },
}
```

Adding this entry **automatically** updates:
1. Header `Products` dropdown (desktop + mobile) and badge count
2. Main Landing Page `Products` Hero Slider (auto-adds a new slide!)
3. `/products` catalog page
4. `/sitemap.xml`
5. Footer backlinks & JSON-LD `ItemList` / `SoftwareApplication` graph

### Step 4 — Sync Static Product Files
1. Add the folder mapping to `PRODUCT_SYNC_MAP` in `Landing Page/scripts/sync-products.mjs`.
2. Run:
   ```bash
   cd "Landing Page"
   npm run sync-products
   ```
   `Landing Page/src/app/products/[slug]/route.ts` automatically prerenders `/products/<slug>` for every live product in `src/data/products.ts` — no `next.config.ts` rewrite needed!

*(Alternatively, if the new product is built directly in Next.js/React, simply create `Landing Page/src/app/products/<slug>/page.tsx` and skip Step 4!)*

### Step 5 — Verify Build & Links
Run:
```bash
cd "Landing Page"
npm run build
```
Verify:
- `/` shows the new product in the Header dropdown, Hero Slider, and Footer.
- Clicking the hero slide opens `/products/<slug>` with zero 404 assets.
- `/sitemap.xml` lists `https://<domain>/products/<slug>`.
- The product page's breadcrumb & footer navigate cleanly back to `/` and `/products`.
