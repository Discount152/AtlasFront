# AtlasFront Sprint 149 Report — Database Schema Architecture Planning

## 1. Preflight

- **Starting commit:** `e3d9d4d` — `docs(platform): finalize Sprint 148 report metadata`
- **Working tree clean before changes:** Yes
- **Pull status:** Up to date with `origin/main`
- **Source inspected:** `package.json`, `src/app/`, `src/app/platform/editor/page.tsx`, `src/app/platform/schema-demo/page.tsx`, `src/platform/schema/page-schema.ts`, `src/platform/schema/site-schema.ts`, `src/platform/schema/defaults/site-schema-defaults.ts`, `src/platform/schema/defaults/page-schema-defaults.ts`, `src/platform/editor/editing/editor-draft-workspace.tsx`, `src/platform/builder/editable-panel/editable-hero-section-panel.tsx`, `src/platform/builder/editable-panel/editable-page-hero-section-panel.tsx`
- **Docs inspected:** Sprint 143–148 planning + reports, auth-site-ownership, editable-text-panels cutline, editor-shell architecture, visual-builder architecture, strategic direction, gated-work registry, core-boundary, public-usage matrix, framework backlog, hub docs. **`docs/contributor-handoff.md` absent — not recreated.**
- **Baseline checks run before edits:** `pnpm lint`, `pnpm typecheck`, `pnpm build` — pass; `/platform/editor` and `/platform/schema-demo` in build output

## 2. Summary Of Planning

- **Answer:** Concrete Prisma schema blueprint — standard Auth.js adapter models (User, Account, Session, VerificationToken) plus **Site** and **PageDraft** app models; `User.id` is canonical `ownerUserId`; JSONB snapshots for `siteSchema` and `pageSchema`; `@@unique([siteId, pageId])`; PublishedSnapshot deferred from v1 migration.
- **Relations:** User owns Sites (Restrict on delete); Site cascades PageDrafts; PageDraft tracks `updatedByUserId`; `homePageId` on Site column plus inside `siteSchema` JSON.
- **No source changes** — docs-only planning; no packages, `schema.prisma`, migrations, auth, or save APIs.

## 3. Docs Created

| Doc | Purpose |
| --- | --- |
| `docs/database-schema-architecture-planning.md` | Durable Sprint 149 Prisma/PostgreSQL schema architecture planning |
| `docs/database-schema-architecture-planning-report.md` | Sprint 149 evidence |

## 4. Docs Updated

| Doc | Why |
| --- | --- |
| `README.md`, `docs/start-here.md`, `docs/documentation-map.md`, `docs/framework-backlog.md` | Sprint 149 complete; Sprint 150 pointer |
| `docs/database-storage-strategy-planning.md` | Schema planning complete; Sprint 150 recommendation |
| `docs/draft-save-boundary-planning.md` | Schema fit for PUT upsert; Sprint 150 recommendation |
| `docs/auth-provider-session-strategy-planning.md` | Adapter model alignment; dependency map |
| `docs/site-page-draft-data-model-planning.md` | Prisma model mapping; Sprint 150 next step |
| `docs/draft-persistence-architecture-planning.md` | Schema architecture cross-reference |
| `docs/public-usage-matrix.md` | Database schema architecture row |
| `docs/core-boundary.md` | Sprint 139–149 platform status alignment |

## 5. Planning Areas Covered

### Schema Architecture Purpose

Define Prisma schema blueprint before package install; supports future auth, ownership, draft save, and publish — no implementation now.

### Auth.js Adapter Models

Standard User/Account/Session/VerificationToken; Auth.js User.id is canonical app user; minimal app-specific User fields.

### Site Model

`id`, `ownerUserId`, `name`, `description`, `homePageId`, `status`, `siteSchema` Json, timestamps; slug/domain deferred.

### PageDraft Model

Full `pageSchema` Json; unique `(siteId, pageId)`; `updatedByUserId`, `lastSavedAt`; no status field v1.

### PublishedSnapshot Boundary

Future shape documented; excluded from first migration.

### Relations

User → Site → PageDraft; Restrict on User delete; Cascade Site → PageDrafts.

### Indexes And Unique Constraints

`Site.ownerUserId` index; `PageDraft` unique `(siteId, pageId)`; adapter uniques documented.

### JSON Payload Types And Versioning

Prisma Json → JSONB; optional `schemaVersion` later; app-layer validation before write.

### Enums / Status Fields

`SiteStatus`: `draft`, `archived` only v1; no PageDraft status.

### Migration Plan

Future order: install Prisma → schema.prisma → migrate init → generate → later Auth.js → later save API.

### Seed / Onboarding Data Creation

Runtime copy from TypeScript defaults; preserve seed page ids; all pages start as drafts.

### Query Patterns

List sites for user; load site+draft with owner check; upsert on save boundary key.

### Runtime / Deployment Constraints

Node runtime for DB routes; connection pooler for serverless; Edge avoided.

### Security / Authorization Fit

Owner checks via `Site.ownerUserId`; writer audit; no siteId-only trust.

### First Implementation Dependency

**Sprint 150 — Prisma Schema Scaffold** — install Prisma and add schema file before Auth.js or save wiring.

### Deferrals

Prisma install, Auth.js, migrations, save API, PublishedSnapshot, autosave, teams, domains — documented.

## 6. Guardrail Confirmation

Confirm:

- **No database:** Yes
- **No ORM:** Yes
- **No migrations:** Yes
- **No Prisma install:** Yes
- **No Auth.js install:** Yes
- **No auth:** Yes
- **No login/signup:** Yes
- **No sessions:** Yes
- **No middleware:** Yes
- **No persistence:** Yes
- **No save button:** Yes
- **No autosave:** Yes
- **No publish behavior:** Yes
- **No fake users/accounts/sessions:** Yes
- **No fake saved state:** Yes
- **No fake published state:** Yes
- **No fake account/user/database state:** Yes
- **No server actions:** Yes
- **No API save route:** Yes
- **No localStorage/sessionStorage/IndexedDB:** Yes
- **No route generation:** Yes
- **No CMS/admin/ecommerce:** Yes
- **No provider/contact implementation:** Yes
- **No drag/drop:** Yes
- **No move/reorder behavior:** Yes
- **No inline preview editing:** Yes
- **No wizard UI:** Yes
- **No editing for schema-demo:** Yes
- **No new editable section types:** Yes
- **No marketing-cta editing:** Yes
- **No FAQ/testimonials editing:** Yes
- **No repeatable field editing:** Yes
- **No style/layout editing:** Yes
- **No fake records:** Yes
- **No real client work:** Yes
- **docs/contributor-handoff.md not recreated:** Yes
- **/platform/editor preserved:** Yes
- **/platform/schema-demo preserved:** Yes
- **Editable hero scaffold preserved:** Yes
- **Editable page-hero scaffold preserved:** Yes
- **Existing page selection preserved:** Yes
- **Existing section selection preserved:** Yes
- **Existing selected preview feedback preserved:** Yes
- **Existing selected panel highlight/context preserved:** Yes
- **Existing panel layout order preserved:** Yes
- **Existing static routes preserved:** Yes
- **Contact 501 behavior preserved:** Yes

## 7. Verification Results

- **git status:** Clean after Sprint 149 doc commit
- **lint:** pass
- **typecheck:** pass
- **build:** pass
- **build route output:** `/platform/editor`, `/platform/schema-demo` present
- **removed-test search:** no matches under `src/`
- **HI Seas/source-artifact search:** no unexpected matches in `src/`
- **source-boundary search:** planning mentions in docs only; no implementation in `src/` or `package.json`
- **schema planning search:** documented in new planning doc + hub docs
- **forbidden implementation search:** no auth/database/ORM/save in `src/` or `package.json`
- **Prisma file check:** `schema.prisma` absent; `prisma/migrations` absent
- **schema-demo preservation search:** read-only; no auth/save/editable controls
- **existing editor behavior preservation search:** selection, panels, scaffolds visible
- **contributor handoff removal check:** absent as expected
- **contact/provider search:** 501 preserved; no provider SDK in package.json

## 8. Commit

- **Commit created:** Yes
- **Commit hash:** `8d179ef`
- **Commit message:** `docs(platform): plan database schema architecture`
- **Pushed to main:** Yes

## 9. Remaining Caveats / Follow-Up

- Managed Postgres vendor still not chosen.
- Connection pooler configuration deferred to implementation.
- PublishedSnapshot needs dedicated publish-architecture sprint before table design.
- GET load API, conflict 409, and validation warning catalog remain deferred from Sprint 147.
- `homePageId` dual storage requires app-layer sync discipline on metadata updates.

## 10. Recommended Sprint 150

**AtlasFront Sprint 150 — Prisma Schema Scaffold**

Schema architecture is concrete: adapter models, Site, PageDraft, indexes, and migration order are defined. The next safe step is installing Prisma, adding `schema.prisma` per this doc, and running the initial migration — without Auth.js wiring, save routes, or editor behavior changes. Auth Foundation Scaffold should follow once table shapes exist in source.
