# AtlasFront Sprint 135 Report — Builder Panel Layout Order Alignment

## 1. Preflight

- **Starting commit:** Sprint 134 — `feat(platform): clean up editor preview navigation`
- **Problem:** Right-panel builder models listed sections in flat `page.sections[]` order while the left layout tree and renderer follow zone → container → section traversal.
- **Source inspected:** `getBuilderPanelModelsForPage`, `BuilderPagePanelModels`, `getOrderedPageSections`, editor shell
- **Docs inspected:** Sprint 133 alignment review — panel order deferred until after chrome cleanup
- **Baseline checks:** `pnpm lint`, `typecheck`, `build` after implementation

## 2. Summary Of Implementation

- **Answer:** Yes — `/platform/editor` right panel now lists builder panel models in layout traversal order, matching the left tree. Schema-demo intentionally keeps flat order for dev reference.
- Added `sectionOrder?: "flat" | "layout"` to `getBuilderPanelModelsForPage` and `BuilderPagePanelModels`.
- Editor passes `sectionOrder="layout"`; `"layout"` uses existing `getOrderedPageSections(page)`.

## 3. Source Files Updated

| File | Why |
| --- | --- |
| `src/platform/builder/panel/get-builder-panel-model.ts` | `sectionOrder` option; `"layout"` → `getOrderedPageSections` |
| `src/platform/builder/panel/builder-page-panel-models.tsx` | `sectionOrder` prop; copy reflects layout vs flat mode |
| `src/platform/editor/read-only-editor-shell.tsx` | `sectionOrder="layout"` on `BuilderPagePanelModels` |

## 4. Docs Created

| Doc | Purpose |
| --- | --- |
| `docs/editor-panel-layout-order-alignment-report.md` | Sprint 135 evidence |

## 5. Docs Updated

| Doc | Why |
| --- | --- |
| `docs/framework-backlog.md`, `docs/start-here.md`, `docs/documentation-map.md`, `docs/core-boundary.md`, `docs/editor-shell-architecture-planning.md`, `docs/editor-shell-selection-panel-alignment-review.md`, `docs/public-usage-matrix.md` | Sprint 135 complete; Sprint 136 pointer |

## 6. Behavior Verified

| Check | Pass criteria |
| --- | --- |
| `/platform/editor` right panel | Section panel order matches layout tree traversal |
| `/platform/schema-demo` | Panels still flat `page.sections[]` order |
| Section selection | `?section=` highlight still works on selected panel |
| Unreferenced sections | Appended at end via `getOrderedPageSections` safety path |

## 7. Deferrals Preserved

- Editable controls, DnD, persistence, auth, preview click selection
- Preview selected-section outline/ring → Sprint 136 candidate

## 8. Commit

`feat(platform): align editor panel order with layout tree`

## 9. Recommended Sprint 136

**Read-Only Selected Preview Feedback** — passive outline, ring, or chrome label on the selected section in center preview, driven by existing `?section=` (no preview click handlers).
