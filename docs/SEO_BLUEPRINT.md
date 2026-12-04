# SEO Blueprint — Crawling, Metadata, Structured Data & Backlinks

This blueprint documents every SEO mechanism implemented across the **Ali Haider Portfolio & Multi-Product Umbrella Platform** and defines mandatory standards for future product launches.

---

## 1. Domain & Canonical Configuration

- All canonical URLs, Open Graph URLs, `sitemap.xml`, `robots.txt`, and JSON-LD `@id` references resolve from a single helper: `Landing Page/src/lib/site.ts`.
- Set your production domain via environment variable in Vercel / hosting settings:
  ```env
  NEXT_PUBLIC_SITE_URL=https://www.alihaider.site
  ```
  *(If deploying under a different domain, update `NEXT_PUBLIC_SITE_URL` and update the `<link rel="canonical">` / JSON-LD base URL in static product HTML files to match.)*

---

## 2. Bot Accessibility & Crawl Infrastructure

### `robots.txt` (`/robots.txt`)
Generated dynamically via `Landing Page/src/app/robots.ts`:
- **Allows** all search & AI bots (`User-agent: *`) across `/`, `/products`, and `/products/*`.
- **Disallows** private/internal paths (`/admin`, `/api/`, `/login`, `/chat`) so crawl budget stays focused on public portfolio and product landing pages.
- Declares `Host` and explicit `Sitemap: <SITE_URL>/sitemap.xml`.

### XML Sitemap (`/sitemap.xml`)
Generated dynamically via `Landing Page/src/app/sitemap.ts`:
- `/` — `priority: 1.0`, `changeFrequency: weekly`
- `/products` — `priority: 0.9`, `changeFrequency: weekly`
- `/products/<slug>` — automatically included for every `live` / `beta` product in `src/data/products.ts` (`priority: 0.9`, `lastModified` from `product.lastUpdated`).

---

## 3. Metadata & Social Card Standards

Every public page MUST define:
1. Unique `<title>` (50–65 characters, brand suffix `| Ali Haider`).
2. Unique `<meta name="description">` (135–160 characters, action-oriented).
3. Self-referencing `<link rel="canonical">`.
4. `<meta name="robots" content="index, follow, max-image-preview:large">`.
5. Complete **Open Graph** tags (`og:type`, `og:title`, `og:description`, `og:url`, `og:site_name`, `og:image`, `og:image:alt`).
6. Complete **Twitter Card** (`twitter:card="summary_large_image"`, `twitter:title`, `twitter:description`, `twitter:image`).

---

## 4. Structured Data Graph (JSON-LD)

All entities are cross-linked via stable `@id` URIs so Google and AI search engines understand the exact umbrella relationship between author, studio website, and software products:

| Page | JSON-LD Schemas Included |
|---|---|
| `/` (Portfolio Home) | `Person` (`#person`), `WebSite` (`#website`), `ItemList` of `SoftwareApplication` |
| `/products` (Products Hub) | `CollectionPage`, `BreadcrumbList`, `ItemList` of `SoftwareApplication` |
| `/products/ppt-remote-and-mouse` | `SoftwareApplication` (linking `author` -> `#person` and `isPartOf` -> `#website`), `BreadcrumbList`, `FAQPage` |

---

## 5. Bidirectional Internal Backlink Architecture

Strong internal linking passes authority between the main portfolio and every standalone product page while keeping visitors one click away from any destination:

```text
          ┌──────────────────────────────────────────┐
          │         Portfolio Home (/)               │
          │  • Header "Products" Dropdown            │
          │  • Hero "Explore Products" CTA           │
          │  • Products Hero Slider (clickable)      │
          │  • Footer "Software Products" Column     │
          └───────────────┬───────────────┬──────────┘
                          │               │
                          ▼               ▼
         ┌────────────────────┐    ┌────────────────────────────────┐
         │  Products Hub      │◄──►│  PPT Remote & Mouse            │
         │  (/products)       │    │  (/products/ppt-remote-and-mouse)│
         │  • Breadcrumb -> / │    │  • Top Umbrella Bar -> / & /products
         │  • Product Cards   │    │  • Footer Links -> / & /products
         │  • Footer Links    │    │  • External -> GitHub Releases │
         └────────────────────┘    └────────────────────────────────┘
```

### External Backlinks Checklist
- Link every GitHub repository README & GitHub Release description back to `https://<domain>/products/<slug>` and `https://<domain>`.
- Link LinkedIn Featured items & GitHub Profile Bio to `https://<domain>` and `https://<domain>/products`.

---

## 6. Quality & Zero-Broken-Links Verification Checklist

Before every production push:
- [ ] Run `npm run sync-products` after editing any folder in `Products/`.
- [ ] Run `npm run build` and verify zero TypeScript, ESLint, or route errors.
- [ ] Confirm HTTP `200` on `/`, `/products`, `/products/ppt-remote-and-mouse`, `/sitemap.xml`, and `/robots.txt`.
- [ ] Confirm all assets inside `/products/<slug>` (CSS, JS, logo, hero image, OG preview) return HTTP `200`.
- [ ] Confirm zero console errors and zero horizontal overflow at `375px` (mobile), `768px` (tablet), and `1440px` (desktop).
- [ ] Submit `/sitemap.xml` in **Google Search Console** and inspect each new `/products/<slug>` URL for indexing.
