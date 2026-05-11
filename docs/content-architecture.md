# Content architecture

## TypeScript-first

Authoring starts in **TypeScript modules** under `src/content/**` for structured, reviewable copy. This keeps diffs readable and aligns with strict typing.

## Single source of truth

`src/content/` is the **only** home for authored placeholder content. Feature modules expose **`data/` getters** (`getServices()`, `getFaqs()`, …) that import from `src/content` and return typed models. Pages should prefer getters for entity lists so adapters can swap implementations later without rewiring UI.

## Sprint 002 content additions

- **`src/content/pages/services.content.ts`** — services index hero/CTA copy.
- **Extended** `about.content.ts`, `contact.content.ts`, `gallery.content.ts` (page intro + optional `category` on items), `faqs/faqs.content.ts` (page intro + CTA copy).
- Route-level copy remains **typed const objects**; no MDX.

## MDX

MDX remains **deferred** until long-form legal pages justify the toolchain. `src/content/legal/privacy.content.ts` stays the placeholder pattern.

## CMS / admin

CMS ingestion and admin/backoffice tooling are **optional future modules**. They must not become hard dependencies of AtlasFront Core.

## Config vs content vs data flow

1. **`src/config`** — site-wide switches, navigation, SEO defaults, feature flags, public business placeholders (`site.config.ts` on contact page).
2. **`src/content`** — narrative copy, structured lists, entity records, per-section page intros.
3. **`src/features/.../data`** — read-only accessors and future adapter seams.
4. **`src/app` / components** — compose UI; avoid hardcoding entity lists when a getter exists.

## Contact form

The contact page renders labels and notes from **`contactPageContent`**. **No submissions are persisted or emailed** in Sprint 002—see `formNote` in content and `ContactForm` client behavior.
