# AtlasFront — contributor Handoff

**Audience:** New engineering contributor continuing platform work.  
**Rule:** Read §0–§3 before changing anything.

## 0. Filesystem map

| Path | Role |
| --- | --- |
| `F:\Frameworks` | Parent folder — reference only |
| **`F:\Frameworks\AtlasFront`** | **Canonical active repo — daily workspace** |
| `F:\Frameworks\hi-seas-lures-atlasfront` | Frozen HI Seas fork — do not extend |
| `F:\Frameworks\atlasfront-recipe-adoption-smoke` | Recipe smoke — not platform editor |
| `F:\Frameworks\atlasfront-validation-harbor-pine` | Client fork validation — not platform editor |

**Obsolete paths (do not use):** `C:\Users\ekfkn\OneDrive\Desktop\Framework`, `C:\Users\ekfkn\OneDrive\Desktop\Frameworks\AtlasFront`

## 1. Environment

- **Open folder:** `F:\Frameworks\AtlasFront`
- **Remote:** https://github.com/Discount152/AtlasFront.git — branch `main`
- **Package manager:** pnpm
- **Stack:** Next.js 16.2.6, React 19, TypeScript, Tailwind
- **Dev server (Windows):** `pnpm exec next dev --webpack` (avoid Turbopack panics)
- **If build fails oddly:** remove `.next` and retry
- **Keep repo on F:\** — avoid OneDrive copies

## 2. Product purpose

Self-service website platform (“Make it Disney”) for non-technical small businesses.

| Concept | Detail |
| --- | --- |
| Framework era | Frozen at tag `framework-era-final` |
| Direction | [`atlasfront-strategic-platform-direction.md`](atlasfront-strategic-platform-direction.md) |
| Builder plan | [`visual-builder-architecture-planning.md`](visual-builder-architecture-planning.md) |
| Guardrails | [`gated-work-registry.md`](gated-work-registry.md) — reference only |

**Current focus:** read-only editor shell at `/platform/editor`.  
**Not built:** editable controls, save/publish, auth, DB, DnD, generated customer routes.

**Hub docs:** [`start-here.md`](start-here.md), [`documentation-map.md`](documentation-map.md), [`../README.md`](../README.md)

## 3. Platform editor (current)

| URL | Purpose | Page nav |
| --- | --- | --- |
| `/platform/editor` | Product read-only shell | Left tree only |
| `/platform/schema-demo` | Dev primitive bench | Preview shell nav |

**URL selection (server-only):** `?page=`, `?section=` — no `useState` in editor.

**Key source:** `src/platform/editor/`, `src/platform/rendering/schema-preview-shell.tsx`, `src/platform/builder/panel/`, `src/platform/schema/layout-helpers.ts`

## 4. Sprint status (update after each push)

| Sprint | Title | Status |
| --- | --- | --- |
| 128–133 | Editor shell scaffold + review | On `main` |
| 134 | Editor chrome nav cleanup | On `main` |
| 135 | Builder panel layout order | On `main` |
| 136 | Read-only selected preview feedback planning | On `main` |
| 137 | Read-only selected preview feedback scaffold | On `main` |
| **138 (next)** | First editable panel architecture planning | Planned |

Reports: [`read-only-selected-preview-feedback-scaffold-report.md`](read-only-selected-preview-feedback-scaffold-report.md), [`editor-chrome-navigation-cleanup-report.md`](editor-chrome-navigation-cleanup-report.md), [`editor-panel-layout-order-alignment-report.md`](editor-panel-layout-order-alignment-report.md)

## 5. Guardrails

**Forbidden unless sprint explicitly allows:** editable inputs, client selection state, DnD, preview click-to-select, auth/DB/persistence, fake Saved/Published UI, customer route generation, breaking schema-demo or flat `PageSchema.sections[]`.

**Must preserve:** Contact API → HTTP 501 `CONTACT_DELIVERY_NOT_CONFIGURED`.

**Post-change greps:**

```powershell
Set-Location F:\Frameworks\AtlasFront
rg -n "showPageNav|sectionOrder|resolveEditorSectionSelection" src
rg -n "CONTACT_DELIVERY_NOT_CONFIGURED" src/app/api/contact
rg -n "useState|useReducer|onClick" src/platform/editor
```

## 6. Verification checklist

```powershell
Set-Location F:\Frameworks\AtlasFront
pnpm lint
pnpm typecheck
pnpm build
pnpm exec next dev --webpack
```

- `/platform/editor` — no page pills in center; tree nav works; panels in layout order
- `/platform/schema-demo` — preview nav + flat panel order unchanged
- `?section=` — tree + panel highlight still works

## 7. Recommended Sprint 136

**Read-Only Selected Preview Feedback** — passive outline/ring/label on selected section in center preview, driven by existing `?section=`; no click handlers, editing, DnD, or persistence.

---

*Last updated: after Sprint 134–135 push to `origin/main`.*
