# AtlasFront

AtlasFront is a reusable **Next.js starter framework** for premium service-business websites. It layers opinionated architecture, semantic theming, and TypeScript-first content so new client projects start fast without becoming one-off chaos.

## Current status

**Sprint 002 — complete.** Core marketing routes (`/about`, `/services`, `/services/[slug]`, `/gallery`, `/faq`, `/contact`), shared UI primitives (`Button`, `Card`, `Badge`), per-route metadata via `buildPageMetadata`, and a UI-only contact form (no backend). Sprint 001 foundation unchanged in spirit: no CMS, admin, auth, database, ecommerce, MDX, or `next-themes`.

## Stack

- [Next.js](https://nextjs.org/) 16 (App Router, `src/` directory)
- React 19
- TypeScript (strict)
- Tailwind CSS v4 (`@tailwindcss/postcss`)
- pnpm

## Install

```bash
pnpm install
```

Copy environment defaults:

```bash
cp .env.example .env.local
```

Set `NEXT_PUBLIC_SITE_URL` to your deployed origin in production so metadata and Open Graph URLs resolve correctly.

## Scripts

| Command          | Purpose                          |
| ---------------- | -------------------------------- |
| `pnpm dev`       | Local development server         |
| `pnpm lint`      | ESLint (Next core-web-vitals)    |
| `pnpm typecheck` | `tsc --noEmit`                   |
| `pnpm build`     | Production build                 |
| `pnpm format`    | Prettier write (optional polish) |

## Routes (Sprint 002)

| Path                     | Notes                                                |
| ------------------------ | ---------------------------------------------------- |
| `/`                      | Starter homepage (Sprint 001 sections)               |
| `/about`                 | About content + CTA                                  |
| `/services`              | Service grid from `getServices()`                    |
| `/services/[slug]`       | Static params from content; invalid slug → `notFound()` |
| `/gallery`               | Static grid; placeholder image areas + optional category badges |
| `/faq`                   | Native `<details>` / `<summary>` disclosures         |
| `/contact`               | Config + content + **UI-only** form (client `preventDefault`) |

## High-level structure

- `src/app` — routes (`layout`, `page`, `not-found`, marketing pages)
- `src/components/layout` — shared layout chrome
- `src/components/sections` — cross-feature homepage sections
- `src/components/ui` — minimal shared primitives (added when reused)
- `src/components/contact` — contact form shell (client where needed)
- `src/config` — typed site, navigation, theme, SEO, and feature flags
- `src/content` — **single source of truth** for authored placeholder content
- `src/features/<name>/{data,types}` — thin helpers and feature types (helpers read `src/content` only)
- `src/lib` — shared utilities (`cn`, `metadata` helpers including `getCanonicalUrl`)
- `src/styles` — `globals.css` (semantic CSS variables + Tailwind `@theme` wiring)
- `src/types` — small shared types (`NavItem`, `FeatureFlags`, etc.)
- `docs/` — architecture, design system, workflows

See `docs/architecture.md` for rules (sections vs features, theme ownership, no broad barrels).

## Sprint status

| Sprint  | Focus                                                                 |
| ------- | --------------------------------------------------------------------- |
| **001** | Foundation, tokens, config/content skeleton, docs                     |
| **002** | GitHub sync, marketing routes, shared primitives, route metadata       |
| **003+**| Testimonials/team pages, legal/MDX, SEO module, form backend, etc.   |

## Contributing / handoff

Use the sprint brief plus `docs/engineering-workflow.md` for scope and verification. Prefer small, explicit imports—no repository-wide barrel files.
