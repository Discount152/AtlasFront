# HI Seas Lures — Catalog / Static Storefront Evidence

AtlasFront main evidence for **HI Seas Sprint 052**. Catalog and `/shop` live in the client copy only.

Related: [`hi-seas-lures-content-config-asset-baseline.md`](hi-seas-lures-content-config-asset-baseline.md), [`hi-seas-lures-v1-scope-plan.md`](hi-seas-lures-v1-scope-plan.md).

---

## Client Fork

| Field | Value |
| ----- | ----- |
| **Path** | `C:\Users\ekfkn\OneDrive\Desktop\Frameworks\hi-seas-lures-atlasfront` |
| **Source client commit (start)** | `fca00f2` |

---

## What Shipped (Client Copy)

| Item | Detail |
| ---- | ------ |
| **Catalog module** | `src/features/catalog/` — types, helpers, card/grid (no price/stock/SKU) |
| **Content** | `src/content/catalog/catalog.content.ts` |
| **Route** | `/shop` — static preview, checkout-not-live status note |
| **Homepage** | Primary CTA **Shop Lures** → `/shop` |
| **Nav / sitemap** | Shop link + `/shop` in sitemap |

---

## Checks & Smoke

Client: lint, typecheck, build — pass. `/shop` returns 200; no buy/cart UI.

---

## Still Deferred

Cart, checkout, Stripe, webhooks, product detail routes, builder, admin, contact provider.

---

## Next Client Sprint

**053 — Product detail route plan + catalog listing UX** (no Stripe until cart foundation).

---

*Sprint 052 — AtlasFront main `src/` unchanged.*
