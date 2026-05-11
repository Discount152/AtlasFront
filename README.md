# AtlasFront

AtlasFront is a reusable **Next.js starter framework** for premium service-business websites. It layers opinionated architecture, semantic theming, and TypeScript-first content so new client projects start fast without becoming one-off chaos.

## Current status

**Sprint 003 — complete.** Adds `/testimonials`, `/team`, `/privacy`, `/terms` (TypeScript legal placeholders, not MDX), optional shared `PageHeroSection` + `MarketingCtaSection`, footer links via `footer.config.ts`, nav updates, content-type tweaks (`Testimonial.location`, `TeamMember.specialties`), and **architecture cleanup**: `ContactForm` now lives under `src/features/contact/components/`. Services page copy remains split (`src/content/pages/services.content.ts` for page copy only; `src/content/services/services.content.ts` for line items). Contact form stays **UI-only**—no email/API. No new npm dependencies.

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

## Routes

| Path               | Notes                                                                |
| ------------------ | -------------------------------------------------------------------- |
| `/`                | Starter homepage                                                     |
| `/about`           | About content + CTA                                                  |
| `/services`        | Page copy + `getServices()` grid                                     |
| `/services/[slug]` | Static params; invalid slug → `notFound()`                           |
| `/gallery`         | `getGalleryItems()` grid + placeholders                              |
| `/faq`             | `getFaqs()` + native `<details>`                                     |
| `/contact`         | Config + `getContactPageContent()` + **UI-only** `ContactForm`       |
| `/testimonials`    | `getTestimonials()` + page copy in `testimonials.content.ts` (pages) |
| `/team`            | `getTeamMembers()` + page copy in `team.content.ts` (pages)          |
| `/privacy`         | `privacy.content.ts` (placeholder legal, not counsel-approved)       |
| `/terms`           | `terms.content.ts` (placeholder legal, not counsel-approved)         |

## High-level structure

- `src/app` — all marketing + legal routes
- `src/components/layout` — header, footer (footer reads `footer.config.ts`)
- `src/components/sections` — homepage sections, `PageHeroSection`, `MarketingCtaSection`
- `src/components/ui` — `Button`, `Card`, `Badge`
- `src/config` — site, navigation, footer links, theme, SEO, features
- `src/content` — **single source of truth** (pages vs feature folders: see `docs/content-architecture.md`)
- `src/features/<name>/{components,data,types}` — feature UI when needed, thin data getters, types
- `src/lib` — `cn`, `buildPageMetadata`, `getCanonicalUrl`
- `src/styles` — semantic tokens + Tailwind `@theme`
- `docs/` — architecture, workflows, roadmap

See `docs/architecture.md` for placement rules and non-goals.

## Sprint status

| Sprint   | Focus                                                            |
| -------- | ---------------------------------------------------------------- |
| **001**  | Foundation, tokens, config/content skeleton, docs                |
| **002**  | GitHub sync, core marketing routes, primitives, metadata         |
| **003**  | Testimonials, team, legal placeholders, nav/footer, arch cleanup |
| **004+** | Form delivery, analytics, SEO module, MDX/legal hardening, etc.  |

## Contributing / handoff

Use the sprint brief plus `docs/engineering-workflow.md` for scope and verification. Prefer small, explicit imports—no repository-wide barrel files.
