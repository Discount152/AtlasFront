# Changelog

All notable AtlasFront changes are tracked here. AtlasFront versions describe **framework / API capability**, not Daymark product capability. This changelog was added retroactively without rewriting git history; see [`docs/versioning-policy.md`](docs/versioning-policy.md), the [release ledger](docs/releases/atlasfront-release-ledger.md), and the [commit inventory](docs/releases/atlasfront-commit-inventory.md).

Format is loosely [Keep a Changelog](https://keepachangelog.com/); versions follow [`docs/versioning-policy.md`](docs/versioning-policy.md).

## [Unreleased]

### Changed
- **Milestone Protocol V2.5 pointer** — Independent engineering Review Gate (§18); `INTERNAL_REVIEW_ONLY` replaces external (unavailable); canonical protocol in [`../Daymark/docs/workflow/daymark-atlasfront-contributor-loop-protocol-v2.md`](../Daymark/docs/workflow/daymark-atlasfront-contributor-loop-protocol-v2.md) (PO accepted 2026-06-23; `27829ac`).
- **Milestone Protocol V2.3 pointer** — Reference Document Sync Gate evidence requirements (§16.7–§16.8); canonical protocol in [`../Daymark/docs/workflow/daymark-atlasfront-contributor-loop-protocol-v2.md`](../Daymark/docs/workflow/daymark-atlasfront-contributor-loop-protocol-v2.md) (PO accepted 2026-06-24).

## [0.12.0-alpha.0] - 2026-06-24

### Added
- **Milestone Protocol V2.2 pointer** — Reference Document Sync Gate (§16) documented in [`contributors.md`](contributors.md); canonical protocol in [`../Daymark/docs/workflow/daymark-atlasfront-contributor-loop-protocol-v2.md`](../Daymark/docs/workflow/daymark-atlasfront-contributor-loop-protocol-v2.md).
- **`MediaHeroSection`** — static, props-driven customer-site media hero with optional image, required no-image guidance, and integrated primary/secondary CTAs.
- **`EditorialMediaMosaic`** — asymmetric portfolio work mosaic with dominant and supporting slots, stable aspect ratios, and owner-ready no-image states.
- **`SiteHeader` customer-site navigation modes** — optional `navigationMode` (`default`, `minimal`, `none`, `action-led`) and `primaryAction` without changing default layout behavior.

### Changed
- **`StudioPortfolioHomepage`** — optional `mediaHero` and `editorialWork` content keys opt into the new sections; legacy `hero` + `featuredWork` behavior remains when new keys are omitted.
- **Portfolio starter content** — exercises intentional no-image states; removes placeholder testimonial quotes.

### Fixed
- **Hosting handoff panel mobile overflow** — ownership grid uses `minmax(0, …)` columns, width clamps, and responsive title sizing so `#hosting-handoff` fits 390px viewports (Daymark journey QA baseline).

### Docs
- Milestone Protocol V2 / V2.1 cross-references in [`contributors.md`](contributors.md).
- Customer-site motion media noted as future work in docs.

## [0.11.1-alpha.0] - 2026-06-21

### Added
- **Shared brand primitives** — `ProductMarketingBrandMark` and `ProductMarketingBrandLink` for consistent product-marketing and auth header logos.

### Changed
- **Preset-driven header/logo tokens** — product and auth headers share `--af-product-header-*` and `--af-product-brand-mark-*` CSS variables; generic fallbacks stay framework-safe; Daymark-specific values remain under `[data-visual-preset="daymarkProductMarketing"]` only.
- **Brand mark shape tokens** — dedicated `--af-product-brand-mark-radius` and `--af-product-brand-mark-inner-color` so logo shape is not inherited from marketing surface radius tokens.

### Fixed
- **Brand mark shape** — Daymark preset renders the approved rounded-square mark (12px radius on 34px) instead of a near-circular badge from `--radius-marketing-md`.

## [0.11.0-alpha.0] - 2026-06-20

### Added
- **Auth visual primitives** - `AuthSplitShell`, `AuthHeader`, `AuthHelperRail`, `AuthMethodStack`, `AuthSavedWorkPreview`, `PasswordRequirementsChecklist`, `InlineSecurityNotice`, and `AuthProgressList`; `af-auth-*` styles in the product-marketing visual system.

### Changed
- **`AuthSplitShell` compact mobile helper** - optional `helperMobileSummary` hides the full helper rail below 960px and shows a short reassurance line above the form card.

### Docs
- Align framework docs with current release references and Warm tint detached-transparent nav metadata.

## [0.10.0-alpha.0] - 2026-06-20

### Changed
- **`ProductMarketingHeader` `detached-transparent` appearance** — Warm tint nav surface on hover, open panel, and scroll; CSS-owned `is-nav-surface-active` (no competing Tailwind bg/blur on the header bar).
- **Marketing nav mega-menu popovers** — Direction B Warm tint (`--surface-tint`); trigger-wrap anchoring; panel-relative pointer with viewport clamping; fixed panel widths (Products 480px, Solutions 640px, Resources 400px); ~10px gap below header; nav-scoped hover and pointer-events hit targets; no backdrop-filter frost on panels; text-wrap fixes to prevent clipping.

## [0.9.0-alpha.0] - 2026-06-19

### Added
- **`AudienceExamplesSection`** — audience card grid for product-marketing homepage; package export added.
- **Marketing nav mega-menu** — `ProductMarketingNavGroup` types, `product-marketing-nav-mega-menu.tsx`, desktop panels and mobile accordion; `ProductMarketingHeader` uses nav groups instead of flat links.
- Hero ultrawide scene — side-c and side-d cards at ≥2400px; `af-card-slide-c` / `af-card-slide-d` keyframes in `globals.css`.

### Changed
- `BuilderHeroShowcaseSection` — Open Design hero preview scene structure, motion, and 1900/2400 breakpoints.
- `TemplateShowcaseSection` — six-card seamless carousel, full-bleed belt, edge vignette (3% / 97% mask).
- `HostingHandoffSection` — native ownership markup; optional `titleLines` for stable headline breaks.
- Product-marketing CTAs — Open Design primary/ghost styling; hero and closing CTAs full-width below 640px.
- Expanded `product-marketing-visual-system.css` for nav mega-menu, ownership, and preview-note styling.

## [0.8.0-alpha.0] - 2026-06-15

### Added
- **Product-marketing visual system** — active preset `daymarkProductMarketing`, marketing tokens, decorative motion CSS, and sections: `BuilderHeroShowcaseSection`, `TemplateShowcaseSection`, `GuidedCreationFlowSection`, `HostingHandoffSection`, `ProductMarketingHeader`.
- **Product-marketing polish** — shared kicker, CTA button, section-head primitives, expanded section layouts, Turbopack-safe keyframes in `globals.css`.
- **`TemplateGallerySection`** — reusable starting-point grid with preview frames, structure summaries, and CTA slots.
- `lib/visual-presets` helpers and preset metadata status (`concept` | `active` | `deprecated`).
- Retroactive version-patch system: changelog, versioning policy, commit inventory, and release ledger.

### Changed
- `Container` adds `marketing` size for product-marketing layouts.

See [`docs/product-marketing-visual-system.md`](docs/product-marketing-visual-system.md).

## [0.7.1-alpha.0] - 2026-06-10

### Fixed
- `SiteFooter` can receive a stable `copyrightYear` from config to prevent a hydration mismatch.

### Compatibility
- Supports Daymark consumption through `@atlasfront/core`.

## [0.7.0-alpha.0] - 2026-06-09

### Added
- Packageable `@atlasfront/core` exports for raw-source local consumption.

### Changed
- Curated AtlasFront into a framework-only dependency for Daymark (platform/builder work moved to Daymark).

## [0.6.0-alpha.0] - 2026-06-08

### Added
- Persisted-platform and site-slug foundation: auth, data model, editor, publish, and public-route planning/scaffolds (built here before the Daymark split, then moved to Daymark).

### Known Limitations
- These platform scaffolds were read-only/planning-stage in AtlasFront and now live in Daymark.

## [0.5.0-alpha.0] - 2026-06-04

### Added
- Platform schema/render/layout foundation: schema registry, builder metadata, layout zones, and layout-readiness review.

### Known Limitations
- Read-only scaffolds; no persistence.

## [0.4.0-alpha.0] - 2026-06-04

### Added
- Framework-era final reusable module baseline: module hardening and feature-component parity (FAQ, testimonials reused by recipes).

### Notes
- Shares its commit (`e433858`) with the `framework-era-final` anchor tag.

## [0.3.1-alpha.0] - 2026-06-02

### Added
- Recipe preview index.

### Changed
- Recorded recipe adoption dry run.

## [0.3.0-alpha.0] - 2026-05-30

### Added
- Homepage recipe family: service business, studio portfolio, local business, product brand, landing page, and personal brand recipes.

## [0.2.0-alpha.0] - 2026-05-28

### Added
- Repeatability and governance foundation: core boundary, core API and module contracts, feature module maturity audit, and module governance.

## [0.1.0-alpha.0] - 2026-05-28

### Added
- Foundation framework: marketing routes, UI and form primitives, typography/design-system guidance, metadata helpers, and a provider-neutral contact stub.
