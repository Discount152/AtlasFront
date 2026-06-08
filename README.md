# AtlasFront

AtlasFront is evolving into a **self-service website platform** (“Make it Disney”) for non-technical small businesses, built on a reusable Next.js component foundation. The **framework delivery era** is frozen at git tag **`framework-era-final`**; active development follows [`docs/atlasfront-strategic-platform-direction.md`](docs/atlasfront-strategic-platform-direction.md).

## Start here (docs)

**Preferred entry points** for humans and contributors:

- **[`docs/start-here.md`](docs/start-here.md)** — what AtlasFront is, current status, task routing
- **[`docs/documentation-map.md`](docs/documentation-map.md)** — full doc index by category (active vs evidence vs gated)
- **[`docs/atlasfront-strategic-platform-direction.md`](docs/atlasfront-strategic-platform-direction.md)** — self-service platform direction (active product pivot)

## Current status

**Sprint 190 — complete.** Site slug data model — [`docs/site-slug-data-model-scaffold-report.md`](docs/site-slug-data-model-scaffold-report.md). `Site.slug` + migration + create-time generation; app routes still `siteId`-based; no public routes. **Next recommended:** Sprint 191 — Public Route Scaffold Planning. **Sprint 189 — shipped earlier (planning):** [`docs/public-route-model-planning.md`](docs/public-route-model-planning.md). **Sprint 185 — shipped earlier:** [`docs/owner-published-preview-review-report.md`](docs/owner-published-preview-review-report.md). **Sprint 184 — shipped earlier:** [`docs/owner-published-preview-scaffold-report.md`](docs/owner-published-preview-scaffold-report.md). **Sprint 183 — shipped earlier (planning):** [`docs/owner-published-preview-planning.md`](docs/owner-published-preview-planning.md). **Sprint 182 — shipped earlier:** [`docs/publish-validation-test-harness-report.md`](docs/publish-validation-test-harness-report.md). **Sprint 181 — shipped earlier:** [`docs/publish-api-review-report.md`](docs/publish-api-review-report.md). **Sprint 180A — shipped earlier:** post-audit fix pass (`7015e0e`). **Sprint 180 — shipped earlier:** [`docs/publish-api-scaffold-report.md`](docs/publish-api-scaffold-report.md). **Sprint 179 — shipped earlier (planning):** [`docs/publish-api-architecture-planning.md`](docs/publish-api-architecture-planning.md). **Sprint 178 — shipped earlier:** [`docs/publish-validation-scaffold-report.md`](docs/publish-validation-scaffold-report.md). **Sprint 177 — shipped earlier (planning):** [`docs/publish-validation-architecture-planning.md`](docs/publish-validation-architecture-planning.md). **Sprint 176 — shipped earlier:** PublishedSnapshot data model scaffold — [`docs/published-snapshot-data-model-scaffold-report.md`](docs/published-snapshot-data-model-scaffold-report.md). **Sprint 175 — shipped earlier (planning):** publish architecture — [`docs/publish-architecture-planning.md`](docs/publish-architecture-planning.md). **Sprint 174 — shipped earlier:** editor save + navigation safety review — [`docs/editor-save-navigation-safety-review.md`](docs/editor-save-navigation-safety-review.md). **Sprint 173 — shipped earlier:** unsaved navigation warning scaffold — [`docs/unsaved-navigation-warning-scaffold-report.md`](docs/unsaved-navigation-warning-scaffold-report.md). **Sprint 172 — shipped earlier (planning):** [`docs/unsaved-navigation-warning-planning.md`](docs/unsaved-navigation-warning-planning.md). **Sprint 171 — shipped earlier:** editor save flow review — [`docs/editor-save-flow-review-boundary-report.md`](docs/editor-save-flow-review-boundary-report.md). **Sprint 170 — shipped earlier:** editor save UI — [`docs/editor-save-ui-dirty-state-scaffold-report.md`](docs/editor-save-ui-dirty-state-scaffold-report.md). **Sprint 169 — shipped earlier:** draft save API scaffold — [`docs/draft-save-api-scaffold-report.md`](docs/draft-save-api-scaffold-report.md). `PUT /api/sites/[siteId]/pages/[pageId]/draft` implemented. **Sprint 168 — shipped earlier:** draft save API architecture planning — [`docs/draft-save-api-architecture-planning.md`](docs/draft-save-api-architecture-planning.md). **Sprint 167 — shipped earlier:** app site list — [`docs/app-site-list-scaffold-report.md`](docs/app-site-list-scaffold-report.md). **Sprint 166 — shipped earlier:** first site onboarding — [`docs/first-site-onboarding-scaffold-report.md`](docs/first-site-onboarding-scaffold-report.md). **Sprint 165 — shipped earlier:** persisted editor read-only — [`docs/persisted-editor-route-read-only-scaffold-report.md`](docs/persisted-editor-route-read-only-scaffold-report.md). **Sprint 164 — shipped earlier (planning):** [`docs/first-site-onboarding-architecture-planning.md`](docs/first-site-onboarding-architecture-planning.md). **Sprint 163 — shipped earlier:** minimal signed-in landing — [`docs/minimal-signed-in-landing-scaffold-report.md`](docs/minimal-signed-in-landing-scaffold-report.md). **`/app`** is protected (identity + no-sites-yet); signed-out users redirect to `/sign-in?callbackUrl=/app`. **Sprint 162 — shipped earlier (planning):** persisted editor route architecture — [`docs/persisted-editor-route-architecture-planning.md`](docs/persisted-editor-route-architecture-planning.md). **Sprint 161 — shipped earlier:** auth entry route review — [`docs/auth-entry-route-review-navigation-boundary-planning.md`](docs/auth-entry-route-review-navigation-boundary-planning.md). **Sprint 160 — shipped earlier:** minimal `/sign-in` scaffold — [`docs/minimal-auth-entry-route-scaffold-report.md`](docs/minimal-auth-entry-route-scaffold-report.md). **Sprint 159 — shipped earlier:** [`docs/auth-entry-ui-planning-report.md`](docs/auth-entry-ui-planning-report.md). **Sprint 158 — shipped earlier:** [`docs/auth-provider-review-sign-in-boundary-report.md`](docs/auth-provider-review-sign-in-boundary-report.md) — Google sign-in verified. **Sprint 157 — shipped earlier:** [`docs/google-auth-runtime-setup-repair-report.md`](docs/google-auth-runtime-setup-repair-report.md). **Sprint 156 — shipped earlier:** [`docs/google-auth-runtime-verification-report.md`](docs/google-auth-runtime-verification-report.md). **Sprint 155 — shipped earlier:** [`docs/google-auth-provider-scaffold-report.md`](docs/google-auth-provider-scaffold-report.md). **Sprint 154 — shipped earlier:** [`docs/first-auth-provider-planning-report.md`](docs/first-auth-provider-planning-report.md). **Sprint 153 — shipped earlier:** [`docs/auth-foundation-review-route-boundary-report.md`](docs/auth-foundation-review-route-boundary-report.md). **Sprint 152 — shipped earlier:** [`docs/auth-foundation-scaffold-report.md`](docs/auth-foundation-scaffold-report.md). **Sprint 151 — shipped earlier:** [`docs/prisma-migration-environment-setup-report.md`](docs/prisma-migration-environment-setup-report.md). **Sprint 150 — shipped earlier:** [`docs/prisma-schema-scaffold-report.md`](docs/prisma-schema-scaffold-report.md). **Sprint 149 — shipped earlier (planning):** [`docs/database-schema-architecture-planning-report.md`](docs/database-schema-architecture-planning-report.md). **Sprint 148 — shipped earlier (planning):** [`docs/database-storage-strategy-planning-report.md`](docs/database-storage-strategy-planning-report.md). **Sprint 147 — shipped earlier (planning):** [`docs/draft-save-boundary-planning-report.md`](docs/draft-save-boundary-planning-report.md). **Sprint 146 — shipped earlier (planning):** [`docs/auth-provider-session-strategy-planning-report.md`](docs/auth-provider-session-strategy-planning-report.md). **Sprint 137 — shipped earlier:** [`docs/read-only-selected-preview-feedback-scaffold-report.md`](docs/read-only-selected-preview-feedback-scaffold-report.md). **Sprint 136 — shipped earlier (planning):** [`docs/read-only-selected-preview-feedback-planning-report.md`](docs/read-only-selected-preview-feedback-planning-report.md). **Sprint 135 — shipped earlier:** panel layout order — [`docs/editor-panel-layout-order-alignment-report.md`](docs/editor-panel-layout-order-alignment-report.md). **Sprint 134 — shipped earlier:** editor chrome nav cleanup — [`docs/editor-chrome-navigation-cleanup-report.md`](docs/editor-chrome-navigation-cleanup-report.md). **Sprint 132 — shipped earlier:** read-only `?section=` — [`docs/read-only-editor-section-selection-scaffold-report.md`](docs/read-only-editor-section-selection-scaffold-report.md). Dev proofs: [`/platform/editor`](http://localhost:3000/platform/editor), [`/platform/schema-demo`](http://localhost:3000/platform/schema-demo). Entry: [`docs/start-here.md`](docs/start-here.md).

**Sprint 127 — shipped earlier:** Editor shell architecture — [`docs/editor-shell-architecture-planning.md`](docs/editor-shell-architecture-planning.md).

**Sprint 126 — shipped earlier:** Layout foundation review — [`docs/platform-layout-foundation-review.md`](docs/platform-layout-foundation-review.md).

**Sprint 125 — shipped earlier:** Responsive rules — [`docs/layout-constraint-defaults-responsive-rules-scaffold-report.md`](docs/layout-constraint-defaults-responsive-rules-scaffold-report.md).

**Sprint 124 — shipped earlier:** Placement rules — [`docs/layout-placement-rules-constraints-scaffold-report.md`](docs/layout-placement-rules-constraints-scaffold-report.md).

**Sprint 123 — shipped earlier:** Layout-aware rendering — [`docs/layout-aware-schema-rendering-refinement-report.md`](docs/layout-aware-schema-rendering-refinement-report.md).

**Sprint 122 — shipped earlier:** Layout zone schema — [`docs/layout-zone-schema-scaffold-report.md`](docs/layout-zone-schema-scaffold-report.md).

**Sprint 121 — shipped earlier:** Foundation cutline — [`docs/platform-foundation-cutline-layout-direction-review.md`](docs/platform-foundation-cutline-layout-direction-review.md).

**Sprint 120 — shipped earlier:** Read-only builder panel model — [`docs/read-only-builder-panel-model-scaffold-report.md`](docs/read-only-builder-panel-model-scaffold-report.md).

**Sprint 119 — shipped earlier:** Schema preview metadata alignment — [`docs/schema-preview-module-controls-metadata-review-report.md`](docs/schema-preview-module-controls-metadata-review-report.md).

**Sprint 118 — shipped earlier:** Schema preview shell — [`docs/schema-preview-shell-site-chrome-scaffold-report.md`](docs/schema-preview-shell-site-chrome-scaffold-report.md).

**Sprint 117 — shipped earlier:** Schema demo multi-page preview — [`docs/schema-demo-navigation-page-preview-scaffold-report.md`](docs/schema-demo-navigation-page-preview-scaffold-report.md).

**Sprint 116 — shipped earlier:** Site schema page collection — [`docs/site-schema-page-collection-scaffold-report.md`](docs/site-schema-page-collection-scaffold-report.md).

**Sprint 115 — shipped earlier:** Schema defaults / seed data — [`docs/schema-defaults-builder-seed-data-scaffold-report.md`](docs/schema-defaults-builder-seed-data-scaffold-report.md).

**Sprint 114 — shipped earlier:** Builder module metadata — [`docs/builder-module-metadata-scaffold-report.md`](docs/builder-module-metadata-scaffold-report.md).

**Sprint 113 — shipped earlier:** Multi-section schema rendering — [`docs/multi-section-schema-rendering-expansion-report.md`](docs/multi-section-schema-rendering-expansion-report.md).

**Sprint 112 — shipped earlier:** Page schema + render registry scaffold — [`docs/page-schema-render-registry-scaffold-report.md`](docs/page-schema-render-registry-scaffold-report.md).

**Sprint 110 — shipped earlier:** Strategic pivot + visual builder architecture (docs) — [`docs/strategic-roadmap-realignment-and-architecture-report.md`](docs/strategic-roadmap-realignment-and-architecture-report.md). Tag **`framework-era-final`** = pre-pivot snapshot.

**Sprint 104 — shipped earlier:** Team and services module UI hardening — [`docs/team-services-module-hardening-implementation-report.md`](docs/team-services-module-hardening-implementation-report.md).

**Sprint 103 — shipped earlier:** Homepage recipe variation hardening — [`docs/homepage-recipe-variation-hardening-report.md`](docs/homepage-recipe-variation-hardening-report.md).

**Sprint 102 — shipped earlier:** Gallery module hardening — [`docs/gallery-module-hardening-implementation-report.md`](docs/gallery-module-hardening-implementation-report.md).

**Sprint 101 — shipped earlier:** Module and recipe hardening roadmap — [`docs/module-recipe-hardening-roadmap.md`](docs/module-recipe-hardening-roadmap.md).

**Sprint 100 — shipped earlier:** Audit hygiene fixes + product/code roadmap decision — [`docs/product-code-roadmap-decision.md`](docs/product-code-roadmap-decision.md).

**Sprint 099 — shipped earlier:** Authorized real-client start readiness packet — [`docs/authorized-real-client-start-readiness-packet.md`](docs/authorized-real-client-start-readiness-packet.md).

**Sprints 093–098 — shipped earlier:** Fork start gate, fork dry-run/implementation-handoff reviews, docs/workflow operating-system polish + closure, and the real-client next-milestone decision — all indexed in [`docs/documentation-map.md`](docs/documentation-map.md).

**Sprint 092 — shipped earlier:** Approval/sign-off review — [`docs/real-client-approval-signoff-packet-final-review-report.md`](docs/real-client-approval-signoff-packet-final-review-report.md).

**Sprint 091 — shipped earlier:** Proposal/scope review — [`docs/real-client-proposal-scope-packet-final-review-report.md`](docs/real-client-proposal-scope-packet-final-review-report.md).

**Sprint 090 — shipped earlier:** Intake stack review — [`docs/real-client-engagement-intake-packet-final-review-report.md`](docs/real-client-engagement-intake-packet-final-review-report.md).

**Sprint 089 — shipped earlier:** Engagement preflight — [`docs/real-client-engagement-preflight-packet.md`](docs/real-client-engagement-preflight-packet.md).

**Sprint 088 — shipped earlier:** Operating readiness review — [`docs/real-client-operating-readiness-review-report.md`](docs/real-client-operating-readiness-review-report.md).

**Sprint 087 — shipped earlier:** Operating readiness plan — [`docs/real-client-operating-readiness-dry-run-plan.md`](docs/real-client-operating-readiness-dry-run-plan.md).

**Sprint 082 — shipped earlier:** Maintenance sprint plan/reporting — [`docs/maintenance-sprint-template-reporting-polish-report.md`](docs/maintenance-sprint-template-reporting-polish-report.md).

**Sprint 080 — shipped earlier:** Phase 3 planning + [`docs/gated-work-registry.md`](docs/gated-work-registry.md).

**Sprint 079 — shipped earlier:** Phase 2 closure — [`docs/phase-2-repeatability-closure-review.md`](docs/phase-2-repeatability-closure-review.md). Commit `b1366c2` on `main`.

**Sprint 078 — shipped earlier:** Client workflow end-to-end navigation audit — [`docs/client-workflow-end-to-end-navigation-audit-report.md`](docs/client-workflow-end-to-end-navigation-audit-report.md).

**Sprint 077 — shipped earlier:** Post-launch handoff and maintenance intake — [`docs/post-launch-client-handoff-maintenance-intake.md`](docs/post-launch-client-handoff-maintenance-intake.md).

**Sprint 072 — shipped earlier:** Client change request workflow — [`docs/client-change-request-workflow.md`](docs/client-change-request-workflow.md).

**Sprint 071 — shipped earlier:** Client approval and sign-off — [`docs/client-approval-signoff-workflow.md`](docs/client-approval-signoff-workflow.md).

**Sprint 070 — shipped earlier:** Client proposal scope summary — [`docs/client-proposal-scope-summary-template.md`](docs/client-proposal-scope-summary-template.md).

**Sprint 069 — shipped earlier:** Client style direction intake — [`docs/client-style-direction-intake.md`](docs/client-style-direction-intake.md).

**Sprint 068 — shipped earlier:** Client implementation handoff template — [`docs/client-implementation-handoff-template.md`](docs/client-implementation-handoff-template.md).

**Sprint 067 — shipped earlier:** Client fork dry-run checklist — [`docs/client-fork-dry-run-checklist.md`](docs/client-fork-dry-run-checklist.md).

**Sprint 066 — shipped earlier:** Real client intake — [`docs/real-client-kickoff-packet.md`](docs/real-client-kickoff-packet.md).

**Sprint 065 — shipped earlier:** Visual launch QA hub — [`docs/visual-launch-readiness-workflow.md`](docs/visual-launch-readiness-workflow.md).

**Sprint 064 — shipped earlier:** Gallery asset workflow — [`docs/gallery-optional-image-asset-polish-report.md`](docs/gallery-optional-image-asset-polish-report.md).

**Sprint 063 — shipped earlier:** Contact launch boundary polish — [`docs/contact-launch-boundary-polish-report.md`](docs/contact-launch-boundary-polish-report.md).

**Sprint 062 — shipped earlier:** Feature module maturity sync — [`docs/feature-module-maturity-sync-report.md`](docs/feature-module-maturity-sync-report.md).

**Sprint 060 — shipped earlier:** Core API / usage matrix sync — [`docs/core-api-public-usage-sync-report.md`](docs/core-api-public-usage-sync-report.md).

**Sprint 059 — shipped earlier:** Manual workflow polish — [`docs/manual-workflow-polish-report.md`](docs/manual-workflow-polish-report.md).

**Sprint 058 — shipped earlier:** Documentation pruning — [`docs/documentation-pruning-report.md`](docs/documentation-pruning-report.md).

**Sprint 057 — shipped earlier:** Core backlog review — [`docs/core-backlog-review.md`](docs/core-backlog-review.md). Backlog: [`docs/framework-backlog.md`](docs/framework-backlog.md).

**Sprint 056 — shipped earlier:** Documentation entry points — [`docs/start-here.md`](docs/start-here.md), [`docs/documentation-map.md`](docs/documentation-map.md).

**Sprint 055 — shipped earlier:** Road Repave decision gate — **keep gated** — [`docs/road-repave-decision-gate.md`](docs/road-repave-decision-gate.md).

**Sprint 047 — shipped earlier:** First real client readiness gate + Road Repave Audit placement — [`docs/first-real-client-readiness-gate.md`](docs/first-real-client-readiness-gate.md), [`docs/road-repave-audit-plan.md`](docs/road-repave-audit-plan.md). **Outcome:** Ready with known limitations; repave audit is a **future** milestone (not active).

**Sprint 046 — shipped earlier:** Real client kickoff packet + workflow index — [`docs/real-client-kickoff-packet.md`](docs/real-client-kickoff-packet.md), [`docs/client-delivery-workflow-index.md`](docs/client-delivery-workflow-index.md).

**Sprint 045 — shipped earlier:** Contact provider selection criteria + launch gate — [`docs/contact-provider-selection-criteria.md`](docs/contact-provider-selection-criteria.md), [`docs/contact-delivery-launch-decision-gate.md`](docs/contact-delivery-launch-decision-gate.md). No provider selected; `/api/contact` still 501 stub.

**Sprint 044 — shipped earlier:** Recipe adoption dry run — [`docs/dry-runs/recipe-adoption-dry-run.md`](docs/dry-runs/recipe-adoption-dry-run.md). Config-selected switching still deferred.

**Sprint 043 — shipped earlier:** Recipe preview index at `/recipes` — browse all six homepage recipe previews from one framework/reference route. Not config-selected recipe switching; not a registry.

**Sprint 042 — shipped earlier:** Recipe content contract audit + validation strategy — [`docs/recipe-content-contract-audit.md`](docs/recipe-content-contract-audit.md), [`docs/recipe-validation-strategy.md`](docs/recipe-validation-strategy.md). Manual validation via TypeScript, preview routes, and local QA; no runtime validation helpers yet.

**Sprint 041 — shipped earlier:** Homepage recipe adoption guide — [`docs/homepage-recipe-adoption-guide.md`](docs/homepage-recipe-adoption-guide.md). Six-recipe family complete; manual recipe selection and adoption documented.

**Sprint 040 — shipped earlier:** Personal brand homepage recipe (`personalBrand`) — preview at `/recipes/personal-brand`. Individual/personality-led rhythm — not blog, newsletter, course, membership, booking, or social automation.

**Sprint 039 — shipped earlier:** Landing page homepage recipe (`landingPage`) — preview at `/recipes/landing-page`. Single-offer conversion rhythm — not marketing automation (no analytics, A/B testing, or funnel tooling).

**Sprint 038 — shipped earlier:** Product brand homepage recipe (`productBrand`) — preview at `/recipes/product-brand`. Not ecommerce — no cart or checkout.

**Sprint 037 — shipped earlier:** Asset starter pack + favicon/OG guidance — [`docs/asset-starter-pack.md`](docs/asset-starter-pack.md), [`docs/social-preview-and-favicon-guide.md`](docs/social-preview-and-favicon-guide.md). General conventions: [`docs/assets-and-media.md`](docs/assets-and-media.md).

**Sprint 036 — shipped earlier:** Local business homepage recipe (`localBusiness`) — preview at `/recipes/local-business`.

**Sprint 035 — shipped earlier:** Studio portfolio homepage recipe (`studioPortfolio`) — preview at `/recipes/studio-portfolio`.

**Sprint 034 — shipped earlier:** Visual QA + token change safety gate — [`docs/visual-qa-checklist.md`](docs/visual-qa-checklist.md), [`docs/token-change-safety-gate.md`](docs/token-change-safety-gate.md).

**Sprint 033 — shipped earlier:** Manual visual preset adoption + theme token audit — [`docs/manual-visual-preset-adoption.md`](docs/manual-visual-preset-adoption.md), [`docs/theme-token-audit.md`](docs/theme-token-audit.md).

**Sprint 032 — shipped earlier:** Visual preset strategy — [`docs/visual-preset-strategy.md`](docs/visual-preset-strategy.md).

**Phase 2 focus:** Make AtlasFront repeatable — fork → customize → local preview. **Homepage recipe family complete (six recipes).** **Recipe preview index:** `/recipes`. **Manual adoption:** [`docs/homepage-recipe-adoption-guide.md`](docs/homepage-recipe-adoption-guide.md). **Content contract + validation:** [`docs/recipe-content-contract-audit.md`](docs/recipe-content-contract-audit.md), [`docs/recipe-validation-strategy.md`](docs/recipe-validation-strategy.md). **Future candidates** (not automatic — see [`docs/framework-backlog.md`](docs/framework-backlog.md)): first real client fork (next execution), Road Repave Audit (after first real fork), contact provider implementation, config-selected recipe strategy (after repave), validation helpers, visual preset files, generator/CLI, package extraction. **Done Sprint 047:** readiness gate + repave placement. **Done Sprint 046:** real-client kickoff + workflow index. **Done Sprint 045:** contact selection criteria + launch gate. **Done Sprint 044:** recipe adoption dry run. **Done Sprint 043:** recipe preview index. **Done Sprint 042:** recipe content contract audit + validation strategy. **Done Sprint 041:** homepage recipe adoption guide. **Done Sprint 040:** personal brand homepage recipe (`personalBrand`). **Done Sprint 039:** landing page homepage recipe (`landingPage`). **Done Sprint 038:** product brand homepage recipe (`productBrand`). **Done Sprint 037:** asset starter pack + favicon/OG guidance.

**Repeatability:** **Green** — see [`docs/repeatability-readiness-gate.md`](docs/repeatability-readiness-gate.md). **Real client workflow:** [`docs/first-real-client-readiness-gate.md`](docs/first-real-client-readiness-gate.md) → [`docs/client-delivery-workflow-index.md`](docs/client-delivery-workflow-index.md) → [`docs/real-client-kickoff-packet.md`](docs/real-client-kickoff-packet.md). **Future:** [`docs/road-repave-audit-plan.md`](docs/road-repave-audit-plan.md) after first real client fork. **Fork:** [`docs/client-fork-procedure.md`](docs/client-fork-procedure.md). **Local preview:** [`docs/local-preview-checklist.md`](docs/local-preview-checklist.md). Before public launch: [`docs/client-launch-readiness-checklist.md`](docs/client-launch-readiness-checklist.md).

**Contact delivery:** Still 501 stub; no provider selected. **Contract** (provider-neutral boundary): [`docs/contact-provider-contract.md`](docs/contact-provider-contract.md). **Selection criteria** (how to choose a provider): [`docs/contact-provider-selection-criteria.md`](docs/contact-provider-selection-criteria.md). **Launch gate** (when implementation is required): [`docs/contact-delivery-launch-decision-gate.md`](docs/contact-delivery-launch-decision-gate.md).

## AtlasFront API stability

AtlasFront tracks current reusable API stability in:

- [`docs/core-api-stability-review.md`](docs/core-api-stability-review.md)
- [`docs/public-usage-matrix.md`](docs/public-usage-matrix.md)

These docs clarify which primitives, layout components, section patterns, app conventions, and feature modules are **stable**, **evolving**, **config-coupled**, **feature-owned**, **starter-specific**, or **future-only**.

## Contact delivery

AtlasFront includes a contact form and API contract stub. **Real provider delivery is intentionally not configured yet.** Valid submissions return **501** `CONTACT_DELIVERY_NOT_CONFIGURED`. See [`docs/contact-provider-contract.md`](docs/contact-provider-contract.md).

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

Set `NEXT_PUBLIC_SITE_URL` to your deployed origin in production so metadata, Open Graph, **`/sitemap.xml`**, and **`/robots.txt`** resolve to the same absolute public base. See [`.env.example`](.env.example) and [`docs/deployment-runbook.md`](docs/deployment-runbook.md).

## Scripts

| Command          | Purpose                          |
| ---------------- | -------------------------------- |
| `pnpm dev`       | Local development server         |
| `pnpm lint`      | ESLint (Next core-web-vitals)    |
| `pnpm typecheck` | `tsc --noEmit`                   |
| `pnpm test`      | Vitest — publish validation unit tests |
| `pnpm build`     | Production build                 |
| `pnpm format`    | Prettier write (optional polish) |

## Routes

| Path               | Notes                                                                |
| ------------------ | -------------------------------------------------------------------- |
| `/`                | Framework/reference homepage |
| `/recipes`         | **Recipe preview index** — browse all six homepage recipes (not in primary nav or sitemap) |
| `/recipes/service-business` | **Recipe preview** — serviceBusiness homepage (not in primary nav or sitemap) |
| `/recipes/studio-portfolio` | **Recipe preview** — studioPortfolio homepage (not in primary nav or sitemap) |
| `/recipes/local-business` | **Recipe preview** — localBusiness homepage (not in primary nav or sitemap) |
| `/recipes/product-brand` | **Recipe preview** — productBrand homepage (not in primary nav or sitemap; not ecommerce) |
| `/recipes/landing-page` | **Recipe preview** — landingPage homepage (not in primary nav or sitemap; not marketing automation) |
| `/recipes/personal-brand` | **Recipe preview** — personalBrand homepage (not in primary nav or sitemap; not blog/newsletter/booking) |
| `/about`           | About content + CTA                                                  |
| `/services`        | Page copy + `getServices()` grid                                     |
| `/services/[slug]` | Static params; invalid slug → `notFound()`                           |
| `/gallery`         | `getGalleryItems()` + `GalleryGrid` / `GalleryCard` (placeholder when no `image`) |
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
| [`docs/framework-roadmap.md`](docs/framework-roadmap.md) | Framework/library development roadmap (not demo polish) |
| [`docs/starter-freeze-policy.md`](docs/starter-freeze-policy.md) | When starter/reference work is allowed vs deferred |
| [`docs/framework-backlog.md`](docs/framework-backlog.md) | Now / Next / Later framework backlog |
| [`docs/homepage-template-strategy.md`](docs/homepage-template-strategy.md) | Reference vs client homepage boundary; variant concepts |
| [`docs/layout-composition-roadmap.md`](docs/layout-composition-roadmap.md) | Composition layers and homepage recipe roadmap |
| [`docs/client-homepage-recipes.md`](docs/client-homepage-recipes.md) | Reusable client homepage recipes (`serviceBusiness`, etc.) |
| [`docs/homepage-recipe-adoption-guide.md`](docs/homepage-recipe-adoption-guide.md) | **Choose and adopt** a homepage recipe in client forks |
| [`docs/recipe-content-contract-audit.md`](docs/recipe-content-contract-audit.md) | Recipe content contract audit — per-recipe content shape |
| [`docs/recipe-validation-strategy.md`](docs/recipe-validation-strategy.md) | Recipe/content validation strategy — manual gates today |
| [`docs/recipe-variant-strategy.md`](docs/recipe-variant-strategy.md) | Future recipe, feature-slot, and visual preset direction |
| [`docs/visual-preset-strategy.md`](docs/visual-preset-strategy.md) | Visual preset token contract and adoption stages |
| [`docs/manual-visual-preset-adoption.md`](docs/manual-visual-preset-adoption.md) | Stage C1 — manual client fork visual workflow |
| [`docs/visual-qa-checklist.md`](docs/visual-qa-checklist.md) | Visual QA + contrast gate after token/visual changes |
| [`docs/token-change-safety-gate.md`](docs/token-change-safety-gate.md) | Before/after token change safety process |
| [`docs/theme-token-audit.md`](docs/theme-token-audit.md) | Current theme/token surface audit |
| [`docs/core-boundary.md`](docs/core-boundary.md) | Core vs feature vs starter vs client boundary |
| [`docs/core-api.md`](docs/core-api.md) | Reusable Core API reference (UI, layout, helpers) |
| [`docs/core-api-stability-review.md`](docs/core-api-stability-review.md) | Stability classification by area (not package extraction) |
| [`docs/public-usage-matrix.md`](docs/public-usage-matrix.md) | Developer matrix: safe reuse vs starter-only vs future-only |
| [`docs/contact-provider-contract.md`](docs/contact-provider-contract.md) | Contact delivery boundary; provider adapter design (no delivery yet) |
| [`docs/module-governance.md`](docs/module-governance.md) | How Core, modules, starter, and platform work are classified |
| [`docs/sprint-decision-checklist.md`](docs/sprint-decision-checklist.md) | Pre-sprint green-light checklist |
| [`docs/implementation-rules.md`](docs/implementation-rules.md) | Code, integration, and verification rules for implementation sprints |
| [`docs/feature-module-contract.md`](docs/feature-module-contract.md) | Feature module shape, maturity, adapter rules |
| [`docs/feature-module-maturity-audit.md`](docs/feature-module-maturity-audit.md) | Sprint 015 module maturity audit (levels, gaps, order) |
| [`docs/module-maturity-checklist.md`](docs/module-maturity-checklist.md) | Reusable checklist for module audits |
| [`docs/package-extraction-notes.md`](docs/package-extraction-notes.md) | Future package split notes (not implemented) |
| [`docs/client-site-setup.md`](docs/client-site-setup.md) | Step-by-step manual setup checklist |
| [`docs/client-fork-procedure.md`](docs/client-fork-procedure.md) | **Canonical** safe manual client fork / copy procedure |
| [`docs/local-preview-checklist.md`](docs/local-preview-checklist.md) | Local draft preview gate (not public launch) |
| [`docs/client-intake-packet.md`](docs/client-intake-packet.md) | Pre-fork client intake (identity, scope, assets, contact, legal) |
| [`docs/client-launch-readiness-checklist.md`](docs/client-launch-readiness-checklist.md) | Pre-launch gate (client site, not framework) |
| [`docs/customization-map.md`](docs/customization-map.md) | What file to edit for each need |
| [`docs/framework-vs-starter.md`](docs/framework-vs-starter.md) | Framework code vs demo/starter content |
| [`docs/qa-checklist.md`](docs/qa-checklist.md) | Pre-handoff verification |
| [`docs/project-direction.md`](docs/project-direction.md) | Strategic roadmap (Phases 1–4) |
| [`docs/template-readiness-audit.md`](docs/template-readiness-audit.md) | Honest starter template assessment |
| [`docs/starter-readiness-checklist.md`](docs/starter-readiness-checklist.md) | Pre-fork / pre-release sign-off |
| [`docs/dry-runs/first-client-site-dry-run.md`](docs/dry-runs/first-client-site-dry-run.md) | Hypothetical client reuse simulation |
| [`docs/dry-runs/first-real-client-fork-dry-run.md`](docs/dry-runs/first-real-client-fork-dry-run.md) | Sprint 010 local fork validation (Northstar) |
| [`docs/dry-runs/controlled-client-fork-validation.md`](docs/dry-runs/controlled-client-fork-validation.md) | Sprint 024 controlled repeatability validation |
| [`docs/deployment-runbook.md`](docs/deployment-runbook.md) | Deploy env, hosting, post-deploy QA |
| [`docs/first-deploy-checklist.md`](docs/first-deploy-checklist.md) | First production deploy tick-list |
| [`docs/assets-and-media.md`](docs/assets-and-media.md) | Gallery, favicon, OG asset conventions (general) |
| [`docs/asset-starter-pack.md`](docs/asset-starter-pack.md) | Client fork asset intake and readiness checklist |
| [`docs/social-preview-and-favicon-guide.md`](docs/social-preview-and-favicon-guide.md) | Favicon and Open Graph / social preview guide |
| [`docs/phase-1-exit-review.md`](docs/phase-1-exit-review.md) | Phase 1 foundation completion assessment |
| [`docs/repeatability-readiness-gate.md`](docs/repeatability-readiness-gate.md) | Pre–client-fork readiness gate (Phase 2) |
| [`docs/phase-2-product-priorities.md`](docs/phase-2-product-priorities.md) | Phase 2 priority lanes and next-sprint guidance |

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

> **Note:** This table is a historical index of the early framework era (Sprints 001–043+). For the **current** status and the latest completed/next sprint, see the **Current status** section near the top of this README and [`docs/start-here.md`](docs/start-here.md). This table is not kept current beyond the framework era.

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
| **009**  | Deployment runbook, env + asset readiness, first-deploy checklist |
| **010**  | First real client fork dry run (local copy validation) |
| **011**  | Core boundary doc, content-driven route copy cleanup |
| **012**  | Core API + feature module contract + extraction notes |
| **013**  | Section prop decoupling + Core stability audit |
| **014**  | Framework roadmap, starter freeze policy, backlog |
| **015**  | Feature module maturity audit + checklist |
| **016**  | Gallery module image pattern + feature components |
| **017**  | Module governance + sprint/implementation rules |
| **018**  | Header/footer config boundary + prop injection |
| **019**  | Core API stability review + public usage matrix |
| **020**  | Contact provider contract (no implementation) |
| **021**  | Contact content type decoupling |
| **022**  | Feature content boundary audit |
| **023**  | Phase 1 exit review + repeatability readiness gate |
| **024**  | Controlled client fork validation (Harbor & Pine) |
| **025**  | Route copy leakage cleanup (eyebrows + gallery CTAs) |
| **026**  | Phase 2 product priorities + client intake + launch readiness packet |
| **027**  | Client fork procedure + local preview checklist |
| **028**  | Homepage template strategy + layout composition roadmap |
| **029**  | Client starter homepage recipe — `serviceBusiness` + variant strategy |
| **030**  | serviceBusiness recipe preview route (`/recipes/service-business`) |
| **031**  | serviceBusiness optional feature slots (content-driven) |
| **032**  | Visual preset strategy + token contract |
| **033**  | Manual visual preset adoption + theme token audit |
| **034**  | Visual QA checklist + token change safety gate |
| **035**  | Studio portfolio homepage recipe (`studioPortfolio`) + preview route |
| **036**  | Local business homepage recipe (`localBusiness`) + preview route |
| **037**  | Asset starter pack + favicon / OG guidance |
| **038**  | Product brand homepage recipe (`productBrand`) + preview route |
| **039**  | Landing page homepage recipe (`landingPage`) + preview route |
| **040**  | Personal brand homepage recipe (`personalBrand`) + preview route — completes six-recipe homepage family |
| **041**  | Homepage recipe adoption guide — selection matrix + manual adoption workflow |
| **042**  | Recipe content contract audit + validation strategy — manual TypeScript/preview/local QA gates |
| **043+** | Select via sprint decision checklist + [`phase-2-product-priorities.md`](docs/phase-2-product-priorities.md) |

## Contributing / handoff

Use the sprint brief plus [`docs/engineering-workflow.md`](docs/engineering-workflow.md) for scope and verification. Before implementation sprints, run [`docs/sprint-decision-checklist.md`](docs/sprint-decision-checklist.md). Prefer small, explicit imports—no repository-wide barrel files.
