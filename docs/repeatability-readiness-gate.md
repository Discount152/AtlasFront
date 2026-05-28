# Repeatability Readiness Gate

Checklist gate for using AtlasFront as the basis for a **client site** or **repeatable delivery workflow**.

Related: [`phase-1-exit-review.md`](phase-1-exit-review.md), [`client-site-setup.md`](client-site-setup.md), [`starter-readiness-checklist.md`](starter-readiness-checklist.md), [`customization-map.md`](customization-map.md), [`sprint-decision-checklist.md`](sprint-decision-checklist.md), [`starter-freeze-policy.md`](starter-freeze-policy.md).

Sprint 023 — gate definition only; **no client fork performed**.

---

## Purpose

This document defines what must be true **before** AtlasFront is used to produce a client-specific site or repeatable delivery workflow.

It is a **Phase 2 gate**—not a feature spec, not a launch guarantee, and not a substitute for client-specific planning (content, legal, assets, deployment target).

---

## What Repeatability Means

**Repeatability (current AtlasFront):**

> A developer can take AtlasFront, customize content/config/assets, preserve framework boundaries, and produce a client-specific site **without rewriting the foundation**.

This includes:

- Manual fork or clone of the repo
- Replacing demo content in `src/content/` and config in `src/config/`
- Adding client assets in documented `public/` locations
- Following setup, QA, and deployment checklists
- Keeping reusable changes in Core/modules separate from client-only edits

**Repeatability does not currently mean:**

| Not included | Why |
| ------------ | --- |
| Published npm package | No extraction yet |
| Generator / CLI | Not built |
| CMS | Not implemented |
| One-click deploy | Manual runbook only |
| AI automation | Phase 4 |
| Provider integrations | Contact delivery deferred |
| Fully automated client onboarding | Docs + manual process only |

---

## Readiness Checklist

### Foundation

| Gate | Requirement | Status | Evidence | Notes |
| ---- | ----------- | ------ | -------- | ----- |
| Build passes | `pnpm build` succeeds | **Ready** | Sprint 023 verification | 20 routes incl. sitemap/robots |
| Lint passes | `pnpm lint` succeeds | **Ready** | Sprint 023 verification | — |
| Typecheck passes | `pnpm typecheck` succeeds | **Ready** | Sprint 023 verification | Strict TS |
| Starter routes render | Core marketing + legal routes exist | **Ready** | README routes, QA checklist | Optional smoke on fork |
| Semantic tokens exist | Design tokens in `src/styles/` | **Ready** | [`design-system.md`](design-system.md) | Manual theme override |
| Core primitives documented | UI, layout, helpers reference | **Ready** | [`core-api.md`](core-api.md) | — |

### Boundaries

| Gate | Requirement | Status | Evidence | Notes |
| ---- | ----------- | ------ | -------- | ----- |
| Core vs starter boundary documented | Clear edit locations | **Ready** | [`core-boundary.md`](core-boundary.md), [`framework-vs-starter.md`](framework-vs-starter.md) | — |
| Feature module contract documented | Shape, maturity, adapters | **Ready** | [`feature-module-contract.md`](feature-module-contract.md) | — |
| Public usage matrix exists | Safe reuse vs starter-only | **Ready** | [`public-usage-matrix.md`](public-usage-matrix.md) | Sprint 019 |
| Feature content boundary audit completed | All modules classified | **Ready** | [`feature-content-boundary-audit.md`](feature-content-boundary-audit.md) | All **Clean** (Sprint 022) |
| Contact provider boundary documented | Contract without delivery | **Ready** | [`contact-provider-contract.md`](contact-provider-contract.md) | 501 stub honest |
| Starter freeze policy exists | Demo polish gated | **Ready** | [`starter-freeze-policy.md`](starter-freeze-policy.md) | — |

### Customization

| Gate | Requirement | Status | Evidence | Notes |
| ---- | ----------- | ------ | -------- | ----- |
| Client site setup docs exist | Step-by-step manual path | **Ready** | [`client-site-setup.md`](client-site-setup.md) | No CLI |
| Customization map exists | File → need mapping | **Ready** | [`customization-map.md`](customization-map.md) | — |
| Assets/media docs exist | Gallery, favicon, OG | **Ready** | [`assets-and-media.md`](assets-and-media.md) | — |
| Deployment runbook exists | Env, hosting, post-deploy | **Ready** | [`deployment-runbook.md`](deployment-runbook.md) | — |
| QA checklist exists | Pre-handoff verification | **Ready** | [`qa-checklist.md`](qa-checklist.md) | — |
| First deploy checklist exists | Production tick-list | **Ready** | [`first-deploy-checklist.md`](first-deploy-checklist.md) | — |

### Known Gaps

| Gate | Requirement | Status | Evidence | Notes |
| ---- | ----------- | ------ | -------- | ----- |
| Contact delivery not configured | 501 stub only | **Ready with limitation** | Contact API, provider contract | Accept or plan provider sprint |
| Legal copy placeholder | Not counsel-approved | **Needs client input** | privacy/terms content modules | Client/legal owns replacement |
| Assets need client replacement | No default favicon/OG pack | **Needs client input** | [`assets-and-media.md`](assets-and-media.md) | Supply before launch |
| Gallery media pipeline limited | No lightbox/filter/upload | **Ready with limitation** | Gallery Level 2 | `<Image>` when `image` set |
| Provider decisions deferred | No Resend/SendGrid/SMTP wired | **Deferred by design** | [`contact-provider-contract.md`](contact-provider-contract.md) | Green-light separately |

### Governance

| Gate | Requirement | Status | Evidence | Notes |
| ---- | ----------- | ------ | -------- | ----- |
| Sprint decision checklist exists | Pre-sprint gate | **Ready** | [`sprint-decision-checklist.md`](sprint-decision-checklist.md) | — |
| Implementation rules exist | Code/integration rules | **Ready** | [`implementation-rules.md`](implementation-rules.md) | — |
| Module governance exists | Work classification | **Ready** | [`module-governance.md`](module-governance.md) | — |
| Backlog exists | Now/Next/Later tracking | **Ready** | [`framework-backlog.md`](framework-backlog.md) | — |
| Roadmap exists | Phase tracking | **Ready** | [`framework-roadmap.md`](framework-roadmap.md) | — |

---

## Minimum Requirements Before Client Fork

All of the following must be true **before starting a real client fork**:

| # | Requirement |
| - | ----------- |
| 1 | **Clean working tree** on AtlasFront `main` (or tagged baseline) before copy |
| 2 | **Latest `main` pulled** (or explicit baseline commit recorded) |
| 3 | **`pnpm lint` / `pnpm typecheck` / `pnpm build` passing** on baseline |
| 4 | **Client content/assets available** or explicitly stubbed with fork owner agreement |
| 5 | **Contact delivery expectation clarified** — accept 501 stub or schedule provider sprint before launch |
| 6 | **Legal copy responsibility clarified** — client/legal replaces placeholders |
| 7 | **Branding/assets responsibility clarified** — favicon, OG, gallery images |
| 8 | **Deployment target clarified** — host, env vars, domain |
| 9 | **Route/content needs clarified** — which modules/pages the client uses |
| 10 | **No framework boundary changes hidden inside client customization** — reusable edits go back to AtlasFront via separate sprint |

---

## Client Fork Rules

During a client fork, follow these rules:

1. **Client-specific copy** stays in `src/content/` (pages and feature record files).
2. **Client-specific config** stays in `src/config/` (site, nav, footer, SEO, features).
3. **Assets** go in documented `public/` locations per [`assets-and-media.md`](assets-and-media.md).
4. **Reusable feature changes** (new props, shared components, Core fixes) must be **separated** from client-only customization—port back to AtlasFront in a framework sprint if they benefit reuse.
5. **No provider SDK** unless a contact provider sprint is explicitly green-lit.
6. **No package extraction** during a client fork.
7. **No broad framework refactor** during a client fork unless separately approved via sprint decision checklist.
8. **No starter polish** disguised as client work—follow [`starter-freeze-policy.md`](starter-freeze-policy.md).

Validated manual path: [`dry-runs/first-real-client-fork-dry-run.md`](dry-runs/first-real-client-fork-dry-run.md) (Sprint 010, local copy).

---

## Decision Outcomes

| Outcome | Meaning | When to use |
| ------- | ------- | ----------- |
| **Green** | Ready for controlled client fork validation | All Foundation + Boundaries + Customization gates Ready; Known Gaps accepted or planned |
| **Yellow** | Ready only if documented limitations are accepted | Strong foundation; client must accept 501 contact, placeholder legal, manual assets |
| **Red** | Not ready; specific blockers must be fixed first | Build fails, missing docs, urgent boundary issue, or undeclared framework defect |

### Current outcome (Sprint 023)

**Yellow — Green-leaning**

| Factor | Assessment |
| ------ | ------------ |
| Foundation | All gates **Ready** |
| Boundaries | All gates **Ready** |
| Customization docs | All gates **Ready** |
| Known gaps | Contact, legal, assets require **client decisions** or explicit acceptance |
| Governance | All gates **Ready** |
| Production fork proof | Local dry run only—not yet a real client launch |

AtlasFront is **strong enough for controlled fork validation** when the client accepts documented limitations or schedules follow-up sprints (contact provider, legal, assets) before public launch.

---

## Recommended Next Action

**Run a controlled real-client or realistic-client fork validation sprint** when client commitment exists.

That sprint should:

- **Validate repeatability** — setup docs, customization map, build/QA on the fork
- **Document gaps** found in production context
- **Not polish the starter** in the upstream AtlasFront repo
- **Not implement deferred systems** (contact delivery, CMS, generator, package extraction) unless explicitly green-lit

Candidate backlog item: **Controlled client fork validation** ([`framework-backlog.md`](framework-backlog.md) Next)—requires business/client decision, not automatic scheduling.

---

## Review Triggers

Revisit this gate:

| When | Why |
| ---- | --- |
| **Before every client fork** | Confirm baseline and acceptance of limitations |
| **After every client fork** | Capture learnings; update backlog |
| **When contact delivery is implemented** | Update Known Gaps and minimum requirements |
| **Before package extraction** | Re-verify Core API stability |
| **Before generator / CLI work** | Confirm manual path pain threshold |
| **After major Core API changes** | Re-run public usage matrix review |

---

*Repeatability readiness gate version: Sprint 023.*
