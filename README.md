# AtlasFront

AtlasFront is a reusable **Next.js starter framework** for premium service-business websites. It layers opinionated architecture, semantic theming, and TypeScript-first content so new client projects start fast without becoming one-off chaos.

## Current status

**Sprint 008 — complete.** First client-site **dry run** (Northstar Auto Detail), **template readiness audit**, and **starter readiness checklist**—validates manual reuse without a second app or generator. Conclusion: **yes, with minor manual edits** and documented caveats (contact 501 stub, legal placeholders, gallery assets).

**Sprint 007 — shipped earlier:** client setup guide, customization map, framework vs starter docs.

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

Set `NEXT_PUBLIC_SITE_URL` to your deployed origin in production so metadata, Open Graph, **`/sitemap.xml`**, and **`/robots.txt`** resolve to the same absolute public base.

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
| `/contact`         | Config + `getContactPageContent()` + `ContactForm` → **`POST /api/contact` stub** (501 until delivery exists) |
| `/testimonials`    | `getTestimonials()` + page copy in `testimonials.content.ts` (pages) |
| `/team`            | `getTeamMembers()` + page copy in `team.content.ts` (pages)          |
| `/privacy`         | `privacy.content.ts` (placeholder legal, not counsel-approved)       |
| `/terms`           | `terms.content.ts` (placeholder legal, not counsel-approved)         |
| `/sitemap.xml`     | Generated from `src/app/sitemap.ts` + `getServices()` slugs            |
| `/robots.txt`      | `src/app/robots.ts` — allow all; points crawlers at sitemap URL        |

## High-level structure

- `src/app` — all marketing + legal routes
- `src/components/layout` — header, footer, **`Container`**, **`Section`**
- `src/components/sections` — homepage sections, `PageHeroSection`, `MarketingCtaSection`
- `src/components/ui` — `Button`, `Card`, `Badge`, **`Label`**, **`Input`**, **`Textarea`**, **`FormMessage`**
- `src/config` — site, navigation, footer links, theme, SEO, features
- `src/content` — **single source of truth** (pages vs feature folders: see `docs/content-architecture.md`)
- `src/features/<name>/{components,data,types}` — feature UI when needed, thin data getters, types
- `src/lib` — `cn`, `buildPageMetadata`, `getCanonicalUrl`
- `src/styles` — semantic tokens + Tailwind `@theme`
- `docs/` — architecture, workflows, roadmap, QA, **client setup & customization guides**

See `docs/architecture.md` for placement rules and non-goals.

## Using AtlasFront for a client site

AtlasFront is a **manual starter**—fork or clone this repo, then replace demo content and config. There is **no project generator** yet.

| Doc | Purpose |
| --- | ------- |
| [`docs/client-site-setup.md`](docs/client-site-setup.md) | Step-by-step manual setup checklist |
| [`docs/customization-map.md`](docs/customization-map.md) | What file to edit for each need |
| [`docs/framework-vs-starter.md`](docs/framework-vs-starter.md) | Framework code vs demo/starter content |
| [`docs/qa-checklist.md`](docs/qa-checklist.md) | Pre-handoff verification |
| [`docs/project-direction.md`](docs/project-direction.md) | Strategic roadmap (Phases 1–4) |
| [`docs/template-readiness-audit.md`](docs/template-readiness-audit.md) | Honest starter template assessment |
| [`docs/starter-readiness-checklist.md`](docs/starter-readiness-checklist.md) | Pre-fork / pre-release sign-off |
| [`docs/dry-runs/first-client-site-dry-run.md`](docs/dry-runs/first-client-site-dry-run.md) | Hypothetical client reuse simulation |

**Client-specific work** usually lives in `src/content/`, `src/config/`, and `public/`. **Framework improvements** live in `src/components/`, `src/features/`, `src/lib/`, and `src/styles/`.

## Project Direction

AtlasFront is currently focused on becoming a clean, modular, reusable website framework/library for modern business websites.

The long-term roadmap is:

1. Build the foundation.
2. Make it repeatable.
3. Add maintenance systems.
4. Add AI-assisted automation.

See [`docs/project-direction.md`](docs/project-direction.md).

## Sprint status

| Sprint   | Focus                                                            |
| -------- | ---------------------------------------------------------------- |
| **001**  | Foundation, tokens, config/content skeleton, docs                |
| **002**  | GitHub sync, core marketing routes, primitives, metadata         |
| **003**  | Testimonials, team, legal placeholders, nav/footer, arch cleanup |
| **004**  | Contact API stub, sitemap + robots, QA checklist, URL consistency docs |
| **004B** | Canonical project direction roadmap (`docs/project-direction.md`) |
| **005**  | Design system polish — layout primitives, section reuse, token audit |
| **006**  | Form primitives, typography conventions, responsive + a11y polish |
| **007**  | Client setup guides, customization map, framework vs starter docs |
| **008**  | Dry run, template readiness audit, starter checklist |
| **009+** | Deployment runbook, contact delivery (future), gallery assets, etc. |

## Contributing / handoff

Use the sprint brief plus `docs/engineering-workflow.md` for scope and verification. Prefer small, explicit imports—no repository-wide barrel files.
