# AtlasFront Sprint 134 Report — Editor Chrome Navigation Cleanup

## 1. Preflight

- **Starting commit:** `eac37f7` — `docs(platform): finalize Sprint 133 report metadata`
- **Working tree before changes:** Sprint 133 review docs on `origin/main`; editor shell had duplicate page navigation (left tree + preview shell nav)
- **Source inspected:** `ReadOnlyEditorShell`, `SchemaPreviewShell`, schema-demo route
- **Docs inspected:** [`editor-shell-selection-panel-alignment-review.md`](editor-shell-selection-panel-alignment-review.md) — recommended chrome cleanup before panel order
- **Baseline checks:** `pnpm lint`, `typecheck`, `build` after implementation

## 2. Summary Of Implementation

- **Answer:** Yes — `/platform/editor` no longer shows duplicate page nav in the center preview; the left layout tree is the sole page-switch surface. `/platform/schema-demo` unchanged.
- Added `SchemaPreviewShell.showPageNav` (default `true`).
- Editor passes `showPageNav={false}` and updated chrome copy directing users to the left tree.

## 3. Source Files Updated

| File | Why |
| --- | --- |
| `src/platform/rendering/schema-preview-shell.tsx` | `showPageNav?: boolean`; conditional `SchemaDemoPageNav` |
| `src/platform/editor/read-only-editor-shell.tsx` | `showPageNav={false}`; chrome description points to layout tree |

## 4. Docs Created

| Doc | Purpose |
| --- | --- |
| `docs/editor-chrome-navigation-cleanup-report.md` | Sprint 134 evidence |

## 5. Docs Updated

| Doc | Why |
| --- | --- |
| `docs/framework-backlog.md`, `docs/start-here.md`, `docs/documentation-map.md`, `docs/core-boundary.md`, `docs/editor-shell-architecture-planning.md`, `docs/editor-shell-selection-panel-alignment-review.md`, `docs/public-usage-matrix.md` | Sprint 134 complete; Sprint 135 pointer |

## 6. Behavior Verified

| Check | Pass criteria |
| --- | --- |
| `/platform/editor` | No horizontal page pills in center preview chrome |
| `/platform/editor` | Page links work in left layout tree |
| `/platform/schema-demo` | Page nav still visible (default `showPageNav`) |
| Section selection | `?section=` tree + panel highlight unchanged |

## 7. Deferrals Preserved

- Editable controls, DnD, persistence, auth, preview click selection
- Panel layout order alignment → Sprint 135

## 8. Commit

`feat(platform): clean up editor preview navigation`

## 9. Recommended Sprint 135

**Builder Panel Layout Order Alignment** — use `getOrderedPageSections` for builder panel list on `/platform/editor`.
