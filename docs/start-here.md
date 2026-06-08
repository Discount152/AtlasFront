# Start Here

**First document** to read when opening AtlasFront — for developers and contributors.

Full map: [`documentation-map.md`](documentation-map.md). Source-of-truth ownership: [`documentation-pruning-report.md`](documentation-pruning-report.md). Repo overview: [`../README.md`](../README.md).

**Navigation source-of-truth roles:** this doc (`start-here.md`) = **entry routing**; [`documentation-map.md`](documentation-map.md) = **documentation catalog**; [`client-delivery-workflow-index.md`](client-delivery-workflow-index.md) = **canonical ordered client workflow path**. The full client chain is maintained in the index, not duplicated here.

---

## Purpose

| Fact | Detail |
| ---- | ------ |
| **Product** | **AtlasFront** — self-service website platform (“Make it Disney”) on a reusable Next.js foundation |
| **Active direction** | Platform editor + schema-driven builder — [`atlasfront-strategic-platform-direction.md`](atlasfront-strategic-platform-direction.md) |
| **Not the product** | The starter/reference site at `/` (framework demo vehicle) |
| **Default workspace** | `Frameworks/AtlasFront` (this repo) |
| **Dev proofs** | [`/platform/editor`](http://localhost:3000/platform/editor), [`/platform/schema-demo`](http://localhost:3000/platform/schema-demo) |
| **Road Repave Audit** | **Gated** — do not run now — [`road-repave-decision-gate.md`](road-repave-decision-gate.md) |
| **Stage D automation** | Deferred (config switching, runtime validation, presets, extraction, CLI) |

Historical client-fork evidence (including frozen feasibility work) lives under [`documentation-map.md`](documentation-map.md) → **Evidence / history** — not part of default onboarding.

---

## Current Project Status

- **Product direction:** Self-service platform pivot (Sprint 110). **Sprint 134–171 on `main`:** editor save flow verified healthy ([`editor-save-flow-review-boundary-report.md`](editor-save-flow-review-boundary-report.md)); full browser loop on persisted editor (edit → dirty → save → refresh persists); docs-only Sprint 171 — no source changes. **Next:** Sprint 172 — Unsaved Navigation Warning Planning (not publish yet). Real-client go/no-go **deferred**.
- **Platform editor:** Local-only hero/page-hero text editing at `/platform/editor` — sign-in at [`/sign-in`](http://localhost:3000/sign-in) (minimal Atlas page); no nav links, route protection, save, or editor DB wiring yet.
- **Phase 2:** **Closed (Sprint 079)** — [`phase-2-repeatability-closure-review.md`](phase-2-repeatability-closure-review.md)
- **Phase 3:** **Open (Sprint 080 planning)** — post-launch maintenance/update operating model — [`phase-3-maintenance-systems-planning.md`](phase-3-maintenance-systems-planning.md)
- **Six homepage recipes** complete with preview index at `/recipes` (framework reference — adopt in client forks)
- **Real client workflow** documented end-to-end — OS closed (097). Canonical path: [`client-delivery-workflow-index.md`](client-delivery-workflow-index.md). **Deferred** until business authorizes a new client.
- **Road Repave:** Sprint 055 decision — **keep gated**
- **Contact:** 501 stub; provider not selected
- **Build health:** `pnpm lint`, `typecheck`, `build` expected to pass on `main`

---

## Start Here By Task

### I am working on the platform editor

- [`atlasfront-strategic-platform-direction.md`](atlasfront-strategic-platform-direction.md) — product direction
- [`visual-builder-architecture-planning.md`](visual-builder-architecture-planning.md) — builder architecture
- [`editor-shell-architecture-planning.md`](editor-shell-architecture-planning.md) — editor shell routes and regions
- [`auth-provider-session-strategy-planning.md`](auth-provider-session-strategy-planning.md) — auth/session planning chain
- [`draft-save-boundary-planning.md`](draft-save-boundary-planning.md) — save API contract (Sprint 147)
- [`database-storage-strategy-planning.md`](database-storage-strategy-planning.md) — PostgreSQL + Prisma direction (Sprint 148)
- [`database-schema-architecture-planning.md`](database-schema-architecture-planning.md) — Prisma models + relations (Sprint 149)
- [`prisma-schema-scaffold-report.md`](prisma-schema-scaffold-report.md) — `prisma/schema.prisma` scaffold (Sprint 150)
- [`draft-persistence-architecture-planning.md`](draft-persistence-architecture-planning.md) — draft save model
- Dev URLs: `/platform/editor`, `/platform/schema-demo`

### I am reviewing project direction

- [`atlasfront-strategic-platform-direction.md`](atlasfront-strategic-platform-direction.md)
- [`project-direction.md`](project-direction.md)
- [`framework-roadmap.md`](framework-roadmap.md)
- [`framework-backlog.md`](framework-backlog.md)

### I am planning the next sprint

- [`sprint-decision-checklist.md`](sprint-decision-checklist.md)
- [`core-backlog-review.md`](core-backlog-review.md) — historical backlog review (Sprint 058 era); for the **current** recommended next sprint see the status block at the top of this doc and [`../README.md`](../README.md)
- [`implementation-rules.md`](implementation-rules.md)
- [`framework-backlog.md`](framework-backlog.md)
- [`road-repave-decision-gate.md`](road-repave-decision-gate.md) — before Stage D work

### I am starting a client project

**Canonical ordered path:** [`client-delivery-workflow-index.md`](client-delivery-workflow-index.md) — follow its execution-order table (steps 1–12) with stop/continue conditions.

Key entry docs (the index links the rest in order):

1. [`first-real-client-readiness-gate.md`](first-real-client-readiness-gate.md) — **stop** if Not Ready
1a. [`authorized-real-client-start-readiness-packet.md`](authorized-real-client-start-readiness-packet.md) — **Go** before preflight; filled copy in private workspace only; **no** fake client
1b. [`real-client-engagement-preflight-packet.md`](real-client-engagement-preflight-packet.md) — before intake; private filled copy; **stop** if preflight stop conditions
2. [`real-client-kickoff-packet.md`](real-client-kickoff-packet.md) + [`client-intake-packet.md`](client-intake-packet.md) — primary kickoff + field companion; **stop** if intake stop conditions
3. [`client-style-direction-intake.md`](client-style-direction-intake.md) → [`client-proposal-scope-summary-template.md`](client-proposal-scope-summary-template.md) → [`client-approval-signoff-workflow.md`](client-approval-signoff-workflow.md)
4. [`client-delivery-workflow-index.md`](client-delivery-workflow-index.md) — **canonical** stage map

Work in a **client fork** when authorized — not AtlasFront main unless the sprint explicitly targets platform work.

### I am handling post-launch maintenance

**After go-live** — not a new delivery project; use Phase 3 operating model.

1. [`phase-3-maintenance-systems-planning.md`](phase-3-maintenance-systems-planning.md)
2. [`client-fork-upkeep-upstream-update-strategy.md`](client-fork-upkeep-upstream-update-strategy.md)
3. [`framework-candidate-capture-workflow.md`](framework-candidate-capture-workflow.md)
4. [`post-launch-client-handoff-maintenance-intake.md`](post-launch-client-handoff-maintenance-intake.md)
5. [`client-change-request-workflow.md`](client-change-request-workflow.md)
6. [`gated-work-registry.md`](gated-work-registry.md)

Work in **client fork**; do not add filled maintenance records to AtlasFront main.

### I am choosing a homepage recipe

- Browse **`/recipes`** in this repo (framework reference only)
- [`client-homepage-recipes.md`](client-homepage-recipes.md)
- [`homepage-recipe-adoption-guide.md`](homepage-recipe-adoption-guide.md)
- [`recipe-content-contract-audit.md`](recipe-content-contract-audit.md)
- [`recipe-validation-strategy.md`](recipe-validation-strategy.md)

Adopt in **client fork** — do not replace AtlasFront main `/`.

### I am handling visual direction

- [`client-style-direction-intake.md`](client-style-direction-intake.md)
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

Frozen historical client work and other retired targets are listed in [`gated-work-registry.md`](gated-work-registry.md) and [`documentation-map.md`](documentation-map.md) — not here.

---

## Before Starting Any Sprint

- [ ] Read [`sprint-decision-checklist.md`](sprint-decision-checklist.md)
- [ ] For client work: confirm workflow **stage** and **stop condition** ([`client-delivery-workflow-index.md`](client-delivery-workflow-index.md))
- [ ] Confirm workspace is **AtlasFront main** (unless user names a client fork + authorization)
- [ ] Classify work: framework / Core / client fork / evidence-only / future-only
- [ ] If Stage D: check [`road-repave-decision-gate.md`](road-repave-decision-gate.md)
- [ ] Run `pnpm lint`, `pnpm typecheck`, `pnpm build` when code changes occur

---

*Sprint 134–171 on `main` — editor save flow review complete (Sprint 171). Full browser save loop verified on persisted editor. Docs-only; no source changes. `/platform/editor` unchanged. No autosave or publish. Next: Sprint 172 — Unsaved Navigation Warning Planning (not publish yet).*
