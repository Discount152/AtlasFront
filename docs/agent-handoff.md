# AtlasFront — contributor Handoff (Sprint 134 → 143 Complete)

**Created:** After Sprint 143 push on `origin/main`.  
**Rule:** Read **§0–§2** before changing anything. Implement **§12 (Sprint 144)** only when explicitly tasked.

---

## §0. One-minute truth table

| Fact | Value |
| ---- | ----- |
| **Canonical repo root** | `F:\Frameworks\AtlasFront` |
| **Remote / branch** | https://github.com/Discount152/AtlasFront.git — `main` |
| **Next sprint** | **144 — Auth And Site Ownership Architecture Planning** (planned) |
| **`origin/main` HEAD** | `ec73552` — `docs(platform): sync contributor handoff HEAD after Sprint 143 push` |
| **engineering workspace** | Must open **`F:\Frameworks\AtlasFront`** — not OneDrive paths |
| **Contact API** | HTTP **501** `CONTACT_DELIVERY_NOT_CONFIGURED` — do not change |

**Obsolete paths — never use for work:**

- `C:\Users\ekfkn\OneDrive\Desktop\Framework` (empty shell; old chat may still bind here)
- `C:\Users\ekfkn\OneDrive\Desktop\Frameworks\AtlasFront` (disk-full migration source)

---

## §1. Filesystem map

| Path | Role |
| --- | --- |
| `F:\Frameworks` | Parent folder — siblings listed below |
| **`F:\Frameworks\AtlasFront`** | **Only active repo** — all sprints, commits, dev server |
| `F:\Frameworks\hi-seas-lures-atlasfront` | **Frozen** HI Seas fork — do not extend |
| `F:\Frameworks\atlasfront-recipe-adoption-smoke` | Recipe smoke — not platform editor |
| `F:\Frameworks\atlasfront-validation-harbor-pine` | Client fork validation — not platform editor |

---

## §2. Environment and dev commands

```powershell
Set-Location F:\Frameworks\AtlasFront
pnpm install          # if node_modules missing
pnpm lint
pnpm typecheck
pnpm build
pnpm exec next dev --webpack   # Windows: avoid Turbopack panics
```

| Item | Detail |
| ---- | ------ |
| Package manager | pnpm |
| Next.js | 16.2.6 |
| React | 19.2.4 |
| TypeScript | strict (`pnpm typecheck`) |
| Path alias | `@/*` → `src/*` |
| If build fails oddly | Delete `.next` and retry |

**Dev URLs:**

- Editor: http://localhost:3000/platform/editor
- Schema demo: http://localhost:3000/platform/schema-demo
- Hero smoke: http://localhost:3000/platform/editor?section=hero-main
- Page-hero smoke: http://localhost:3000/platform/editor?page=page-lead-generation-home&section=page-hero-main

---

## §3. Product context (unchanged)

AtlasFront is a self-service website platform (“Make it Disney”) for non-technical small businesses.

| Concept | Detail |
| ------- | ------ |
| Framework era | Frozen at git tag `framework-era-final` |
| Strategic direction | [`atlasfront-strategic-platform-direction.md`](atlasfront-strategic-platform-direction.md) |
| Builder architecture | [`visual-builder-architecture-planning.md`](visual-builder-architecture-planning.md) |
| Gated work | [`gated-work-registry.md`](gated-work-registry.md) — reference only; do not paste full list into sprints |
| Hub entry | [`start-here.md`](start-here.md), [`documentation-map.md`](documentation-map.md), [`../README.md`](../README.md) |

**Workflow-doc polishing:** stopped. **Real-client go/no-go:** deferred. **HI Seas:** frozen.

---

## §4. Editor shell baseline (Sprints 128–133 — already on `main` before this handoff)

These sprints are **prerequisites** for 134–138. Do not break them.

| Sprint | What shipped |
| ------ | ------------ |
| **128** | `/platform/editor` route + `ReadOnlyEditorShell` (top bar, preview, right panel) |
| **130** | Left `EditorLayoutTree` — site → pages → zones → containers → sections |
| **132** | URL `?section=` — tree links, `EditorSelectedSectionContext`, panel highlight |
| **133** | Docs-only alignment review — chose chrome cleanup (134) then panel order (135) then preview feedback (136–137) |

**Selection model (still authoritative):**

```txt
/platform/editor?page=<pageId>&section=<sectionId>
  → src/app/platform/editor/page.tsx (server)
  → resolveEditorShellPagePreview(pageParam, sectionParam)
  → resolveEditorSectionSelection(page, sectionId)
  → ReadOnlyEditorShell (server component — no useState for selection)
```

**Key modules (128–133):**

- `src/app/platform/editor/page.tsx`
- `src/platform/editor/read-only-editor-shell.tsx`
- `src/platform/editor/editor-shell-page-preview.ts`
- `src/platform/editor/section-selection/editor-section-selection.ts`
- `src/platform/editor/layout-tree/*`
- `src/platform/builder/panel/*` (read-only panel models)

**Reports:** [`read-only-editor-shell-route-scaffold-report.md`](read-only-editor-shell-route-scaffold-report.md), [`read-only-editor-layout-tree-scaffold-report.md`](read-only-editor-layout-tree-scaffold-report.md), [`read-only-editor-section-selection-scaffold-report.md`](read-only-editor-section-selection-scaffold-report.md), [`editor-shell-selection-panel-alignment-review-report.md`](editor-shell-selection-panel-alignment-review-report.md)

---

## §5. Sprint 134 — Editor Chrome Navigation Cleanup

**Status:** Shipped on `main`.  
**Feature commit:** `6abaeec` — `feat(platform): clean up editor preview navigation`  
**Report:** [`editor-chrome-navigation-cleanup-report.md`](editor-chrome-navigation-cleanup-report.md) (expanded in `ceb5d00`)

### Problem

Duplicate page navigation: left layout tree **and** `SchemaDemoPageNav` pills inside center preview on `/platform/editor`.

### Solution

| File | Change |
| ---- | ------ |
| `src/platform/rendering/schema-preview-shell.tsx` | Added `showPageNav?: boolean` (default `true`); conditionally render `SchemaDemoPageNav` |
| `src/platform/editor/read-only-editor-shell.tsx` | `showPageNav={false}`; chrome copy points to left tree |

### Behavior today

| Route | Page nav |
| ----- | -------- |
| `/platform/editor` | **Left tree only** — no horizontal page pills in preview |
| `/platform/schema-demo` | **Unchanged** — preview shell nav visible (default `showPageNav`) |

### Preserved

`?page=`, `?section=`, tree links, panel highlight, full-page render.

---

## §6. Sprint 135 — Builder Panel Layout Order Alignment

**Status:** Shipped on `main`.  
**Feature commit:** `e273dbd` — `feat(platform): align editor panel order with layout tree`  
**Report:** [`editor-panel-layout-order-alignment-report.md`](editor-panel-layout-order-alignment-report.md) (expanded in `ceb5d00`)

### Problem

Right panel listed sections in flat `page.sections[]` order; left tree and renderer used layout zone → container → section order.

### Solution

| File | Change |
| ---- | ------ |
| `src/platform/builder/panel/get-builder-panel-model.ts` | `sectionOrder?: "flat" \| "layout"`; `"layout"` uses `getOrderedPageSections(page)` |
| `src/platform/builder/panel/builder-page-panel-models.tsx` | `sectionOrder` prop; header copy reflects mode |
| `src/platform/editor/read-only-editor-shell.tsx` | `sectionOrder="layout"` on `BuilderPagePanelModels` |

### Behavior today

| Route | Panel order |
| ----- | ----------- |
| `/platform/editor` | **Layout traversal** — matches left tree |
| `/platform/schema-demo` | **Flat** `page.sections[]` (default) |

**Note:** Sprints 134 and 135 both touched `read-only-editor-shell.tsx`; commits were split via `git add -p`.

---

## §7. Sprint 136 — Read-Only Selected Preview Feedback Planning

**Status:** Docs-only — shipped on `main`.  
**Commits:** `809828f` (planning), `4ad0743` (report metadata)  
**Docs:** [`read-only-selected-preview-feedback-planning.md`](read-only-selected-preview-feedback-planning.md), [`read-only-selected-preview-feedback-planning-report.md`](read-only-selected-preview-feedback-planning-report.md)

### Planning decisions (implemented in Sprint 137)

- Passive outline/ring + read-only label on selected section wrapper
- Optional `selectedSectionId` on `SchemaPageRenderer` — **editor only**
- `SchemaSectionShell` gets `sectionId` + `data-schema-section-id`
- No preview click, hover, auto-scroll, DnD, editing, persistence
- Schema-demo unchanged

**No source changes in Sprint 136.**

---

## §8. Sprint 137 — Read-Only Selected Preview Feedback Scaffold

**Status:** Shipped on `main`.  
**Feature commit:** `df823d2` — `feat(platform): scaffold read-only selected preview feedback`  
**Report:** [`read-only-selected-preview-feedback-scaffold-report.md`](read-only-selected-preview-feedback-scaffold-report.md)

### Solution

| File | Change |
| ---- | ------ |
| `src/platform/rendering/schema-section-shell.tsx` | `sectionId`, `isSelected`; `data-schema-section-id`, `data-selected-section`; passive ring + “Selected section · read-only” label |
| `src/platform/rendering/schema-page-renderer.tsx` | Optional `selectedSectionId?: string \| null`; passes id + selection into every `SchemaSectionShell` |
| `src/platform/editor/read-only-editor-shell.tsx` | `selectedSectionId={selectedSectionId}` on `SchemaPageRenderer` |

### Selection loop (complete after 137)

```txt
URL ?section=
  → resolveEditorSectionSelection
  → left tree highlight (aria-current)
  → EditorSelectedSectionContext (right rail)
  → BuilderPagePanelModels highlight (layout order)
  → SchemaPageRenderer(selectedSectionId) → SchemaSectionShell ring/label
```

### Smoke test

```
/platform/editor?section=faq-preview-main
```

- Tree + panel highlight (Sprint 132)
- Center preview shows ring + “Selected section · read-only” on matching section (Sprint 137)

### Still deferred after 137

- Auto-scroll into view
- Preview click selection
- Editable controls, DnD, persistence, auth

---

## §9. Sprint 138 — First Editable Panel Architecture Planning

**Status:** Docs-only — shipped on `main`.  
**Commits:** `44cd22f` (planning), `27cc43e` (report metadata)  
**Docs:** [`first-editable-panel-architecture-planning.md`](first-editable-panel-architecture-planning.md), [`first-editable-panel-architecture-planning-report.md`](first-editable-panel-architecture-planning-report.md)

### Planning decisions (for Sprint 139 — not yet implemented)

| Decision | Choice |
| -------- | ------ |
| Purpose | Architecture proof — metadata → controls → draft → preview; **not** CMS/save/publish |
| First section type | **`hero`** (`page-hero` follows later) |
| First fields | `props.eyebrow`, `props.title`, `props.description` only |
| State | Isolated **client draft** — `structuredClone` of server `PageSchema`; **no** DB/save/autosave |
| Preview | **Live local preview** from draft; copy: *temporary / not saved* |
| Validation | Local required warnings; `parseHeroSectionProps` remains render safety net |
| Selection | Editable UI only when URL-selected section `type === "hero"` |
| New code paths | `src/platform/editor/editing/` + `src/platform/builder/editable-panel/` |
| Schema-demo | **No** editable controls |

**No source changes in Sprint 138.** `src/platform/` still has **no `"use client"`** in editor paths.

---

## §10. Sprint 139 — First Editable Hero Panel Scaffold

**Status:** Shipped on `main`.  
**Feature commit:** `feat(platform): scaffold editable hero panel`  
**Report:** [`first-editable-hero-panel-scaffold-report.md`](first-editable-hero-panel-scaffold-report.md)

### What shipped

| Item | Detail |
| ---- | ------ |
| `EditorDraftWorkspace` | Client island — center preview + right panel; `structuredClone` draft |
| `EditableHeroSectionPanel` | Hero eyebrow/title/description inputs only |
| Draft reset | `key={page.id}-${selectedSectionId ?? "none"}` on workspace |
| Right rail | Selected hero slot **replaces** read-only summary — no duplicate |
| Preview | Live from `draftPage`; temporary/not-saved copy when hero selected |
| Unchanged | `page.tsx`, `editor-shell-page-preview.ts`, `builder/panel/*`, schema-demo |

### Manual QA

```
/platform/editor?section=hero-main   → edit hero, live preview, refresh loses changes
/platform/editor?section=faq-preview-main → read-only
/platform/schema-demo → no editable controls
```

---

## §11. Sprint 140 — Editable Hero Panel Review And Draft Boundary

**Status:** Shipped on `main` (docs-only).  
**Commit:** `docs(platform): review editable hero draft boundary`  
**Docs:** [`editable-hero-panel-review-draft-boundary.md`](editable-hero-panel-review-draft-boundary.md), [`editable-hero-panel-review-draft-boundary-report.md`](editable-hero-panel-review-draft-boundary-report.md)

### Review verdict

- Editable hero / local draft boundary is **healthy** — no repair needed.
- Client state confined to workspace + editable hero panel.
- Draft reset on page/section navigation is intentional and acceptable.
- **Recommend Sprint 141:** page-hero editable scaffold (same three text fields).

---

## §12. Sprint 144 — Next (when tasked)

**Name:** AtlasFront Sprint 144 — Auth And Site Ownership Architecture Planning  
Docs-only: who owns sites, who may save drafts — prerequisite for honest persistence. See [`draft-persistence-architecture-planning.md`](draft-persistence-architecture-planning.md).

---

## §13. Current `/platform/editor` architecture (post–Sprint 141; persistence planned Sprint 143)

```txt
┌─────────────────────────────────────────────────────────────────┐
│ EditorShellTopBar (server) — no save/publish                     │
├──────────────┬──────────────────────────────────────────────────┤
│ EditorLayout │ EditorDraftWorkspace (client island)              │
│ Tree (server)│  SchemaPreviewShell + SchemaPageRenderer(draft)  │
│ URL ?page=   │  Selected section context + panel orchestration  │
│ URL ?section=│  Hero selected → EditableHeroSectionPanel        │
│ aria-current │  Other sections → read-only BuilderPanelSummary  │
└──────────────┴──────────────────────────────────────────────────┘
```

| Region | Server/client | Selection / content |
| ------ | ------------- | ------------------- |
| Top bar | Server | — |
| Left tree | Server | URL `Link`s |
| Center preview | Client (draft) | `draftPage` + URL `selectedSectionId` |
| Right panel | Client (draft) | Hero editable or read-only summaries |

---

## §14. Git commit chain (Sprint 134 → 143)

Newest first (all on `origin/main`):

| Commit | Message |
| ------ | ------- |
| `ec73552` | `docs(platform): sync contributor handoff HEAD after Sprint 143 push` |
| `68e46d3` | `docs(platform): finalize Sprint 143 report metadata` |
| `5336aba` | `docs(platform): plan draft persistence architecture` |
| `01b213e` | `docs(platform): update Sprint 142 report commit metadata` |
| `37698a6` | `feat(platform): scaffold editable page hero panel` |
| `27cc43e` | `docs(platform): finalize Sprint 138 report metadata` |
| `44cd22f` | `docs(platform): plan first editable panel architecture` |
| `07c9e43` | `docs(platform): finalize Sprint 137 report metadata` |
| `df823d2` | `feat(platform): scaffold read-only selected preview feedback` |
| `4ad0743` | `docs(platform): finalize Sprint 136 report metadata` |
| `809828f` | `docs(platform): plan read-only selected preview feedback` |
| `ceb5d00` | `docs(platform): finalize Sprint 134 and 135 report metadata` |
| `3d44007` | `docs(platform): finalize Sprint 134 and 135 report metadata` (prior contributor) |
| `e273dbd` | `feat(platform): align editor panel order with layout tree` |
| `6abaeec` | `feat(platform): clean up editor preview navigation` |

**Baseline before Sprint 134:** `eac37f7` (Sprint 133 report metadata)

**Uncommitted / unpushed work:** None at handoff time.

---

## §15. Guardrails (always)

### Forbidden unless sprint explicitly allows

- Editable inputs (allowed starting Sprint 139 for hero only)
- Client selection state for **page/section pick** (URL remains source of truth for selection)
- Preview click-to-select
- DnD, move/reorder, grab handles
- Save, autosave, publish, fake draft/synced UI
- Auth, database, persistence, multi-tenant
- Route generation, deploy system
- CMS/admin/ecommerce/provider contact
- Breaking `/platform/schema-demo`
- Breaking flat `PageSchema.sections[]` compatibility
- New dependencies without justification

### Must preserve

- Contact API → **501** `CONTACT_DELIVERY_NOT_CONFIGURED`
- `/platform/editor` and `/platform/schema-demo` routes
- Editor page selection (`?page=`)
- Editor section selection (`?section=`)
- Sprint 134 `showPageNav={false}` on editor
- Sprint 135 `sectionOrder="layout"` on editor panels
- Sprint 137 preview passive marker via `selectedSectionId`
- Static starter routes and recipe pages

### Post-change verification greps

```powershell
Set-Location F:\Frameworks\AtlasFront
rg -n "showPageNav|sectionOrder|selectedSectionId|data-schema-section-id" src/platform
rg -n "CONTACT_DELIVERY_NOT_CONFIGURED" src/app/api/contact
rg -n "useState|useReducer" src/platform/editor   # expect matches only after Sprint 139 in editing/
pnpm lint; pnpm typecheck; pnpm build
```

---

## §16. Smoke test checklist (current behavior)

| Check | URL / action | Expected |
| ----- | ------------ | -------- |
| Editor loads | `/platform/editor` | Four regions; no center page pills |
| Page nav | Left tree page links | `?page=` works; clears section |
| Layout order | Right panel section order | Matches left tree |
| Section select | `?section=faq-preview-main` | Tree + panel + preview ring |
| Invalid section | `?section=not-real` | Status message; no preview ring |
| Schema-demo nav | `/platform/schema-demo` | Page pills visible in preview |
| Schema-demo panels | `/platform/schema-demo` | Flat section order copy |
| Contact | POST `/api/contact` | 501 (unchanged) |

---

## §17. Key documentation index (Sprint 134+)

| Sprint | Durable doc | Report |
| ------ | ----------- | ------ |
| 134 | — | [`editor-chrome-navigation-cleanup-report.md`](editor-chrome-navigation-cleanup-report.md) |
| 135 | — | [`editor-panel-layout-order-alignment-report.md`](editor-panel-layout-order-alignment-report.md) |
| 136 | [`read-only-selected-preview-feedback-planning.md`](read-only-selected-preview-feedback-planning.md) | [`read-only-selected-preview-feedback-planning-report.md`](read-only-selected-preview-feedback-planning-report.md) |
| 137 | (planning doc updated) | [`read-only-selected-preview-feedback-scaffold-report.md`](read-only-selected-preview-feedback-scaffold-report.md) |
| 138 | [`first-editable-panel-architecture-planning.md`](first-editable-panel-architecture-planning.md) | [`first-editable-panel-architecture-planning-report.md`](first-editable-panel-architecture-planning-report.md) |
| 139 | planning doc §14 | [`first-editable-hero-panel-scaffold-report.md`](first-editable-hero-panel-scaffold-report.md) |
| 140 | [`editable-hero-panel-review-draft-boundary.md`](editable-hero-panel-review-draft-boundary.md) | [`editable-hero-panel-review-draft-boundary-report.md`](editable-hero-panel-review-draft-boundary-report.md) |
| 141 | — | [`editable-page-hero-panel-scaffold-report.md`](editable-page-hero-panel-scaffold-report.md) |
| 142 | [`editable-text-panels-review-persistence-cutline.md`](editable-text-panels-review-persistence-cutline.md) | [`editable-text-panels-review-persistence-cutline-report.md`](editable-text-panels-review-persistence-cutline-report.md) |
| 143 | [`draft-persistence-architecture-planning.md`](draft-persistence-architecture-planning.md) | [`draft-persistence-architecture-planning-report.md`](draft-persistence-architecture-planning-report.md) |
| 144 (next) | — | auth and site ownership architecture planning |

**Architecture context:** [`editor-shell-architecture-planning.md`](editor-shell-architecture-planning.md), [`editor-shell-section-selection-planning.md`](editor-shell-section-selection-planning.md), [`editor-shell-selection-panel-alignment-review.md`](editor-shell-selection-panel-alignment-review.md)

---

## §18. Migration and chat workspace notes

1. Repo was copied from OneDrive to **`F:\Frameworks\AtlasFront`** after disk-full incident during Sprint 134.
2. **`move_agent_to_root`** to `F:\` fails on long-running chats (engineering “Missing blob” migration error) — manual **File → Open Folder → `F:\Frameworks\AtlasFront`** required.
3. An older contributor chat may still bind to `C:\Users\ekfkn\OneDrive\Desktop\Framework` (empty) — file links in that chat will not open; work on `F:\` via absolute paths still applied correctly.
4. **This handoff supersedes** any earlier `contributor-handoff.md` content that referenced Sprint 136 as “next” or omitted Sprints 137–138.

---

## §19. Work transfer checklist for new contributor

Before starting Sprint 144, confirm:

- [ ] engineering workspace root is `F:\Frameworks\AtlasFront`
- [ ] `git status` clean; on `main` at Sprint 143 commit or newer
- [ ] `pnpm lint && pnpm typecheck && pnpm build` pass
- [ ] Read [`draft-persistence-architecture-planning.md`](draft-persistence-architecture-planning.md)
- [ ] No save/auth/database until ownership planned

**Paste into new contributor first message:**

```txt
Continue AtlasFront platform editor work from docs/contributor-handoff.md.
Workspace: F:\Frameworks\AtlasFront. Sprints 134–143 complete.
Next: Sprint 144 — Auth And Site Ownership Architecture Planning.
```

---

*Last updated: Sprint 143 complete on `origin/main`. Next: Sprint 144.*
