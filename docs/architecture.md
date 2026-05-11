# Architecture

AtlasFront is a **modular, feature-shaped** Next.js starter in a **single repo**. Sprint 001 establishes the skeleton only: no monorepo, no plugin runtime, and no optional product modules wired beyond placeholders.

## Folder purposes

| Area                           | Role                                                                                                                                 |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ |
| `src/app`                      | App Router routes and route-local concerns                                                                                           |
| `src/components/ui`            | **Planned, not created in Sprint 001.** Add when the first real shared primitive (Button, Card, Badge) ships so folders stay honest. |
| `src/components/layout`        | Reusable layout primitives (header, footer shells)                                                                                   |
| `src/components/sections`      | Reusable cross-feature marketing sections                                                                                            |
| `src/features/<feature>/data`  | Thin getters that read `src/content` (future CMS adapters swap internals here)                                                       |
| `src/features/<feature>/types` | Feature-specific contracts                                                                                                           |
| `src/config`                   | Site, navigation, theme notes, SEO defaults, feature toggles                                                                         |
| `src/content`                  | **Authoritative authored content** (copy, structured placeholders)                                                                   |
| `src/lib`                      | Cross-cutting utilities (`cn`, metadata helpers)                                                                                     |
| `src/styles`                   | Global CSS, semantic CSS variables, Tailwind `@theme` token bridge                                                                   |
| `src/types`                    | Truly shared types only—avoid a junk drawer                                                                                          |

## Single-repo strategy

Everything lives in one package today. Folder boundaries are **monorepo-friendly** (clear feature edges, no cyclic imports) so packages or workspaces can be extracted later without renaming concepts.

## Module / plugin-friendly future

Features communicate through **config + content + data helpers**, not through a dynamic plugin loader. Optional modules (booking, commerce, admin) should remain opt-in layers that do not bloat Core.

## Section vs feature components

- `components/ui/` — tiny generic primitives (created only when needed).
- `components/layout/` — layout primitives shared across routes.
- `components/sections/` — marketing sections that can appear on multiple pages.
- `features/<feature>/components/` — UI tied to one business feature (add when the feature ships; Sprint 001 may omit this folder entirely).
- `app/<route>/_components/` — one-off page compositions (future).

Examples: `ServiceCard` → `features/services/components/`; `HeroSection` → `components/sections/`.

## Content source of truth

All authored demo/site content lives in **`src/content/`**. Feature `data/` helpers **only read** from `src/content/**`. Never duplicate authored copy under `src/features/*/data/`.

## Theme ownership

Theme infrastructure is **Core**, not a business feature:

- Tokens live in `src/styles/globals.css` (CSS variables + `@media (prefers-color-scheme: dark)`).
- `src/config/theme.config.ts` holds non-visual defaults/notes (e.g., toggle not implemented).
- There is **no** `src/features/theme/` folder.

## SEO / metadata

Sprint 001 keeps SEO in **`src/config/seo.config.ts`** and **`src/lib/metadata.ts`**. A `features/seo` folder is deferred until SEO grows real shared components beyond basic metadata helpers.

## Barrel exports

**No broad barrel files in Sprint 001.** Prefer explicit imports to prevent cycles and unclear dependency direction. Small feature-boundary barrels may appear later when the graph is stable.
