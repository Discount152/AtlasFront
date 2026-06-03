# Client Implementation Handoff Template

Use **after** [`client-fork-dry-run-checklist.md`](client-fork-dry-run-checklist.md) sign-off — when a validated client fork is ready for **client-specific implementation sprints** (not AtlasFront main, not a fake client).

Related: [`real-client-fork-dry-run-checklist-final-review-report.md`](real-client-fork-dry-run-checklist-final-review-report.md), [`client-implementation-handoff-template-polish-report.md`](client-implementation-handoff-template-polish-report.md), [`client-implementation-sprint-report-template.md`](client-implementation-sprint-report-template.md), [`client-change-request-workflow.md`](client-change-request-workflow.md), [`client-proposal-scope-summary-template.md`](client-proposal-scope-summary-template.md), [`client-style-direction-intake.md`](client-style-direction-intake.md), [`real-client-kickoff-packet.md`](real-client-kickoff-packet.md), [`visual-launch-readiness-workflow.md`](visual-launch-readiness-workflow.md), [`contact-delivery-launch-decision-gate.md`](contact-delivery-launch-decision-gate.md), [`client-delivery-workflow-index.md`](client-delivery-workflow-index.md).

Sprint 068 — **template only**; no implementation in this doc.

---

## Purpose

Bridge from **validated fork** → **planned client work** → **launch** without scope drift.

| Phase | Doc |
| ----- | --- |
| Intake + approved scope | Kickoff + style + proposal + [`client-approval-signoff-workflow.md`](client-approval-signoff-workflow.md) (`CLIENT-SCOPE-APPROVAL` — **not** launch sign-off; see [`real-client-approval-signoff-packet-final-review-report.md`](real-client-approval-signoff-packet-final-review-report.md)) |
| Fork + dry-run | [`client-fork-dry-run-checklist.md`](client-fork-dry-run-checklist.md) |
| **This template** | Implementation planning + per-sprint report-back |
| Launch | [`client-launch-readiness-checklist.md`](client-launch-readiness-checklist.md) |

**Rule:** Same framework quality system. **Different client visual identity** — not a logo-swap clone of the starter or a prior client site.

---

## 1. Dry-Run Sign-Off Prerequisite

**Stop — return to intake or dry-run** if any item is missing:

| # | Confirmed |
| - | --------- |
| 1 | Scope approved + [`client-fork-procedure.md` fork start gate](client-fork-procedure.md#client-fork-start-gate-after-scope-approval) complete |
| 2 | Client fork created per [`client-fork-procedure.md`](client-fork-procedure.md) |
| 3 | Post-copy `pnpm install`, `lint`, `typecheck`, `build` pass |
| 4 | Local preview baseline works |
| 5 | Route smoke done or deferred with reason |
| 6 | Dry-run sign-off with result **Ready for implementation handoff** (or **Needs follow-up** with owners) — see checklist §11–§14 |
| 7 | Known blockers / follow-ups listed (may be non-empty) |

---

## 2. Client Fork Identity

Capture once per project (update on major scope changes):

| Field | Value |
| ----- | ----- |
| Client / business name | |
| Fork path / repo | |
| AtlasFront source commit at copy | |
| Current fork commit (if tracking) | |
| Selected recipe | `serviceBusiness` \| `studioPortfolio` \| `localBusiness` \| `productBrand` \| `landingPage` \| `personalBrand` |
| Routes in v1 | |
| Feature modules in v1 | services, gallery, faq, testimonials, team, contact |
| Excluded modules/routes | |
| Primary site goal | |
| Primary CTA | |
| Preview target | |
| Launch target / date | |

---

## 3. Implementation Sprint Plan

Not every lane is required. Mark each:

| Lane | Status | Notes |
| ---- | ------ | ----- |
| Content replacement | Needed now \| Needed later \| Not needed \| Blocked \| Future phase | |
| Recipe / homepage customization | | |
| Page / route customization | | |
| Feature-module content | | |
| Asset / visual branding | | |
| Gallery / media | | |
| Contact outcome (provider if Outcome 3) | | |
| QA / preview refresh | | |
| Launch readiness | | |
| Deploy prep | | |

**Order hint:** content + recipe often first; assets + visual QA before launch; contact provider sprint **only** if Outcome 3.

---

## 4. Content Implementation Plan

| Area | Ready | Missing | Owner | Preview OK? | Launch-blocking? |
| ---- | ----- | ------- | ----- | ----------- | ---------------- |
| Homepage / recipe | | | | | |
| About | | | | | |
| Services + details | | | | | |
| Gallery copy | | | | | |
| FAQ | | | | | |
| Testimonials | | | | | Permission? |
| Team | | | | | |
| Contact | | | | | |
| Metadata / SEO | | | | | |
| Privacy / terms | | | | | |

**Replace** starter/reference copy — do not launch AtlasFront demo language. Temporary copy must be labeled in fork notes.

---

## 5. Asset / Visual Implementation Plan

Per [`visual-launch-readiness-workflow.md`](visual-launch-readiness-workflow.md):

| Asset | State | Preview OK? | Launch-blocking? | Yellow accepted? |
| ----- | ----- | ----------- | ---------------- | ---------------- |
| Logo / text brand | | | | |
| Favicon | | | | |
| OG / social | | | | |
| Gallery images | | | | |
| Other imagery | | | | |
| Brand colors / tokens | | | | |
| Typography | | | | |

Overall visual readiness: **Local Client Preview** \| **Public Launch Candidate**

---

## 6. Visual Differentiation / No-Clone Check

Populate from [`client-style-direction-intake.md`](client-style-direction-intake.md) §9 translation if not already in kickoff notes.

| Question | Answer |
| -------- | ------ |
| Intended visual direction (calm, bold, luxury, local, etc.) | |
| Brand personality / industry notes | |
| Reference sites (positioning only — no copying) | |
| Section order vs base recipe | |
| Hero / CTA / gallery presentation differences | |
| Typography, color, image treatment | |
| Borrowed sections from other recipes? (which, why) | |
| What must change before launch if still looks like starter? | |

**Borrowed recipe elements:** Allowed when intentional — document in handoff. Not “component soup.” Config recipe switcher remains **future-only**.

---

## 7. Recipe / Section Composition Plan

| Item | Value |
| ---- | ----- |
| Primary recipe | |
| Borrowed sections (if any) | |
| Why borrowed | |
| Client-specific vs framework candidate | |
| Routes included | |
| Routes excluded | |
| Manual adoption only | Yes — [`homepage-recipe-adoption-guide.md`](homepage-recipe-adoption-guide.md) |

---

## 8. Feature Module Implementation Plan

| Module | In v1? | Content | Preview | Launch | Blockers |
| ------ | ------ | ------- | ------- | ------ | -------- |
| services | | | | | |
| gallery | | | | | [`gallery-asset-workflow.md`](gallery-asset-workflow.md) |
| faq | | | | | |
| testimonials | | | | | |
| team | | | | | |
| contact | | | | | Outcome 1/2/3 |

Custom behavior beyond current module → **separate scope** or **future phase** (not silent v1 creep).

---

## 9. Contact Outcome Implementation Plan

| Outcome | Selected? | Implementation |
| ------- | ----------- | -------------- |
| **1 — Stub honest** | | 501 OK for preview; **not** silent public-launch success path |
| **2 — Alternate path** | | Mailto/tel/social/external primary; form honest |
| **3 — Provider required** | | **Separate sprint** in client fork — [`contact-provider-selection-criteria.md`](contact-provider-selection-criteria.md) after gate |

Do **not** start provider work without Outcome 3 sign-off and pre-implementation checklist in [`contact-delivery-launch-decision-gate.md`](contact-delivery-launch-decision-gate.md).

---

## 10. Back Office / Admin / CMS / Ecommerce Requests

| Request | Classification |
| ------- | -------------- |
| Admin / backoffice | Not requested \| v1 (needs auth) \| Future \| Out of scope \| Needs discovery |
| CMS | |
| Ecommerce / cart / checkout | |
| Stripe / payments | |
| Booking | |
| Customer accounts / portal | |
| Self-managed gallery/media | |
| Analytics dashboard | |
| Inventory / orders | |

**v1 public site scope** must not silently include these. If **Requested for v1**, flag **separate scope** + explicit authorization — not this handoff template alone.

---

## 11. Launch Blockers / Preview Limitations

| Type | Item | Owner | Target date |
| ---- | ---- | ----- | ----------- |
| **Launch blocker** | | | |
| **Preview limitation** (documented OK for internal review) | | | |
| **Yellow acceptance** (written) | | | |
| Pending client decision | | | |

**Preview limitation** ≠ **launch blocker** unless client treats it as such at go-live.

---

## 12. Explicit V1 Non-Goals

Record agreed exclusions (future-scoped, not impossible forever):

- Ecommerce, cart, checkout, Stripe
- CMS, admin, backoffice
- Booking, accounts, client portal
- Blog / newsletter in Core
- Provider-backed contact (unless Outcome 3 scoped)
- Gallery lightbox / filters / upload
- Runtime content validation
- Config-selected recipe switching
- Core/framework refactors from client fork
- Package extraction, generator, CLI
- Visual builder / Wix-style editor
- Road Repave execution

---

## 13. Verification / Report-Back (per implementation sprint)

After **each** client implementation sprint, fill [`client-implementation-sprint-report-template.md`](client-implementation-sprint-report-template.md) in the client fork (`docs/sprint-reports/SPRINT-###.md`).

**Minimum checklist** (full detail in template):

| Item | Included? |
| ---- | --------- |
| Sprint context + starting/ending commit | |
| Summary of changes | |
| Files changed + client vs framework candidate | |
| Routes / route smoke | |
| Content / asset / contact status | |
| Change requests ([`client-change-request-workflow.md`](client-change-request-workflow.md)) | |
| Preview limitations vs launch blockers | |
| No-clone / visual differentiation | |
| `pnpm lint` / `typecheck` / `build` | |
| Scope control + commit/push | |
| **One** recommended next step | |

Use [`sprint-decision-checklist.md`](sprint-decision-checklist.md) before porting patterns to AtlasFront main.

---

## 14. Stop Conditions

**Pause implementation** and return to planning if:

- Client goal or recipe changes materially
- Contact outcome changes to **3** without provider sprint planned
- Client requests ecommerce/admin/CMS/booking without re-scope
- Unlogged post-approval change requests — use [`client-change-request-workflow.md`](client-change-request-workflow.md)
- Required content or assets missing with no owner/date
- Site still reads as starter clone near launch deadline
- Lint/typecheck/build fails
- Work belongs in AtlasFront Core (not one-off client hack)
- Scope exceeds v1 non-goals

---

## Fillable Handoff Record

Copy into client repo `docs/CLIENT-IMPLEMENTATION-HANDOFF.md` after dry-run sign-off:

```markdown
# Client Implementation Handoff

- **Date:**
- **Client:**
- **Fork:**
- **AtlasFront source commit:**
- **Dry-run sign-off date:**

## Identity
- **Recipe:**
- **Routes / modules:**
- **Goal / primary CTA:**
- **Launch target:**

## Visual differentiation
- **Direction:**
- **Must change before launch (no-clone):**

## Plans
| Lane | Status |
| ---- | ------ |
| Content | |
| Assets / visual | |
| Gallery | |
| Contact | |
| QA / launch | |

## Contact outcome
- **Outcome:** (1 | 2 | 3)

## Blockers / limitations
- **Launch blockers:**
- **Preview limitations:**
- **Yellow acceptances:**

## V1 non-goals
- 

## First implementation sprint
- **Recommended:**
- **Rationale:**
```

---

## After Handoff

1. Execute **one** approved implementation sprint lane at a time in the **client fork**
2. Report back per §13
3. Re-run [`local-preview-checklist.md`](local-preview-checklist.md) and [`visual-qa-checklist.md`](visual-qa-checklist.md) when visuals change
4. Before public launch: [`client-launch-readiness-checklist.md`](client-launch-readiness-checklist.md) → [`first-deploy-checklist.md`](first-deploy-checklist.md)

---

*Client implementation handoff template version: Sprint 068.*
