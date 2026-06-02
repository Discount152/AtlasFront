# HI Seas Lures Kickoff

Kickoff and intake record for a **real** AtlasFront client candidate — **not** a fake client, **not** a committed fork.

Related: [`../real-client-kickoff-packet.md`](../real-client-kickoff-packet.md), [`../client-delivery-workflow-index.md`](../client-delivery-workflow-index.md), [`../first-real-client-readiness-gate.md`](../first-real-client-readiness-gate.md), [`../homepage-recipe-adoption-guide.md`](../homepage-recipe-adoption-guide.md), [`../contact-delivery-launch-decision-gate.md`](../contact-delivery-launch-decision-gate.md).

Sprint 048 — intake. Sprint 049 — V1 scope plan. Sprints 050–052 — client fork proof. **Sprint 053 — fork frozen** (feasibility only; full rebuild paused). **No ecommerce in AtlasFront main.**

---

## V1 Scope Clarification — Sprint 049

User confirmed V1 direction (supersedes “blocked until scope split” for **planning**; fork still phased):

| Item | Confirmed value |
| ---- | --------------- |
| Contact delivery | **Outcome 2** — alternate contact path (not primary AtlasFront 501 form) |
| Primary market | **Both** U.S. and EU/NL |
| Builder | **In V1** |
| Stripe / checkout | **In V1** |
| Backoffice / admin | **In V1** |

**Scope is now a full HI Seas client product build**, not a simple `productBrand` marketing/catalog fork only.

Full build plan, lanes, risks, and Sprint 050–061+ sequence: **[`hi-seas-lures-v1-scope-plan.md`](hi-seas-lures-v1-scope-plan.md)**.

**Status (053):** Fork frozen — see [`hi-seas-lures-feasibility-freeze.md`](hi-seas-lures-feasibility-freeze.md). Full rebuild requires explicit reauthorization.

---

## Purpose

This document records kickoff/intake decisions for **HI Seas Lures** so a future client fork can be scoped deliberately.

It does **not** authorize fork creation, migration of existing HI Seas code, or implementation of Stripe/cart/backoffice/builder in AtlasFront main.

---

## Client Identity

| Field | Value |
| ----- | ----- |
| **Business name** | HI Seas Lures / HI-Seas Lures (confirm public formatting with Bronson) |
| **Decision maker** | Bronson Murray — founder / owner / primary approver |
| **Brand origin** | Oahu, Hawaii (story); current working context includes Netherlands |
| **Positioning** | Hawaiʻi-developed, Netherlands-proven; premium soft plastics for cold-water predators |
| **Existing site** | https://hi-seaslures.com/ — **live** |
| **Known homepage line** | “Conquer the HI Seas” / “HI performance soft plastics, delivering reel results” |
| **Social links** | TBD |
| **Contact email / phone** | TBD — live contact page is **“Coming soon”** |
| **Market / shipping** | **Needs confirmation** — live site references U.S. free shipping over $50; prior project context also involved Netherlands/EU |

---

## Site Goal

| Field | Value |
| ----- | ----- |
| **Business type** | Online soft plastic bait / fishing lure brand and webshop |
| **Primary purpose** | Sell and promote lures, brand story, categories/colorways, drops, guide shoppers to right bait |
| **Primary visitor actions** | Shop lures, builder flow, limited drops, new arrivals, best sellers, drop alerts, contact (when configured) |
| **Primary CTA** | Shop Lures |
| **Secondary CTAs** | Start the Builder, Explore Limited Drops, best sellers, alerts, contact |
| **Site type** | Product brand / ecommerce-oriented — **beyond basic AtlasFront starter** |

**AtlasFront classification:** Use AtlasFront for frontend foundation, `productBrand` recipe, layout/UI, content/config, visual QA, asset guidance, and contact gates. **Ecommerce, cart, checkout, Stripe, inventory, admin, and bait-builder logic remain client-specific** — not AtlasFront Core today.

---

## Selected / Candidate Homepage Recipe

| Item | Decision |
| ---- | -------- |
| **Primary recipe** | **productBrand** |
| **Why** | Product/catalog/brand-story first; drops, bundles, categories, shopping path |
| **Secondary recipe** | **landingPage** for limited drops, waitlists, campaigns |
| **Not recommended primary** | serviceBusiness, studioPortfolio, localBusiness, personalBrand |

Preview in AtlasFront main: `/recipes/product-brand` — see [`../client-homepage-recipes.md`](../client-homepage-recipes.md).

---

## Required Pages / Routes

### Minimum public (marketing / catalog layer — AtlasFront-aligned)

| Route | Needed | Notes |
| ----- | ------ | ----- |
| `/` | Yes | productBrand homepage |
| Shop / categories | Yes | `/shop`, categories, limited, bundles, best sellers |
| `/builder` | Yes (scope TBD) | Live site CTA exists — **V1 vs deferred** |
| `/about` | Yes | Existing copy on live site |
| `/stories`, `/blog` | Likely | Verify content ownership |
| `/contact` | Yes | Live page “coming soon” — launch blocker |
| Shipping / returns / FAQ | Yes | Some support URLs returned 404 on fetch — **verify in browser** |
| `/privacy`, `/terms` | Yes | Legal review required |

### Ecommerce (client-specific — not AtlasFront Core)

| Route | In scope? |
| ----- | --------- |
| `/cart`, `/checkout`, order confirmation | **TBD** — requires explicit scope split |
| Account / orders | TBD |

### Admin / backoffice (client-specific — not AtlasFront Core)

| Route | In scope? |
| ----- | --------- |
| `/backoffice/*` | **TBD** — separate from basic AtlasFront fork unless explicitly scoped |

---

## Content Responsibilities

| Content | Status | Owner |
| ------- | ------ | ----- |
| Homepage | Live copy exists; review for rebuild | Bronson (+ draft assist) |
| Product descriptions | TBD | Likely Bronson |
| About | Live copy exists | Bronson |
| FAQ, shipping, returns | TBD | Bronson / support |
| Legal (privacy, terms) | Live links; **not counsel-approved** | Client / legal |
| Testimonials / reviews | TBD | **Do not fabricate** |
| Blog / stories | TBD | Bronson |

**Approval owner:** Bronson Murray.

---

## Asset Status

| Asset | Status |
| ----- | ------ |
| Logo | Likely on live site; **source files TBD** |
| Favicon | TBD |
| OG / social image | TBD |
| Product / category images | **Needed** (grub, bloodworm, silverfish, shrimp, paddletail, crab, drops, bundles) |
| Field / catch photos | Optional — only if real and approved |
| Image ownership | **Needs confirmation** |

See [`../asset-starter-pack.md`](../asset-starter-pack.md), [`../social-preview-and-favicon-guide.md`](../social-preview-and-favicon-guide.md).

---

## Visual Direction

| Item | Direction |
| ---- | --------- |
| **Aesthetic** | Dark ocean; premium fishing product brand; Hawaiian origin + Netherlands-proven story |
| **Preset concept** | **boldDark** (primary); editorialPremium as secondary if story-led |
| **Colors** | Dark ocean, teal, indigo — **exact tokens TBD** |
| **Fonts** | TBD |
| **Reference sites** | Liked / disliked — TBD |
| **Accessibility** | Contrast on dark UI, product cards, CTAs, filters, forms, mobile shop |

Apply via [`../manual-visual-preset-adoption.md`](../manual-visual-preset-adoption.md); QA via [`../visual-qa-checklist.md`](../visual-qa-checklist.md).

---

## Contact Delivery Decision

| Item | Status |
| ---- | ------ |
| **Live site** | Contact page **“Coming soon”** |
| **AtlasFront outcome** | **TBD** — likely **Outcome 2** (alternate path) or **Outcome 3** (real provider before public launch) |
| **Outcome 1 (501 stub)** | OK for local/preview only — **not** ideal for public shop |
| **Provider** | Not selected in AtlasFront main |
| **Implementation** | Not in AtlasFront main |

Decide via [`../contact-delivery-launch-decision-gate.md`](../contact-delivery-launch-decision-gate.md). Do not leave public contact as “coming soon” without written acceptance.

---

## Launch / Deployment Notes

| Field | Value |
| ----- | ----- |
| **Domain** | hi-seaslures.com |
| **Production URL** | https://hi-seaslures.com/ |
| **Hosting target** | TBD |
| **DNS owner** | TBD |
| **Deadline** | TBD |
| **Launch approver** | Bronson Murray |

Production concerns: contact path, support pages, assets, checkout/Stripe if in scope, legal/support copy, market/shipping rules.

---

## Stop Conditions

**Do not create a client fork** until these are decided:

| # | Stop condition |
| - | -------------- |
| 1 | **Scope:** AtlasFront **productBrand marketing/catalog layer only** vs **full ecommerce + admin + builder rebuild** |
| 2 | **Migration:** Replace, migrate, or reference existing HI Seas Next.js/Django/Stripe work |
| 3 | **Stripe / checkout** in V1? |
| 4 | **Backoffice / admin** in V1? |
| 5 | **Bait builder** in V1 or deferred? |
| 6 | **Primary market:** U.S. vs Netherlands/EU vs both — shipping rules |
| 7 | **Contact** method and launch gate outcome (2 or 3) |
| 8 | **Product images** and rights confirmed |
| 9 | **Legal / shipping / returns / FAQ** finalized for public launch |
| 10 | **Domain / DNS / hosting** ownership and deadline |

---

## Known Limitations (AtlasFront framework)

These do **not** block kickoff documentation but **do** block treating HI Seas as a “basic starter fork”:

- No AtlasFront Core ecommerce, cart, checkout, or Stripe
- No CMS / admin / inventory in Core
- Contact delivery 501 stub unless provider sprint in **client copy**
- No config-selected recipe switching; manual `productBrand` adoption
- No runtime recipe validation helpers
- Bait builder = client-specific module candidate

---

## Recommended Next Action

| Intake result (048) | Ready with missing assets/content |
| Scope (049) | **Full V1 product build** — see [`hi-seas-lures-v1-scope-plan.md`](hi-seas-lures-v1-scope-plan.md) |
| Fork (050–052) | **Done** — frozen Sprint 053 — [`hi-seas-lures-feasibility-freeze.md`](hi-seas-lures-feasibility-freeze.md) |
| ------------- | -------------------------------------------------------------------------------------------------------- |

### Recommended scope split (from intake)

| Phase | Scope |
| ----- | ----- |
| **V1 — AtlasFront product-brand frontend** | `productBrand` homepage, brand/about, shop/category **previews**, contact decision, assets/visual, legal/support pages — **no new ecommerce engine unless explicitly scoped** |
| **V2 — Ecommerce** | Catalog, cart, checkout, Stripe, webhooks, shipping/tax |
| **V3 — Backoffice** | Products, orders, customers, discounts, inventory, content |
| **V4 — Builder** | Parameter selector, recommendation flow, guided UI |

**Next step for maintainers:**

1. Bronson confirms **V1-only vs full rebuild** and primary **market/shipping**.
2. Confirm **contact outcome** (2 or 3) and support email/path.
3. If **V1-only** is chosen → green-light **client fork** sprint (explicit authorization); use [`../client-fork-procedure.md`](../client-fork-procedure.md).
4. After first real fork completes → schedule [`../road-repave-audit-plan.md`](../road-repave-audit-plan.md).

**Do not create the client fork in AtlasFront main or a sibling folder until scope item #1 is decided.**

---

## Evidence To Capture In Client Fork (when authorized)

When fork proceeds, record per [`../client-delivery-workflow-index.md`](../client-delivery-workflow-index.md):

- Selected recipe (`productBrand`) and why
- Files changed (categories)
- Content and asset gaps
- Visual QA result
- Contact decision and test results
- Launch blockers
- Workflow friction
- Framework backlog candidates (e.g. interactive builder module, ecommerce module — **not automatic**)

---

## Framework Backlog Candidates (from intake)

| Candidate | Notes |
| --------- | ----- |
| productBrand recipe | Already exists — preview `/recipes/product-brand` |
| landingPage recipe | Limited drops / campaigns |
| Future interactive builder module | Client-specific; repeated need required |
| Future ecommerce module | Out of Core — explicit scope only |
| Future admin/backoffice | Out of Core — explicit scope only |
| Contact provider implementation | If outcome 3 at launch |

---

*HI Seas Lures kickoff version: Sprint 048 (intake), Sprint 049 (V1 scope link). Fork: not created.*
