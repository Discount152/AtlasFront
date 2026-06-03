# Gated Work Registry

**Canonical list** of work that must **not** be recommended or started automatically in AtlasFront sprints.

Related: [`client-delivery-workflow-index.md`](client-delivery-workflow-index.md), [`docs-workflow-operating-system-final-polish-report.md`](docs-workflow-operating-system-final-polish-report.md), [`sprint-decision-checklist.md`](sprint-decision-checklist.md), [`road-repave-decision-gate.md`](road-repave-decision-gate.md), [`implementation-rules.md`](implementation-rules.md), [`start-here.md`](start-here.md), [`phase-3-maintenance-systems-planning.md`](phase-3-maintenance-systems-planning.md).

Sprint 080 — consolidates repeated “Do Not Recommend Automatically” boilerplate from sprint prompts.

---

## Purpose

This registry is the **single source of truth** for default guardrails and future-only work. It does **not** mean gated work is forbidden forever — most items are **deferred until evidence, scope, or explicit authorization**.

---

## How To Use It

| Audience | Rule |
| -------- | ---- |
| **Sprint prompt authors** | Reference this doc; repeat **only** items directly relevant to the sprint |
| **contributors executing sprints** | Read relevant categories before starting; do not expand scope into gated lanes |
| **Decision gates** | Road Repave and repave-adjacent work use [`road-repave-decision-gate.md`](road-repave-decision-gate.md) — do not duplicate full repave rules here |

**Prompt replacement rule:** Do **not** paste this entire registry into every future sprint prompt. Use:

```txt
Guardrails: see docs/gated-work-registry.md — include only items relevant to this sprint.
```

Add **specific** warnings when the sprint touches contact, client forks, deploy, maintenance, architecture, or automation.

---

## 1. Universal Sprint Guardrails

Unless the sprint **explicitly** scopes the work:

| Guardrail | Meaning |
| --------- | ------- |
| No fake client artifacts | No fictional business records, launches, handoffs, maintenance logs, QA/blockers, previews, or filled `CLIENT-*.md` in AtlasFront main |
| Client-private records in fork only | Filled `CLIENT-*`, `PF-###`, `MNT-###`, `SPRINT-###` live in **client fork** or private PM — not main |
| Docs-only sprints | No `src/` edits unless sprint type allows source inspection only |
| No silent scope expansion | Non-goals must be stated; gated lanes need explicit authorization |
| No deployment unless scoped | Deploy/maintenance sprints only when user authorizes |
| AtlasFront = product | Starter `/` is reference; client customization in forks |
| No-clone discipline | Same framework quality; different client visual identity |
| Honest limitations | Do not imply features exist when source/docs say stub/future |

---

## 2. Client-Private Record Safeguards

Do not create in **AtlasFront main**:

- `CLIENT-SCOPE-APPROVAL.md`, `CLIENT-IMPLEMENTATION-HANDOFF.md`, `CLIENT-LAUNCH-SIGNOFF.md`, `CLIENT-GO-LIVE-DECISION.md`
- `CLIENT-POST-LAUNCH-HANDOFF.md`, `CLIENT-MAINTENANCE-REQUESTS.md`, `CLIENT-CHANGE-REQUESTS.md`
- `CLIENT-QA-FINDINGS.md`, `CLIENT-LAUNCH-BLOCKERS.md`
- `preview-feedback/PF-###.md`, `maintenance-requests/MNT-###.md`, `sprint-reports/SPRINT-###.md` (filled)

Templates and workflow docs in main are allowed; **filled** client records are not.

---

## 3. Pricing / Legal / SLA Safeguards

Unless the sprint is **explicitly** scoped for business/legal work (rare; usually out of AtlasFront repo):

- No pricing numbers, cost estimates, or fee schedules
- No legal contract terms, counsel-approved copy generation, or SLA commitments
- No invoice/payment/deposit workflow
- No maintenance contract language or support response-time guarantees

Use honest limitation language; client/legal owns production copy.

---

## 4. Future Roadmap Lanes

Do not implement or auto-recommend without separate discovery + authorization:

| Lane | Examples |
| ---- | -------- |
| **CMS / admin / backoffice** | Content admin, media pipeline, uploads |
| **Ecommerce** | Cart, checkout, Stripe, catalog commerce (static product display ≠ ecommerce) |
| **Booking / portal** | Appointments, accounts, client portals |
| **Contact provider** | Resend/SendGrid/SMTP wiring in main (501 stub until scoped) |
| **Gallery advanced** | Lightbox, filter, upload pipeline |
| **Motion / interactive** | Animation libraries, heavy interactive sections |
| **Visual builder** | Wix-style editor, drag-and-drop section composition |
| **Maintenance automation** | Automated intake, ticketing, update bots |

---

## 5. Decision-Gated Architecture Work

Requires evidence, [`road-repave-decision-gate.md`](road-repave-decision-gate.md) when applicable, and usually explicit user authorization:

| Item | Decision doc |
| ---- | ------------ |
| **Road Repave Audit execution** | [`road-repave-decision-gate.md`](road-repave-decision-gate.md), [`road-repave-audit-plan.md`](road-repave-audit-plan.md) |
| **Package extraction** | Repave + multi-fork evidence |
| **Generator / CLI** | Repave + documented manual pain |
| **Runtime validation helpers** | Repave + validation strategy |
| **Config-selected recipe switching** | Repave + repeated fork friction |
| **Static visual preset token files** | Repave + manual preset evidence |
| **Visual preset runtime switching** | Repave + preset strategy |

Do **not** create `docs/phase-2-road-repave-audit.md` unless executing an authorized repave sprint.

---

## 6. Retired / Test-Client Safeguards

| Item | Rule |
| ---- | ---- |
| **HI Seas full rebuild** | Frozen — [`client-kickoffs/hi-seas-lures-feasibility-freeze.md`](client-kickoffs/hi-seas-lures-feasibility-freeze.md) |
| **Queen of Spades / tattoo test** | Retired — no revival |
| **Fake client build** | No fictional client implementation in main |
| **Fake launch / post-launch** | No simulated go-live records for training |
| **`/examples/hi-seas-lures` in main** | Do not add |

Historical kickoff/evidence docs under `docs/client-kickoffs/` are **allowed** as history, not execution queues.

---

## 7. Automation Gates

Do not build without repeated friction evidence (typically **2+ real client forks**) and explicit sprint scope:

- Automated route smoke tooling
- Automated QA / launch blocker trackers
- Automated launch / deployment orchestration
- Automated maintenance / update-request tooling
- Automated reporting / feedback / change-request trackers
- Generated asset manifests (beyond documented manual paths)

---

## 8. Phase 3 / Maintenance-Specific Gates

Phase 3 **plans** maintenance; it does not auto-start:

- Real maintenance work in a client fork (unless user names fork + scope)
- Fake `MNT-###` or filled maintenance logs in main
- Upstream→fork merge automation (manual strategy: [`client-fork-upkeep-upstream-update-strategy.md`](client-fork-upkeep-upstream-update-strategy.md) — until authorized)
- Treating every client tweak as Core promotion

See [`phase-3-maintenance-systems-planning.md`](phase-3-maintenance-systems-planning.md) for operating model.

---

## 9. Road Repave — Canonical Decision Place

**Do not** repeat full Road Repave boilerplate in every sprint prompt.

When relevant (architecture, extraction, CLI, config switching, major doc drift review):

1. Read [`road-repave-decision-gate.md`](road-repave-decision-gate.md)
2. Confirm triggers; default remains **keep gated** unless checklist + authorization say otherwise

---

## 10. Quick Reference For Prompt Authors

**Minimum sprint prompt guardrail block (preferred):**

```markdown
## Guardrails

See [`gated-work-registry.md`](gated-work-registry.md). This sprint is [docs-only | implementation | client fork — name fork].

Relevant gated items for this sprint:
- [list 3–8 items only if needed]
```

**Remove from future prompts:** full 40-item “Do Not Recommend Automatically” paste; full Road Repave essay unless gate review sprint.

---

*Gated work registry version: Sprint 080.*
