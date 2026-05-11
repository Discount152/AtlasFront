# Content architecture

## TypeScript-first

Authoring starts in **TypeScript modules** under `src/content/**` for structured, reviewable copy. This keeps diffs readable and aligns with strict typing.

## Single source of truth

`src/content/` is the **only** home for authored placeholder content. Feature modules expose **`data/` getters** (`getServices()`, `getFaqs()`, …) that import from `src/content` and return typed models. UI and routes should call getters—not import content files directly—so adapters can swap implementations later without rewiring components.

## MDX

MDX is **deferred** until long-form pages (for example, legal) justify the toolchain. Sprint 001 ships a typed `privacy.content.ts` placeholder instead of MDX.

## CMS / admin

CMS ingestion and admin/backoffice tooling are **optional future modules**. They must not become hard dependencies of AtlasFront Core.

## Config vs content vs data flow

1. **`src/config`** — site-wide switches, navigation, SEO defaults, feature flags.
2. **`src/content`** — narrative copy, structured lists, entity records.
3. **`src/features/.../data`** — read-only accessors and future adapter seams.
4. **`src/app` / components** — compose UI, call accessors, avoid embedding raw copy when a content module exists.
