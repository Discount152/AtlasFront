# AtlasFront

AtlasFront is a reusable **Next.js starter framework** for premium service-business websites. It layers opinionated architecture, semantic theming, and TypeScript-first content so new client projects start fast without becoming one-off chaos.

## Current status

**Sprint 001 — complete.** Foundation only: App Router app, Tailwind v4 semantic tokens, config and content skeletons, feature data helpers, starter homepage, documentation. No CMS, admin, auth, database, or ecommerce.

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

## High-level structure

- `src/app` — routes (`layout`, `page`, `not-found`)
- `src/components/layout` — shared layout chrome
- `src/components/sections` — cross-feature marketing sections
- `src/config` — typed site, navigation, theme, SEO, and feature flags
- `src/content` — **single source of truth** for authored placeholder content
- `src/features/<name>/{data,types}` — thin helpers and feature types (helpers read `src/content` only)
- `src/lib` — shared utilities (`cn`, metadata helpers)
- `src/styles` — `globals.css` (semantic CSS variables + Tailwind `@theme` wiring)
- `src/types` — small shared types (`NavItem`, `FeatureFlags`, etc.)
- `docs/` — architecture, design system, workflows

See `docs/architecture.md` for rules (sections vs features, theme ownership, no broad barrels in Sprint 001).

## Sprint status

| Sprint   | Focus                                     |
| -------- | ----------------------------------------- |
| **001**  | Foundation, tokens, config/content, docs  |
| **002+** | Real routes, modules, MDX/legal as needed |

## Contributing / handoff

Use the sprint brief plus `docs/engineering-workflow.md` for scope and verification. Prefer small, explicit imports—no repository-wide barrel files in Sprint 001.
