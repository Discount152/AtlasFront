# HI Seas Lures Fork Bootstrap Evidence

AtlasFront main evidence for Sprint 050 — first real client fork bootstrap. Implementation lives in the **sibling client copy**, not in AtlasFront main.

Related: [`hi-seas-lures-kickoff.md`](hi-seas-lures-kickoff.md), [`hi-seas-lures-v1-scope-plan.md`](hi-seas-lures-v1-scope-plan.md), [`../client-fork-procedure.md`](../client-fork-procedure.md).

---

## Fork Summary

| Field | Value |
| ----- | ----- |
| **Client fork path** | `C:\Users\ekfkn\OneDrive\Desktop\Frameworks\hi-seas-lures-atlasfront` |
| **Creation method** | `git clone https://github.com/Discount152/AtlasFront` → `git remote remove origin` |
| **Source AtlasFront commit** | `813df11` — `docs(client): plan HI Seas V1 scope` |
| **Remote** | Removed — no remotes on client copy |
| **Baseline checks** | `pnpm install`, `lint`, `typecheck`, `build` — pass before and after bootstrap |
| **Homepage** | `productBrand` adopted at `/` in client copy only |
| **AtlasFront main `/`** | Unchanged (framework reference homepage) |

---

## Client Copy Files Changed (Bootstrap)

| File | Purpose |
| ---- | ------- |
| `src/app/page.tsx` | `ProductBrandHomepage` at `/` |
| `src/config/site.config.ts` | HI Seas Lures identity (email/phone empty — TBD) |
| `src/config/theme.config.ts` | Teal/indigo preview direction |
| `src/content/pages/product-brand-home.content.ts` | HI Seas starter copy |
| `src/content/pages/contact.content.ts` | Outcome 2 honesty (501 stub; alternate path TBD) |
| `README-CLIENT.md` | Client copy note |
| `HI_SEAS_FORK_BOOTSTRAP_REPORT.md` | Full bootstrap report in client repo |

Reusable recipe components and `/api/contact` route behavior unchanged.

---

## Route Smoke (Client Copy)

Port **3001** — all listed routes returned **200** in Sprint 050 smoke. `/` served HI Seas `productBrand` hero copy (“Conquer the HI Seas”).

---

## Known Limitations (Post-Bootstrap)

- No cart, checkout, Stripe, webhooks, builder, admin, or product catalog routes
- Contact outcome **2** — alternate path TBD; form remains 501 stub
- Assets, full nav, legal/shipping copy — Sprint 051+
- Public name spelling — confirm with Bronson
- Road Repave Audit — schedule after fork evidence (this doc + client report)

---

## Next Client Sprint

**HI Seas Sprint 052 — Product catalog data model + static storefront plan** — see [`hi-seas-lures-content-config-asset-baseline.md`](hi-seas-lures-content-config-asset-baseline.md) (Sprint 051 complete).

Phased V1 sequence: [`hi-seas-lures-v1-scope-plan.md`](hi-seas-lures-v1-scope-plan.md).

---

*Sprint 050 — fork bootstrap complete. AtlasFront main source unchanged.*
