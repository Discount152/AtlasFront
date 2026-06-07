# Editor Shell Selection And Panel Alignment Review

**Sprint 133 — durable review / cutline.** Evaluates the read-only editor shell after Sprint 132 section selection. Evidence: [`editor-shell-selection-panel-alignment-review-report.md`](editor-shell-selection-panel-alignment-review-report.md). Prior sprints: [`read-only-editor-section-selection-scaffold-report.md`](read-only-editor-section-selection-scaffold-report.md), [`read-only-editor-layout-tree-scaffold-report.md`](read-only-editor-layout-tree-scaffold-report.md).

Related: [`editor-shell-section-selection-planning.md`](editor-shell-section-selection-planning.md), [`editor-shell-architecture-planning.md`](editor-shell-architecture-planning.md).

---

## Review answer (summary)

| Question | Decision |
| -------- | -------- |
| **Is the selection loop healthy?** | **Yes** — URL → resolver → tree → context → panel highlight is coherent; no repair sprint. |
| **Biggest alignment friction?** | **Duplicate page navigation** — left tree page list + `SchemaPreviewShell` / `SchemaDemoPageNav` on `/platform/editor`. |
| **Panel order mismatch?** | Real but **mitigated** by selection highlight; fix after chrome cleanup via existing `getOrderedPageSections()`. |
| **Preview selected-section feedback?** | **Defer** — outline/click after chrome + panel order stable. |
| **Sprint 134?** | **Editor Chrome Navigation Cleanup** — hide/slim preview page nav on editor route only. |

**Sprint 133 does not implement source changes** — review only.

---

## 1. Selection loop review

### Current loop (Sprint 132)

```txt
URL ?page= / ?section=
  → resolveEditorShellPagePreview(page, section)
  → resolveEditorSectionSelection(page, section)
  → EditorLayoutTree (page + section links, aria-current)
  → EditorSelectedSectionContext (right rail header)
  → BuilderPagePanelModels (selectedSectionId highlight)
  → SchemaPageRenderer (full page, no selection coupling)
```

### Findings

| Check | Status |
| ----- | ------ |
| Page selection via `?page=` | Works; invalid page → home + message |
| Section selection via `?section=` | Works; invalid id → status message, no crash |
| Page links clear section | Yes — `buildEditorPageHref` omits `section` |
| Tree section links preserve page | Yes — `buildEditorSectionHref` |
| Server-only resolution | Yes — no `useState` / `useReducer` in editor |
| Preview non-interactive | Yes — no click/hover/outline handlers |

**Verdict:** Selection loop is **healthy enough to build on**. No Sprint 134 repair path unless manual QA finds regressions.

---

## 2. Preview chrome / page nav overlap

### Current state

| Surface | Page navigation |
| ------- | ----------------- |
| Left `EditorLayoutTree` | Vertical page list with `?page=` links |
| `SchemaPreviewShell` | Always renders `SchemaDemoPageNav` (horizontal wrap links) |

Both use the same seed pages and `pageNavBasePath="/platform/editor"` on the editor route.

### Problems

- **Duplicate affordance** — two page pickers in one workspace.
- **Visual noise** — preview chrome is tall (site copy + page card + nav) beside a product-oriented left rail.
- **Role confusion** — preview shell reads like schema-demo dev chrome inside the product shell.

### Decision

| Route | Page nav owner |
| ----- | -------------- |
| `/platform/editor` | **Left layout tree** (product shell) |
| `/platform/schema-demo` | **Keep** `SchemaDemoPageNav` in preview shell (dev scaffold) |

### Sprint 134 implementation direction (not Sprint 133)

Add optional prop to `SchemaPreviewShell`, e.g. `showPageNav?: boolean` (default `true` for schema-demo). Editor passes `showPageNav={false}`.

- Keep site name, page summary card, invalid messages in preview chrome.
- Do **not** remove nav from schema-demo.
- Do **not** add a second tree to schema-demo.

**Verdict:** Chrome nav overlap is the **clearest next source cleanup** — bounded, no editing/DnD risk.

---

## 3. Right panel order review

### Current state

| Surface | Order source |
| ------- | ------------ |
| `EditorLayoutTree` | `getPageLayoutZones` → containers → `getSectionsForContainer` |
| `BuilderPagePanelModels` | `page.sections.map` via `getBuilderPanelModelsForPage` (flat) |
| `SchemaPageRenderer` | Layout zone traversal (matches tree) |

Platform already provides `getOrderedPageSections(page)` in `layout-helpers.ts` — **not used** by builder panels yet.

### Confusion assessment

- On **`basic-business-home`** (explicit layout), tree order and flat `sections[]` may match or diverge depending on seed authoring.
- **Selection highlight** (`selectedSectionId` + `aria-current` on panel) reduces scan confusion — user does not need to match list index when a section is selected.
- Panel copy already states flat order vs layout — honest but repetitive.

### Decision

| Phase | Action |
| ----- | ------ |
| Sprint 134 | **Chrome cleanup** (higher visible friction) |
| Sprint 135 (candidate) | **Builder panel layout order alignment** — use `getOrderedPageSections` in `getBuilderPanelModelsForPage` or editor-only wrapper |
| Until then | Keep flat order; selection highlight sufficient |

**Verdict:** Panel order alignment is a **valid follow-up**, not blocking. Not recommended before chrome cleanup because nav duplication affects every session; order mismatch mainly hurts unselected browsing.

---

## 4. Preview selected-section feedback review

### Options evaluated

| Option | Sprint 133 decision |
| ------ | ------------------- |
| No preview feedback | **Current** — acceptable for read-only scaffold |
| Context label only | Already in right rail `EditorSelectedSectionContext` |
| Read-only preview outline | **Defer** — implies canvas/editor affordance early |
| Preview click selection | **Defer** — interaction sprint, not alignment |
| Hover outlines | **Defer** |

### Rationale for deferral

- Tree + panel already confirm selection without mutating render output.
- Outline/ring may read as “editable canvas” before chrome and panel order are stable.
- `SchemaPageRenderer` has no section-level wrapper ids exposed for outline targeting today — would need renderer/shell work.

**Verdict:** Defer preview outline/click until **after** Sprint 134 chrome cleanup and optional Sprint 135 panel order alignment. No separate planning-only sprint required first.

---

## 5. Missing metadata / unsupported section review

| Check | Status |
| ----- | ------ |
| Selectable if in `page.sections[]` | Yes |
| Tree shows “no builder metadata” | Yes — `metadataStatus` on section rows |
| Panel missing-metadata article | Yes — `BuilderPanelModelSummary` dashed border + message |
| Selected missing-metadata panel | Yes — highlight + “Selected ·” prefix |
| Renderer unsupported type | Out of registry scope; selection still allowed |

**Verdict:** Honest and sufficient. **No repair** needed.

---

## 6. URL / invalid state review

| Case | Behavior |
| ---- | -------- |
| Invalid `?page=` | Home + `invalidPageMessage` in preview chrome |
| Invalid `?section=` on valid page | `sectionSelection.status === "invalid"` + context message |
| `?section=` with no page param on home | Resolved against home page sections |
| Page change via tree | Section cleared (no `section` in page href) |
| Stale section after invalid page redirect | Section re-resolved against **displayed** page — wrong-page section → invalid if not on home page sections |

**Verdict:** Safe and honest. **No repair** needed.

---

## 7. Accessibility / honest UI review

| Expectation | Status |
| ----------- | ------ |
| Selected page | `aria-current="page"` on tree page `Link` |
| Selected section | `aria-current` on tree section `Link` and panel `article` |
| Real links only | Yes — Next.js `Link`, no fake buttons |
| No fake save/publish | Top bar + copy state read-only |
| No editable controls | Builder panels are text/metadata only |
| Status for invalid states | `role="status"` on context + preview messages |

**Verdict:** Meets read-only scaffold expectations.

---

## 8. Next source sprint decision

### Recommended: Sprint 134 — Editor Chrome Navigation Cleanup

**In scope**

- `SchemaPreviewShell`: optional `showPageNav` (default `true`)
- `ReadOnlyEditorShell`: pass `showPageNav={false}` to preview shell
- Verify schema-demo unchanged
- Honest copy if needed (“Page navigation: use layout tree”)

**Out of scope**

- Panel reorder, preview outline, preview click, editing, DnD, persistence

### Not recommended for Sprint 134

| Alternative | Why not now |
| ----------- | ----------- |
| Builder Panel Layout Order Alignment | Valid Sprint 135; highlight mitigates; helper exists but lower session friction than duplicate nav |
| Read-Only Selected Preview Feedback Planning | Defer until chrome + panel order stable; no blocker |
| Editor Shell Selection Repair | Loop is healthy |
| Pause / Business Direction | Unchanged |

---

## 9. Deferrals

- Preview click / hover selection
- Selected preview outline / ring
- Zone/container selection query params
- Panel layout-order sort (candidate Sprint 135)
- Drag-and-drop, move/reorder
- Editable controls, validation UX
- Draft/save/publish, auth, database, persistence
- CMS/admin/ecommerce/provider work

---

## Dependency map

```txt
Sprint 132: ?section= + tree + panel highlight (shipped)
Sprint 133: this review
Sprint 134 (next): editor chrome nav cleanup
Sprint 135 (candidate): panel layout order via getOrderedPageSections
Later: preview outline → click selection → editable panels → persistence → DnD
```

---

*Last updated: Sprint 133 — editor shell selection and panel alignment review.*
