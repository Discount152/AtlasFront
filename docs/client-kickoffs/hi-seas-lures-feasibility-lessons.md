# HI Seas Lures Feasibility Lessons

Captures what **AtlasFront** learned from the frozen HI Seas feasibility fork — for framework roadmap and future real-client work.

Related: [`hi-seas-lures-feasibility-freeze.md`](hi-seas-lures-feasibility-freeze.md), [`../post-hi-seas-roadmap-recenter.md`](../post-hi-seas-roadmap-recenter.md), [`../road-repave-audit-plan.md`](../road-repave-audit-plan.md).

Sprint 054 — lessons doc only; **no feature promotion to Core**.

---

## Purpose

HI Seas Lures (`hi-seas-lures-atlasfront`) is **frozen as feasibility proof**, not an active full rebuild.

This document:

- Summarizes evidence from Sprints 048–053
- Separates **proved** vs **not proved** workflow claims
- Records friction for future forks and repave timing
- Lists **future-only** reuse candidates — none automatic in AtlasFront Core

---

## Evidence Reviewed

| Sprint | Artifact | Role |
| ------ | -------- | ---- |
| **048** | [`hi-seas-lures-kickoff.md`](hi-seas-lures-kickoff.md) | Real client intake |
| **049** | [`hi-seas-lures-v1-scope-plan.md`](hi-seas-lures-v1-scope-plan.md) | V1 scope reconciliation (historical; frozen 053) |
| **050** | [`hi-seas-lures-fork-bootstrap.md`](hi-seas-lures-fork-bootstrap.md) | Fork + `productBrand` at `/` |
| **051** | [`hi-seas-lures-content-config-asset-baseline.md`](hi-seas-lures-content-config-asset-baseline.md) | Content/config/asset baseline |
| **052** | [`hi-seas-lures-catalog-static-storefront.md`](hi-seas-lures-catalog-static-storefront.md) | Static `/shop` catalog preview |
| **053** | [`hi-seas-lures-feasibility-freeze.md`](hi-seas-lures-feasibility-freeze.md) | Scope correction + freeze |

Client copy commits through `3d71a88`; freeze at `963a165`. Reports in sibling folder `hi-seas-lures-atlasfront`.

---

## What AtlasFront Proved

| Proof | Evidence |
| ----- | -------- |
| **Manual client fork process works** | Sibling clone, remote removed, baseline install/lint/typecheck/build |
| **Remote removal works** | No `origin` on client copy |
| **`productBrand` at `/`** | Single `page.tsx` swap; AtlasFront main `/` unchanged |
| **Client identity/config/content customizable** | `site.config`, nav, page modules, legal drafts |
| **Asset inventory / folders** | `public/images/*` + `HI_SEAS_ASSET_INVENTORY.md` |
| **Contact Outcome 2 documented honestly** | Alternate path TBD; 501 stub unchanged |
| **Client-owned static `/shop` without Core ecommerce** | `src/features/catalog/` in fork only |
| **Main can record evidence without absorbing client code** | Kickoff + freeze docs on AtlasFront main |

---

## What AtlasFront Did Not Prove

| Gap | Why it matters |
| --- | -------------- |
| **Full ecommerce** | No cart, checkout, payments, or order flow |
| **Cart / checkout** | Not implemented |
| **Stripe / webhooks** | Not implemented |
| **Builder / interactive flow** | No `/builder` route or logic |
| **Backoffice / admin** | Not implemented |
| **Product detail routes** | No PDP or `/shop/[slug]` |
| **Dual-market legal/shipping readiness** | U.S. + EU/NL planned; policies not finalized |
| **Provider-backed contact** | Outcome 2 only; no delivery adapter |
| **Production launch** | No deploy, assets, or counsel-approved legal copy |
| **Second real client** | One feasibility fork ≠ pattern library for all verticals |

---

## Reuse Candidates Observed (Future-Only)

| Candidate | Notes |
| --------- | ----- |
| Static catalog preview pattern | Client-owned module; HI Seas-specific today |
| `productBrand` ecommerce extension | Recipe + shop CTA wiring — needs 2+ forks |
| Client-owned catalog module | Not extracted to Core |
| Asset inventory workflow | `HI_SEAS_ASSET_INVENTORY.md` pattern |
| Contact Outcome 2 copy pattern | Honest stub + alternate path language |
| Feasibility freeze workflow | Kickoff → proof → freeze when scope creeps |

**Rule:** Promote to AtlasFront Core only after **repeated reuse evidence** + Road Repave Audit (when authorized). **Do not** promote HI Seas catalog code into main in Sprint 054.

---

## Friction / Risks Observed

1. **Scope creep** — `productBrand` intake can expand to full ecommerce/admin/builder quickly.
2. **V1 plan momentum** — Phased sprint tables read like an automatic execution queue.
3. **Missing scope-correction gate** — Needed explicit freeze (053) to stop rebuild path.
4. **Static `/shop` misread** — Preview mistaken for “checkout coming next.”
5. **Dual market** — Shipping/legal complexity before catalog exists.
6. **Stripe/builder/admin** — Belong in gated product plan, not fork bootstrap.
7. **contributor default path** — Future contributors may continue HI Seas if docs imply “Sprint 053 = product detail.”

---

## Recommendations

1. **Keep HI Seas frozen** unless Bronson explicitly reauthorizes full rebuild.
2. **Use feasibility freeze pattern** when proof work becomes a platform rebuild ([`hi-seas-lures-feasibility-freeze.md`](hi-seas-lures-feasibility-freeze.md)).
3. **Do not promote HI Seas-specific code to Core** yet.
4. **Treat HI Seas as partial real-client workflow proof** — fork + customize + static shop; not launch.
5. **Road Repave Audit** — Partial evidence exists; **do not run audit in Sprint 054**. See [`../post-hi-seas-roadmap-recenter.md`](../post-hi-seas-roadmap-recenter.md) for gate.
6. **Default work** — AtlasFront framework roadmap ([`../framework-backlog.md`](../framework-backlog.md)).
7. **Sprint checklist** — Ask: “Is this authorized client work or a frozen proof?” ([`../sprint-decision-checklist.md`](../sprint-decision-checklist.md)).

---

*Sprint 054 — feasibility lessons. HI Seas fork unchanged.*
