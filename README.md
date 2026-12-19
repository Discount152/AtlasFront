# AtlasFront

AtlasFront is a **modular Next.js website framework** for premium client websites — a config-driven marketing site with a reusable component library, prebuilt page sections, homepage **recipes**, and self-contained **feature modules** (services, team, testimonials, gallery, FAQ, contact). It is designed to be **forked per client** and customized through configuration and content.

> **Scope:** This repo is the **framework only**. The self-service builder/platform (auth, visual editor, publishing, database, signed-in app) lives in a separate product, **Daymark** — see "Relationship to Daymark" below.

## Quick start

```bash
pnpm install
cp .env.example .env   # set NEXT_PUBLIC_SITE_URL (defaults to http://localhost:3000)
pnpm dev               # http://localhost:3000
```

No database or auth is required — AtlasFront is a static/SSG-friendly marketing framework.

## Stack

- [Next.js](https://nextjs.org/) 16 (App Router, `src/`) + React 19 + React Compiler
- TypeScript (strict)
- Tailwind CSS v4
- Vitest
- pnpm

## Scripts

| Command          | Purpose                                   |
| ---------------- | ----------------------------------------- |
| `pnpm dev`       | Dev server (port 3000)                    |
| `pnpm build`     | Production build                          |
| `pnpm start`     | Serve production build                    |
| `pnpm lint`      | ESLint                                    |
| `pnpm typecheck` | `tsc --noEmit`                            |
| `pnpm test`      | Vitest (`--passWithNoTests`)              |
| `pnpm format`    | Prettier                                  |

## Project layout

- `src/app` — marketing routes (`/`, `about`, `services`, `team`, `testimonials`, `gallery`, `faq`, `contact`, legal) + `sitemap`/`robots`
- `src/components` — `ui/` primitives, `sections/`, `layout/` (header/footer), `recipes/` (homepage templates)
- `src/features` — self-contained modules: `services`, `team`, `testimonials`, `gallery`, `faq`, `contact`
- `src/config` — `site.config`, `navigation.config`, `footer.config` (the customization surface)
- `src/content` — content data consumed by features/sections
- `src/lib` — `cn` (class merge), `metadata` (SEO helpers)
- `src/styles` — `globals.css` (Tailwind + design tokens)

## Customizing for a client

The intended model is **fork → configure → deliver**:

1. Edit `src/config/*` (name, navigation, footer, business details).
2. Replace content in `src/content/*` and choose a homepage recipe in `src/components/recipes/`.
3. Adjust design tokens in `src/styles/globals.css`.

See [`docs/client-fork-procedure.md`](docs/client-fork-procedure.md) and [`docs/customization-map.md`](docs/customization-map.md).

## Documentation

- [`docs/architecture.md`](docs/architecture.md) — framework architecture
- [`docs/core-api.md`](docs/core-api.md) / [`docs/core-boundary.md`](docs/core-boundary.md) — stable surface and boundaries
- [`docs/design-system.md`](docs/design-system.md) — tokens, components, conventions
- [`docs/development-standards.md`](docs/development-standards.md) — coding standards
- [`docs/client-fork-procedure.md`](docs/client-fork-procedure.md) — per-client fork workflow

### Releases and versioning

Current framework release: **`0.12.0-alpha.0`** (portfolio `MediaHeroSection` / `EditorialMediaMosaic` customer-site sections; `#hosting-handoff` 390px overflow fix). Annotated tag **`atlasfront-v0.12.0-alpha.0`** points at boundary commit **`a154730`**; `package.json` and changelog release-cut metadata on `main` may be one commit ahead (`6b87c4e`).

- [`CHANGELOG.md`](CHANGELOG.md) — notable changes per release
- [`docs/versioning-policy.md`](docs/versioning-policy.md) — how AtlasFront releases are numbered and tagged
- [`docs/releases/atlasfront-release-ledger.md`](docs/releases/atlasfront-release-ledger.md) — release buckets + verification
- [`docs/releases/atlasfront-commit-inventory.md`](docs/releases/atlasfront-commit-inventory.md) — every commit classified

## Relationship to Daymark

AtlasFront previously also contained a self-service platform/builder. That product was split out into its own repository, **Daymark**, which depends on AtlasFront as its framework layer (dependency direction: **Daymark → AtlasFront**, never the reverse). Builder, editor, publishing, auth, and database concerns now live in Daymark.


## Development Workflow
Built and maintained by **Bronson Murray** ([Bronson Murray](https://github.com/Discount152)) using AI-accelerated engineering workflows (**Cursor, Claude, ChatGPT, Codex, Gemini**) paired with human-led system architecture, automated testing (Vitest), and release management.


> Note: the `docs/` folder is being curated down to framework-only topics; platform/builder history now belongs to Daymark. The pre-split framework snapshot is preserved at git tag `framework-era-final`.
