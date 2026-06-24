# Start Here — AtlasFront

**First document** to read when opening AtlasFront — for developers and contributors.

AtlasFront is a **modular Next.js website framework** for premium client websites: a config-driven marketing site with a reusable component library, prebuilt sections, homepage **recipes**, and self-contained **feature modules**. The intended model is **fork → configure → deliver** per client.

> **Scope:** framework only. The self-service builder/platform (auth, visual editor, publishing, database) was split into a separate product, **Daymark**, which depends on AtlasFront. Builder/platform docs moved with it.

---

## What AtlasFront is

| Fact | Detail |
| ---- | ------ |
| **Type** | Reusable website framework (no auth, no database) |
| **Stack** | Next.js 16 (App Router) · React 19 · Tailwind CSS v4 · TypeScript · Vitest · pnpm |
| **Dev URL** | http://localhost:3000 |
| **Customization surface** | `src/config/*`, `src/content/*`, `src/styles/globals.css`, recipe choice |
| **Delivery model** | Fork per client, configure, deploy |
| **Pre-split snapshot** | git tag `framework-era-final` |

---

## Routes (marketing)

`/`, `/about`, `/services` (+ `/services/[slug]`), `/team`, `/testimonials`, `/gallery`, `/faq`, `/contact`, `/privacy`, `/terms`, plus `/sitemap.xml` and `/robots.txt`. `POST /api/contact` is a provider stub.

---

## Start here by task

### Understanding the framework
- [`architecture.md`](architecture.md) — structure and layers
- [`core-api.md`](core-api.md) · [`core-boundary.md`](core-boundary.md) — stable surface and customization boundary
- [`design-system.md`](design-system.md) — tokens, components, conventions
- [`development-standards.md`](development-standards.md) — coding standards

### Building/customizing a client site
- [`client-fork-procedure.md`](client-fork-procedure.md) — fork workflow
- [`customization-map.md`](customization-map.md) · [`public-usage-matrix.md`](public-usage-matrix.md) — safe customization zones
- [`client-homepage-recipes.md`](client-homepage-recipes.md) · [`homepage-recipe-adoption-guide.md`](homepage-recipe-adoption-guide.md) — homepage recipes
- [`content-architecture.md`](content-architecture.md) — content patterns

### Feature modules
- [`feature-module-contract.md`](feature-module-contract.md) · [`module-governance.md`](module-governance.md)
- Modules: services, team, testimonials, gallery, faq, contact

### Client delivery workflow
- [`client-delivery-workflow-index.md`](client-delivery-workflow-index.md) — canonical ordered path
- [`business-workflow.md`](business-workflow.md) — delivery pipeline phases

### Visual presets / product-marketing system
- [`product-marketing-visual-system.md`](product-marketing-visual-system.md) — active preset opt-in + reusable homepage sections for Daymark
- [`visual-preset-strategy.md`](visual-preset-strategy.md) — preset strategy; `daymarkProductMarketing` is the first **active** preset
- [`manual-visual-preset-adoption.md`](manual-visual-preset-adoption.md) — manual token adoption for client forks

### Cutting a release / versioning
- Current release: **`0.12.0-alpha.0`** — portfolio `MediaHeroSection` / `EditorialMediaMosaic`; `#hosting-handoff` 390px overflow fix. Tag **`atlasfront-v0.12.0-alpha.0`** → boundary **`a154730`**; release-cut metadata on `main` may be one commit ahead.
- [`versioning-policy.md`](versioning-policy.md) — scheme, buckets vs tags, future workflow
- [`../CHANGELOG.md`](../CHANGELOG.md) — update under `Unreleased` as you work
- [`releases/atlasfront-release-ledger.md`](releases/atlasfront-release-ledger.md) · [`releases/atlasfront-commit-inventory.md`](releases/atlasfront-commit-inventory.md)
- `framework-era-final` (annotated, `e433858`) is the historical anchor — do not remove

### Full index
- [`documentation-map.md`](documentation-map.md) — complete framework doc catalog

---

## Verify

```bash
pnpm lint && pnpm typecheck && pnpm test && pnpm build
```

> Daymark (the platform product built on AtlasFront) lives in its own repository.
