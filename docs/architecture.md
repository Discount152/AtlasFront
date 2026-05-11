# Architecture

AtlasFront is a **modular, feature-shaped** Next.js starter in a **single repo**. Sprint 001 established the skeleton; **Sprint 002** adds the first real marketing routes and minimal shared UI—still no monorepo, CMS, or plugin runtime.

## Folder purposes

| Area                           | Role                                                                                                                                 |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ |
| `src/app`                      | App Router routes (home, about, services + `[slug]`, gallery, FAQ, contact, `not-found`)                                            |
| `src/components/ui`            | **Minimal shared primitives** (`Button`, `Card`, `Badge`)—only added because multiple routes reuse them.                            |
| `src/components/layout`        | Reusable layout primitives (header, footer shells)                                                                                   |
| `src/components/sections`      | Reusable cross-feature marketing sections (homepage)                                                                                |
| `src/components/contact`       | Small client `ContactForm` (submit prevented; no API route).                                                                        |
| `src/features/<feature>/data`  | Thin getters that read `src/content` (future CMS adapters swap internals here)                                                       |
| `src/features/<feature>/types` | Feature-specific contracts                                                                                                           |
| `src/config`                   | Site, navigation, theme notes, SEO defaults, feature toggles                                                                         |
| `src/content`                  | **Authoritative authored content** (copy, structured placeholders)                                                                   |
| `src/lib`                      | Cross-cutting utilities (`cn`, metadata helpers, `getCanonicalUrl`)                                                                  |
| `src/styles`                   | Global CSS, semantic CSS variables, Tailwind `@theme` token bridge                                                                   |
| `src/types`                    | Truly shared types only—avoid a junk drawer                                                                                          |

## Single-repo strategy

Everything lives in one package today. Folder boundaries are **monorepo-friendly** (clear feature edges, no cyclic imports) so packages or workspaces can be extracted later without renaming concepts.

## Module / plugin-friendly future

Features communicate through **config + content + data helpers**, not through a dynamic plugin loader. Optional modules (booking, commerce, admin) should remain opt-in layers that do not bloat Core.

## Section vs feature components

- `components/ui/` — tiny generic primitives (create when reused across routes).
- `components/layout/` — layout primitives shared across routes.
- `components/sections/` — marketing sections that can appear on multiple pages.
- `features/<feature>/components/` — UI tied to one business feature (add when a feature needs dedicated UI beyond pages; Sprint 002 still omits this for most features).
- `app/<route>/_components/` — one-off page compositions (future).

Examples: `ServiceCard` → `features/services/components/` (future); `HeroSection` → `components/sections/`.

## Content source of truth

All authored demo/site content lives in **`src/content/`**. Feature `data/` helpers **only read** from `src/content/**`. Never duplicate authored copy under `src/features/*/data/`.

## Theme ownership

Theme infrastructure is **Core**, not a business feature:

- Tokens live in `src/styles/globals.css` (CSS variables + `@media (prefers-color-scheme: dark)`).
- `src/config/theme.config.ts` holds non-visual defaults/notes (e.g., toggle not implemented).
- There is **no** `src/features/theme/` folder.

## SEO / metadata

`src/config/seo.config.ts` and **`src/lib/metadata.ts`** supply defaults. **`buildPageMetadata`** accepts optional `pathname` for per-route **canonical** and **Open Graph** URLs (based on `siteConfig.url` / `NEXT_PUBLIC_SITE_URL`). A `features/seo` folder stays deferred until SEO grows real shared components.

## Barrel exports

**No broad barrel files.** Prefer explicit imports to prevent cycles and unclear dependency direction.

## Sprint 002 routing notes

- **Services:** `generateStaticParams` + `generateMetadata` on `/services/[slug]`; unknown slug calls `notFound()`.
- **Gallery:** static content grid; **no** lightbox or uploads—placeholder blocks with `aria-label` from content.
- **FAQ:** native `<details>` / `<summary>` (server-rendered; no accordion dependency).
- **Contact:** form is **UI-only**; `ContactForm` uses `"use client"` only to `preventDefault` on submit and show a local acknowledgment string.
