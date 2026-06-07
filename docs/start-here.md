# Start Here

**First document** to read when opening AtlasFront — for developers and contributors.

Full map: [`documentation-map.md`](documentation-map.md). Source-of-truth ownership: [`documentation-pruning-report.md`](documentation-pruning-report.md). Repo overview: [`../README.md`](../README.md).

**Navigation source-of-truth roles:** this doc (`start-here.md`) = **entry routing**; [`documentation-map.md`](documentation-map.md) = **documentation catalog**; [`client-delivery-workflow-index.md`](client-delivery-workflow-index.md) = **canonical ordered client workflow path**. The full client chain is maintained in the index, not duplicated here.

---

## Purpose

| Fact | Detail |
| ---- | ------ |
| **Product** | **AtlasFront** — reusable Next.js framework/library |
| **Not the product** | The starter/reference site at `/` (framework demo vehicle) |
| **Default workspace** | `Frameworks/AtlasFront` (this repo) |
| **HI Seas Lures** | **Frozen** feasibility proof in sibling `hi-seas-lures-atlasfront` — **not** active rebuild |
| **Road Repave Audit** | **Gated** — do not run now — [`road-repave-decision-gate.md`](road-repave-decision-gate.md) |
| **Stage D automation** | Deferred (config switching, runtime validation, presets, extraction, CLI) |

---

## Current Project Status

- **Phase 2:** **Closed (Sprint 079)** — [`phase-2-repeatability-closure-review.md`](phase-2-repeatability-closure-review.md)
- **Phase 3:** **Open (Sprint 080 planning)** — post-launch maintenance/update operating model — [`phase-3-maintenance-systems-planning.md`](phase-3-maintenance-systems-planning.md). Post-launch entry: [`post-launch-client-handoff-maintenance-intake.md`](post-launch-client-handoff-maintenance-intake.md)
- **Six homepage recipes** complete with preview index at `/recipes`
- **Manual recipe adoption** documented — no config-selected switching yet
- **Real client workflow** documented **end-to-end** — OS closed (097). **Before intake:** [`authorized-real-client-start-readiness-packet.md`](authorized-real-client-start-readiness-packet.md) → preflight → kickoff. Canonical path: [`client-delivery-workflow-index.md`](client-delivery-workflow-index.md). **Do not** treat polish/final-review reports as execution queues.
- **Product direction:** Self-service platform pivot (Sprint 110) — [`atlasfront-strategic-platform-direction.md`](atlasfront-strategic-platform-direction.md), [`visual-builder-architecture-planning.md`](visual-builder-architecture-planning.md). Framework era: tag **`framework-era-final`**. **Sprint 134–137 on `main`:** editor hides duplicate preview page nav ([`editor-chrome-navigation-cleanup-report.md`](editor-chrome-navigation-cleanup-report.md)); panel list follows layout order ([`editor-panel-layout-order-alignment-report.md`](editor-panel-layout-order-alignment-report.md)); passive selected-section preview feedback ([`read-only-selected-preview-feedback-scaffold-report.md`](read-only-selected-preview-feedback-scaffold-report.md)); schema-demo unchanged. **Next:** Sprint 138 — first editable panel architecture planning. Schema-demo stays dev-only. Workflow-doc polish **stopped**. Real-client go/no-go **deferred**.
- **HI Seas** (048–053): feasibility fork through static `/shop`; **frozen** Sprint 053
- **Road Repave:** Sprint 055 decision — **keep gated**
- **Contact:** 501 stub; provider not selected
- **Build health:** `pnpm lint`, `typecheck`, `build` expected to pass on `main`

---

## Start Here By Task

### I am reviewing project direction

- [`project-direction.md`](project-direction.md)
- [`framework-roadmap.md`](framework-roadmap.md)
- [`phase-2-product-priorities.md`](phase-2-product-priorities.md)
- [`framework-backlog.md`](framework-backlog.md)
- [`post-hi-seas-roadmap-recenter.md`](post-hi-seas-roadmap-recenter.md) — default work after HI Seas freeze

### I am planning the next sprint

- [`sprint-decision-checklist.md`](sprint-decision-checklist.md)
- [`core-backlog-review.md`](core-backlog-review.md) — latest backlog review + recommended next sprint
- [`implementation-rules.md`](implementation-rules.md)
- [`framework-backlog.md`](framework-backlog.md)
- [`road-repave-decision-gate.md`](road-repave-decision-gate.md) — before Stage D work

### I am starting a client project

**Canonical ordered path:** [`client-delivery-workflow-index.md`](client-delivery-workflow-index.md) — follow its execution-order table (steps 1–12) with stop/continue conditions. The full chain runs: intake → style direction → proposal/scope → scope approval → fork start gate → dry-run → implementation handoff → sprint report → preview feedback → QA/blocker triage → launch readiness → launch sign-off → go-live decision → deploy → post-launch handoff → maintenance/update intake.

Key entry docs (the index links the rest in order):

1. [`first-real-client-readiness-gate.md`](first-real-client-readiness-gate.md) — **stop** if Not Ready
1a. [`authorized-real-client-start-readiness-packet.md`](authorized-real-client-start-readiness-packet.md) — **Go** before preflight; filled copy in private workspace only; **no** fake client
1b. [`real-client-engagement-preflight-packet.md`](real-client-engagement-preflight-packet.md) — before intake; private filled copy; **stop** if preflight stop conditions
2. [`real-client-kickoff-packet.md`](real-client-kickoff-packet.md) + [`client-intake-packet.md`](client-intake-packet.md) — primary kickoff + field companion ([`real-client-engagement-intake-packet-final-review-report.md`](real-client-engagement-intake-packet-final-review-report.md)); **stop** if intake stop conditions
3. [`client-style-direction-intake.md`](client-style-direction-intake.md) → [`client-proposal-scope-summary-template.md`](client-proposal-scope-summary-template.md) → [`client-approval-signoff-workflow.md`](client-approval-signoff-workflow.md) — scope review + approval record
4. [`client-delivery-workflow-index.md`](client-delivery-workflow-index.md) — **canonical** stage map + stop/continue table (fork → implementation → preview → QA → launch sign-off → go-live → deploy → post-launch → maintenance)

Workflow polish references: [`manual-workflow-polish-report.md`](manual-workflow-polish-report.md) (059); [`docs-workflow-operating-system-final-polish-report.md`](docs-workflow-operating-system-final-polish-report.md) (096 whole-system).

**Do not** default to HI Seas unless explicitly reauthorized.

### I am handling post-launch maintenance

**After go-live** — not a new delivery project; use Phase 3 operating model.

1. [`phase-3-maintenance-systems-planning.md`](phase-3-maintenance-systems-planning.md) — lanes, classification
2. [`client-fork-upkeep-upstream-update-strategy.md`](client-fork-upkeep-upstream-update-strategy.md) — fork upkeep / upstream ports (Lane E)
3. [`framework-candidate-capture-workflow.md`](framework-candidate-capture-workflow.md) — reusable signals → backlog (Lane F)
4. [`post-launch-client-handoff-maintenance-intake.md`](post-launch-client-handoff-maintenance-intake.md) — §32–§35; MNT §14–§30; plan §27a / report §12e
5. [`client-change-request-workflow.md`](client-change-request-workflow.md) — if scope changes (not routine tweaks)
6. [`gated-work-registry.md`](gated-work-registry.md) — what not to auto-start (automation, CMS, provider, etc.)

Work in **client fork**; do not add filled maintenance records to AtlasFront main.

### I am choosing a homepage recipe

- Browse **`/recipes`** in this repo (framework reference only)
- [`client-homepage-recipes.md`](client-homepage-recipes.md)
- [`homepage-recipe-adoption-guide.md`](homepage-recipe-adoption-guide.md)
- [`recipe-content-contract-audit.md`](recipe-content-contract-audit.md)
- [`recipe-validation-strategy.md`](recipe-validation-strategy.md)

Adopt in **client fork** — do not replace AtlasFront main `/`.

### I am handling visual direction

- [`client-style-direction-intake.md`](client-style-direction-intake.md) — **client-facing** style questions (before fork)
- [`visual-preset-strategy.md`](visual-preset-strategy.md)
- [`manual-visual-preset-adoption.md`](manual-visual-preset-adoption.md)
- [`visual-qa-checklist.md`](visual-qa-checklist.md)
- [`token-change-safety-gate.md`](token-change-safety-gate.md)
- [`theme-token-audit.md`](theme-token-audit.md)

### I am handling assets

- [`asset-starter-pack.md`](asset-starter-pack.md)
- [`social-preview-and-favicon-guide.md`](social-preview-and-favicon-guide.md)
- [`assets-and-media.md`](assets-and-media.md)

### I am handling contact delivery

- [`contact-provider-contract.md`](contact-provider-contract.md)
- [`contact-provider-selection-criteria.md`](contact-provider-selection-criteria.md)
- [`contact-delivery-launch-decision-gate.md`](contact-delivery-launch-decision-gate.md)

AtlasFront main: **501 stub** until provider sprint in client fork when required.

### I am reviewing HI Seas

- [`client-kickoffs/hi-seas-lures-feasibility-freeze.md`](client-kickoffs/hi-seas-lures-feasibility-freeze.md) — **read first**
- [`client-kickoffs/hi-seas-lures-feasibility-lessons.md`](client-kickoffs/hi-seas-lures-feasibility-lessons.md)
- [`post-hi-seas-roadmap-recenter.md`](post-hi-seas-roadmap-recenter.md)

**Do not continue HI Seas implementation** unless the user explicitly reauthorizes full rebuild. Client code lives in `hi-seas-lures-atlasfront`, not this repo.

### I am considering Road Repave

- [`road-repave-audit-plan.md`](road-repave-audit-plan.md) — what the audit is
- [`road-repave-decision-gate.md`](road-repave-decision-gate.md) — **current decision: keep gated**

The audit is **not** active. Do not create `phase-2-road-repave-audit.md` or run repave without authorization.

---

## Current Gated Work

**Full registry:** [`gated-work-registry.md`](gated-work-registry.md) — canonical list; sprint prompts should reference it instead of repeating every item.

Do not start without explicit sprint authorization and gate checks:

| Item | Gate doc |
| ---- | -------- |
| Road Repave Audit **execution** | [`road-repave-decision-gate.md`](road-repave-decision-gate.md) |
| Config-selected recipe switching | Repave + repeated fork friction |
| Runtime validation helpers | Repave + validation strategy |
| Static visual preset token files | Repave + manual preset evidence |
| Contact provider implementation | Launch gate + provider choice |
| Package extraction | Repave + 2–3 forks |
| Generator / CLI | Repave + documented pain |
| CMS / admin / auth / ecommerce in Core | Module governance |
| Motion / interactive sections | Repeated client need |
| **HI Seas full rebuild** | [`hi-seas-lures-feasibility-freeze.md`](client-kickoffs/hi-seas-lures-feasibility-freeze.md) |

---

## Before Starting Any Sprint

- [ ] Read [`sprint-decision-checklist.md`](sprint-decision-checklist.md)
- [ ] For client work: confirm workflow **stage** and **stop condition** ([`client-delivery-workflow-index.md`](client-delivery-workflow-index.md))
- [ ] Confirm workspace is **AtlasFront main** (unless user names a client fork + authorization)
- [ ] Classify work: framework / Core / client fork / evidence-only / future-only
- [ ] If Stage D: check [`road-repave-decision-gate.md`](road-repave-decision-gate.md)
- [ ] Do not treat frozen HI Seas as the active target
- [ ] Run `pnpm lint`, `pnpm typecheck`, `pnpm build` when code changes occur

---

*Sprint 134–137 on `main` — editor preview nav hidden; panel order matches layout tree; passive preview section marker on ?section=. Next: Sprint 138 editable panel planning. No editing/DnD/persistence yet. Real-client go/no-go deferred.*
