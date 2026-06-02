# HI Seas Lures V1 Scope Plan

Reconciles **HI Seas Lures V1** scope before creating a client fork. **Planning only** — no fork created in this document’s sprint.

Related: [`hi-seas-lures-kickoff.md`](hi-seas-lures-kickoff.md), [`../client-delivery-workflow-index.md`](../client-delivery-workflow-index.md), [`../client-fork-procedure.md`](../client-fork-procedure.md), [`../contact-delivery-launch-decision-gate.md`](../contact-delivery-launch-decision-gate.md), [`../road-repave-audit-plan.md`](../road-repave-audit-plan.md).

Sprint 049 — user-confirmed V1 decisions recorded. **AtlasFront main** remains the framework product.

---

## Scope Correction — Feasibility Freeze (Sprint 053)

The **full V1 rebuild sequence below is paused**. HI Seas fork work through Sprint 052 is **frozen as feasibility evidence** in `hi-seas-lures-atlasfront`.

| Item | Status |
| ---- | ------ |
| **Full ecommerce / admin / builder rebuild** | **Paused** — not automatic next work |
| **Fork folder** | Retained — not deleted |
| **`/shop`** | Retained as **static proof** only |
| **Resume** | Only with **explicit reauthorization** from Bronson |

See [`hi-seas-lures-feasibility-freeze.md`](hi-seas-lures-feasibility-freeze.md). Sprint sequence in this doc is **historical planning**, not an active queue.

---

## Purpose

Sprint 048 intake treated HI Seas as blocked until scope was chosen. The user has now confirmed V1 is a **full client product build** (not a simple `productBrand` marketing/catalog fork only).

This plan:

- Records confirmed decisions
- Separates **AtlasFront Core** from **HI Seas client fork** work
- Defines architecture lanes and a **phased sprint sequence**
- States **fork readiness** for Sprint 050 bootstrap only
- Protects AtlasFront main from HI Seas–specific pollution

**No client fork has been created yet.**

---

## Confirmed V1 Decisions (Sprint 049)

| Decision | Value |
| -------- | ----- |
| **Homepage recipe** | **productBrand** |
| **Contact delivery** | **Outcome 2** — alternate contact path (email/phone/social/support link); **not** AtlasFront 501 form as primary support |
| **Primary market** | **Both** U.S. and EU/NL |
| **Bait builder** | **In V1** — yes |
| **Stripe / checkout** | **In V1** — yes |
| **Backoffice / admin** | **In V1** — yes |

**Implication:** V1 is a **HI Seas client implementation** using AtlasFront as **frontend foundation** (layout, tokens, recipes, content/config patterns, QA docs). Ecommerce, payments, builder, and admin are **client-fork features** — not AtlasFront Core in Sprint 049 or Sprint 050 bootstrap.

---

## Scope Classification

| Area | In V1? | AtlasFront Core? | HI Seas client fork? | Notes |
| ---- | ------ | ------------------ | -------------------- | ----- |
| productBrand homepage | Yes | Recipe exists; main unchanged | Adopt at `/` in fork | Preview `/recipes/product-brand` |
| Brand / about content | Yes | Patterns only | Content modules in fork | Live copy as reference |
| Shop / category preview pages | Yes | No shop module in Core | Client routes + UI | May start static, then dynamic |
| Product catalog | Yes | No | Client data layer + listing | Not starter `getServices()` pattern |
| Product detail pages | Yes | No | Client PDP routes | Per-SKU content/images |
| Cart | Yes | No | Client cart state/API | Drawer, persistence, totals |
| Checkout | Yes | No | Client checkout flow | Order-first vs cart-first TBD |
| Stripe integration | Yes | No | Client Stripe + env secrets | **Deps in fork only** |
| Webhooks | Yes | No | Client API routes | Paid/pending order state |
| Order confirmation | Yes | No | Client post-checkout UX | |
| Shipping logic | Yes | No | Client rules | U.S. + EU/NL complexity |
| Tax / market rules | Yes | No | Client/legal config | Currency strategy TBD |
| Bait builder | Yes | No | Client feature module | Parameter + recommendation data |
| Builder recommendation data | Yes | No | Client-owned data/rules | Not in Core registry |
| Backoffice / admin | Yes | No | Client protected routes | Products, orders, customers |
| Inventory | Likely V1 | No | Client admin + DB | If in prior HI Seas scope |
| Customer / order management | Yes | No | Client admin | |
| Contact alternate path | Yes | Honest limitation OK | mailto/tel/social/support email in content | Outcome 2 — no provider sprint required for launch if path is real |
| Legal / support pages | Yes | Placeholder patterns | Client-final copy | Shipping, returns, FAQ, privacy, terms |
| Visual / theme customization | Yes | Token system in Core | `globals.css` + assets in fork | boldDark / ocean palette |
| Assets / media | Yes | Guidance docs | `public/` in fork | Product photos critical |

**Summary:** AtlasFront Core stays **mostly unchanged**. HI Seas fork owns **ecommerce + builder + admin**. Patterns may become **future AtlasFront module candidates** only after **2+ forks** need the same thing (see Road Repave Audit).

---

## V1 Architecture Lanes

### Lane A — AtlasFront client foundation

- Create client fork (Sprint 050 — when authorized)
- Adopt `productBrand` at `/`
- Configure `site.config`, nav, footer, SEO
- Apply HI Seas visual direction (tokens)
- Place baseline assets
- **Keep AtlasFront main clean**

### Lane B — Product brand frontend

- Homepage (`productBrand` content)
- Product/category **preview** and merchandising bands
- About / story
- Support pages (shipping, returns, FAQ)
- Legal pages
- Contact page with **alternate path** (Outcome 2)

### Lane C — Ecommerce storefront

- Product catalog model + listing
- Filters (shape, color, etc. — per live site)
- Product detail pages
- Limited drops, bundles, new arrivals, best sellers
- Cart entry points from homepage/shop

### Lane D — Stripe / payments

- Stripe account + env contract in **client fork**
- Checkout / Payment Element (or existing HI Seas pattern)
- Webhook handlers
- Order state machine (pending / paid / failed)
- Production verification checklist

### Lane E — Builder / recommendation flow

- Fishing parameter model (species, environment, shape, color, …)
- Guided step UI
- Recommendation output → product links
- Animation polish **optional** later within V1

### Lane F — Backoffice / admin

- Auth boundary for admin (client-specific)
- Product CRUD
- Order management
- Customer records
- Discounts / content tools if in scope
- Inventory / QR flows if retained from prior work

### Lane G — Market / shipping / legal

- **U.S. + EU/NL** positioning and shipping rules
- Currency display strategy (single vs multi — TBD)
- Consumer rights copy (EU)
- Final shipping/returns/FAQ/privacy/terms
- No fabricated reviews or catch claims

---

## Recommended V1 Sprint Sequence

Phased sequence — **Sprint 050 is bootstrap only**, not the whole V1 build.

| Sprint | Focus | Scope |
| ------ | ----- | ----- |
| **050** | **Client fork + productBrand bootstrap** | Sibling copy, remote policy, install, lint/typecheck/build, `productBrand` at `/`, minimal site identity — **no** Stripe/cart/admin/builder |
| 051 | Content / config / assets / visual baseline | HI Seas copy, nav, tokens, logo/favicon/OG priority |
| 052 | Product catalog data model + static storefront routes | Types, seed data strategy, `/shop` skeleton |
| 053 | Product detail + category/listing UX | PDP, filters, listing grids |
| 054 | Cart foundation | Drawer, line items, persistence |
| 055 | Stripe checkout plan + env contract | Keys, flows, security doc in fork |
| 056 | Stripe checkout implementation | Client-only deps |
| 057 | Webhooks + order confirmation | E2E test plan |
| 058 | Builder contract + data model | Parameters, rules, types |
| 059 | Builder UI flow | Steps, recommendation result |
| 060 | Backoffice architecture plan | Routes, auth, roles |
| **061+** | Backoffice implementation phases | Products, orders, customers, inventory |

Adjust ordering if fork evidence shows dependencies (e.g. catalog before homepage product bands).

**Road Repave Audit:** Schedule after **first real client fork report** (post–050 or post–051), before promoting any HI Seas module to AtlasFront Core.

---

## Fork Readiness Decision

| Decision | Status |
| -------- | ------ |
| **Safe to create fork next?** | **Yes — Sprint 050 bootstrap only** |
| **Safe to implement full V1 in fork sprint?** | **No** — must follow phased sequence above |
| **AtlasFront main changes in 050?** | **No** — fork only |

Sprint 050 creates the **container** and **productBrand** baseline. Ecommerce, Stripe, builder, and admin land in **051+** in the **client fork**.

---

## Remaining Decisions Before Sprint 050

Do not invent answers — confirm with Bronson:

| # | Decision |
| - | -------- |
| 1 | Client folder/repo name (e.g. `atlasfront-hi-seas-lures`) |
| 2 | Git init in fork; remove `origin` vs client remote |
| 3 | Existing HI Seas codebase: **reference-only** vs **migration source** |
| 4 | Official public name: HI Seas Lures vs HI-Seas Lures |
| 5 | Support email / phone / social for Outcome 2 contact path |
| 6 | Primary currency strategy (USD/EUR/both) |
| 7 | Shipping rules copy per market |
| 8 | Asset source folder / handoff from current site |
| 9 | Existing product data export (CSV/DB/API) available? |
| 10 | Stripe account ownership and test vs live mode |
| 11 | Admin auth approach (simple secret vs full auth) |
| 12 | Launch deadline |

---

## Risk Register

| Risk | Impact | Mitigation |
| ---- | ------ | ---------- |
| V1 scope too large | Schedule slip, quality debt | Strict phased sprints; 050 = bootstrap only |
| Ecommerce complexity | Underestimated build | Catalog → cart → checkout sequence; no cram in 050 |
| U.S. + EU/NL markets | Legal/shipping/tax errors | Lane G early; legal review; clear market copy |
| Stripe production | Payment failures at launch | Staging webhooks; checklist in fork deploy doc |
| Admin/backoffice creep | Unbounded V1 | Architecture plan (060) before deep build |
| Builder logic creep | Custom one-off forever | Contract + data model (058) before UI |
| Contact path ambiguity | Support gaps | Outcome 2 with visible email/phone — not “coming soon” |
| Asset / product data gaps | Empty shop | Asset priority in 051; block launch without images |
| Migration uncertainty | Rework | Explicit reference-only vs migrate decision |
| AtlasFront Core pollution | Framework drift | Core protection rules below; repave audit gate |

---

## AtlasFront Core Protection Rules

1. **Do not** add HI Seas ecommerce, builder, or admin logic to **AtlasFront main**.
2. **Do not** add Stripe, cart, or admin **dependencies** to AtlasFront main for HI Seas.
3. **Do not** change `/`, recipe system, or sitemap in main for this client.
4. **Do not** promote HI Seas features to Core without repeated reuse + Road Repave Audit.
5. **Do** document friction and module candidates in fork reports → [`../framework-backlog.md`](../framework-backlog.md).
6. **Do** use AtlasFront recipes, tokens, layout, and checklists in the **client fork** only.

---

## Future AtlasFront Module Candidates (future-only)

| Candidate | Trigger |
| --------- | ------- |
| Product catalog module | 2+ forks need similar catalog |
| Cart / checkout module | Repeated Stripe + cart patterns |
| Guided builder module | Repeated recommendation UIs |
| Admin/backoffice starter | Repeated client admin needs |
| Inventory module | Repeated stock/QR needs |
| productBrand ecommerce extensions | Recipe + shop integration pattern stabilizes |
| Animated interactive sections | Repeated motion needs |

**None** implemented in AtlasFront Core during HI Seas V1 planning or Sprint 050.

---

## Recommended Next Action

**Sprint 050 — Create HI Seas client fork + productBrand bootstrap**

Sprint 050 scope (when user authorizes):

- Create sibling client copy per [`../client-fork-procedure.md`](../client-fork-procedure.md)
- Remove or set safe git remote
- `pnpm install` / lint / typecheck / build
- Adopt `productBrand` at `/`
- Minimal `site.config` + nav for HI Seas
- **Do not** implement ecommerce, Stripe, builder, or admin
- Record fork evidence report for Road Repave trigger

---

*HI Seas Lures V1 scope plan version: Sprint 049. Fork created Sprints 050–052; **frozen Sprint 053**.*
