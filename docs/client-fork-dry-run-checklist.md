# Client Fork Dry-Run Checklist

Post-intake checklist for **creating and validating a real client fork** immediately after [`real-client-kickoff-packet.md`](real-client-kickoff-packet.md) — **without** performing this sprint in AtlasFront main and **without** a fake client.

Related: [`real-client-fork-start-gate-final-review-report.md`](real-client-fork-start-gate-final-review-report.md), [`client-fork-procedure.md`](client-fork-procedure.md), [`client-approval-signoff-workflow.md`](client-approval-signoff-workflow.md), [`client-implementation-handoff-template.md`](client-implementation-handoff-template.md), [`local-preview-checklist.md`](local-preview-checklist.md), [`client-delivery-workflow-index.md`](client-delivery-workflow-index.md).

Sprint 067 — dry-run checklist; Sprint 093 — aligned with fork start gate. **Documentation only** — not a generator, not HI Seas work.

**Historical validation evidence (fictional scenarios):** [`dry-runs/first-real-client-fork-dry-run.md`](dry-runs/first-real-client-fork-dry-run.md), [`dry-runs/recipe-adoption-dry-run.md`](dry-runs/recipe-adoption-dry-run.md). Do **not** copy fake business names into a real fork.

---

## Purpose

After **scope approval** and **[fork start gate](client-fork-procedure.md#client-fork-start-gate-after-scope-approval)** pass, this checklist validates the fork **after** copy — before deep implementation.

| Phase | Doc |
| ----- | --- |
| Approval | [`client-approval-signoff-workflow.md`](client-approval-signoff-workflow.md) — `CLIENT-SCOPE-APPROVAL` |
| Fork start gate | [`client-fork-procedure.md`](client-fork-procedure.md#client-fork-start-gate-after-scope-approval) |
| Copy/create fork | [`client-fork-procedure.md`](client-fork-procedure.md) — Creating A Client Copy |
| **This checklist** | Post-copy → customization → preview → dry-run sign-off |
| After sign-off | [`client-implementation-handoff-template.md`](client-implementation-handoff-template.md) |
| Public launch | [`client-launch-readiness-checklist.md`](client-launch-readiness-checklist.md) |

**Not:** fork start gate (runs **before** copy); not implementation handoff (runs **after** this sign-off).

---

## 0. Handoff from fork start gate

Confirm passed [`client-fork-procedure.md` fork start gate](client-fork-procedure.md#client-fork-start-gate-after-scope-approval):

| Handoff field | Recorded |
| ------------- | -------- |
| `CLIENT-SCOPE-APPROVAL.md` reference | |
| Private fork path | |
| Approved recipe, routes, modules | |
| Contact outcome 1/2/3 | |
| Gated-work routing | |
| Yellow / missing inputs | |

---

## 1. Intake Completion Check

**Stop — return to intake** if any row is unknown without documented owner/deferral (should already pass fork start gate):

| # | Confirmed in kickoff summary |
| - | ---------------------------- |
| 1 | Client / public brand name |
| 2 | Decision maker |
| 3 | Primary site goal + primary CTA |
| 4 | Selected recipe (`serviceBusiness`, `studioPortfolio`, `localBusiness`, `productBrand`, `landingPage`, `personalBrand`) + rationale |
| 5 | Required routes + excluded routes |
| 6 | Feature modules in v1 (services, gallery, faq, testimonials, team, contact) |
| 7 | Contact outcome **1**, **2**, or **3** |
| 8 | Visual readiness state ([`visual-launch-readiness-workflow.md`](visual-launch-readiness-workflow.md)) |
| 9 | Gallery readiness (no / partial / launch-ready) if `/gallery` in scope |
| 10 | Content ownership (client vs developer; placeholders listed) |
| 11 | Preview goal vs launch target / date |
| 12 | Explicit v1 non-goals recorded |

Also: [`first-real-client-readiness-gate.md`](first-real-client-readiness-gate.md) allows AtlasFront workflow.

---

## 2. Fork / Copy Setup

Follow [`client-fork-procedure.md`](client-fork-procedure.md) — manual only.

| Check | OK |
| ----- | -- |
| Client copy path is **sibling** to AtlasFront (not inside `AtlasFront/`) | |
| AtlasFront **main** working tree still clean (no client edits in main) | |
| Copy method chosen (clone **or** robocopy + `git init`) | |
| `git remote -v` — AtlasFront origin **removed** or replaced with client remote | |
| Starting AtlasFront commit recorded (e.g. `8940439` at copy time) | |
| Kickoff summary copied into client project notes | |
| HI Seas fork **not** used unless explicitly reauthorized | |

---

## 3. Post-Copy Verification

Run **inside the client copy only** — scripts from `package.json`:

```bash
pnpm install
pnpm lint
pnpm typecheck
pnpm build
```

| Check | OK |
| ----- | -- |
| All four commands pass | |
| Route count noted from build output (baseline ~**27** routes on uncustomized copy; changes if routes added/removed) | |
| `rg -i "hi-seas-lures|/examples/hi-seas-lures|conditional-site-chrome|Hsl[A-Z]" src` — **no matches** | |
| Removed-test guardrail search (project verification set) — **no matches** in client copy | |
| No accidental edits committed to AtlasFront main | |

**Stop** if baseline fails — fix copy/install before customization.

---

## 4. Customization Order (recommended)

Order-of-operations only — **not** automation.

| Step | Work |
| ---- | ---- |
| 1 | `src/config/site.config.ts` — name, URL, business block, social |
| 2 | `src/config/` nav, footer, SEO — site identity |
| 3 | Homepage — manual recipe adoption ([`homepage-recipe-adoption-guide.md`](homepage-recipe-adoption-guide.md)) |
| 4 | Core pages — about, services framing, legal placeholders |
| 5 | Feature content — services records, gallery, faq, testimonials, team, contact |
| 6 | Assets — `public/` per [`visual-launch-readiness-workflow.md`](visual-launch-readiness-workflow.md) |
| 7 | Contact copy + confirm Outcome 1/2/3 behavior matches [`contact-delivery-launch-decision-gate.md`](contact-delivery-launch-decision-gate.md) |
| 8 | Nav/footer alignment with selected routes |
| 9 | [`local-preview-checklist.md`](local-preview-checklist.md) |
| 10 | [`visual-qa-checklist.md`](visual-qa-checklist.md) + [`token-change-safety-gate.md`](token-change-safety-gate.md) if tokens changed |
| 11 | [`client-launch-readiness-checklist.md`](client-launch-readiness-checklist.md) before public launch |

---

## 5. Recipe Adoption Check

| Check | OK |
| ----- | -- |
| Recipe named in kickoff summary | |
| Previewed in AtlasFront main at `/recipes/<slug>` if helpful | |
| `src/app/page.tsx` wired to correct recipe component | |
| Matching `*-home.content.ts` replaced — not starter/demo copy | |
| Optional sections omitted per content contract ([`recipe-content-contract-audit.md`](recipe-content-contract-audit.md)) | |
| [`recipe-validation-strategy.md`](recipe-validation-strategy.md) spot-check if unsure | |
| Config-selected recipe switcher **not** assumed (manual only) | |

Recipe preview slugs: `service-business`, `studio-portfolio`, `local-business`, `product-brand`, `landing-page`, `personal-brand`.

---

## 6. Content Replacement Check

| Area | Replaced or explicitly temporary? | OK |
| ---- | ----------------------------------- | -- |
| Homepage / recipe content | | |
| About | | |
| Services list + detail bodies | | |
| Gallery items + page intro | | |
| FAQ | | |
| Testimonials (permission if published) | | |
| Team | | |
| Contact page + form note | | |
| Metadata / SEO defaults | | |
| Privacy / terms | | |

**Stop** if AtlasFront reference copy (“module roadmap”, framework principles) still visible on client draft.

---

## 7. Asset / Visual Readiness Check

Per [`visual-launch-readiness-workflow.md`](visual-launch-readiness-workflow.md) and kickoff asset table:

| Asset | Status | Preview OK? | Launch-blocking? |
| ----- | ------ | ----------- | ---------------- |
| Logo / text brand | | | |
| Favicon | | | |
| OG / social | | | |
| Gallery images | | | If gallery is primary proof |
| Other imagery | | | Recipe-dependent |
| Brand tokens | | | If contrast fails QA |
| Typography | | | |

Record overall state: **Local Client Preview** vs **Public Launch Candidate**.

---

## 8. Contact Outcome Check

| Outcome | Verified |
| ------- | -------- |
| **1 — Stub honest** | Form shows 501 message; not marketed as sending mail at launch |
| **2 — Alternate path** | Mailto/tel/social/external primary; form honest or de-emphasized |
| **3 — Provider required** | Provider sprint **not** started until gate + criteria; blocks launch until done |

Valid POST → **501** `CONTACT_DELIVERY_NOT_CONFIGURED` is **correct** for Outcomes 1 and 2 when honest.

---

## 9. Local Preview Check

Complete [`local-preview-checklist.md`](local-preview-checklist.md) in the client copy.

| Check | OK |
| ----- | -- |
| `pnpm dev` — site loads | |
| Preview limitations documented in fork notes | |
| Missing assets visible — not hidden as final | |
| Contact behavior matches chosen outcome | |

---

## 10. Route Smoke Check (manual)

Lightweight click-through — **no** automated smoke tooling.

| Route | In v1 scope? | Loads? | Notes |
| ----- | ------------ | ------ | ----- |
| `/` | | | Client recipe homepage |
| `/about` | | | |
| `/services` | | | |
| `/services/<one-slug>` | | | Real client slug |
| `/gallery` | | | |
| `/faq` | | | |
| `/testimonials` | | | |
| `/team` | | | |
| `/contact` | | | Form + studio block |
| `/privacy` | | | |
| `/terms` | | | |
| `/recipes/*` | Usually **no** on client site | | Remove or exclude from nav if not needed |
| Invalid path (e.g. `/not-a-page`) | | | Expect 404 |

Optional API smoke (contact):

```powershell
# Expect 501 for valid body when Outcome 1/2
Invoke-WebRequest -Uri "http://localhost:3000/api/contact" -Method POST -Body '{"name":"Test","email":"t@example.com","message":"Hi"}' -ContentType "application/json" -UseBasicParsing
```

---

## 11. Client Fork Sign-Off Template

Copy into client repo `docs/` or project notes when dry-run phase is complete:

```markdown
## Client Fork Dry-Run Sign-Off

- **Date:**
- **Client / business:**
- **Fork path / repo:**
- **AtlasFront source commit:**
- **Performed by:**

### Scope
- **Selected recipe:**
- **Routes in v1:**
- **Feature modules:**
- **Contact outcome:** (1 | 2 | 3)
- **Visual readiness:**
- **Gallery readiness:** (no | partial | launch-ready | N/A)

### Verification
- [ ] Intake + start gate complete
- [ ] Post-copy: install, lint, typecheck, build pass
- [ ] Customization order steps 1–8 addressed (or deferred with owner)
- [ ] Route smoke completed
- [ ] Local preview checklist completed

### Readiness
- **Content:** (draft OK | launch-ready | gaps: …)
- **Assets:** (gaps: …)
- **Preview limitations:**
- **Launch blockers:**
- **Explicit non-goals (v1):**
- **Recommended next work:** (content | assets | contact provider | deploy prep — not automatic sprint)

### AtlasFront main
- [ ] Confirmed no client changes in AtlasFront main
```

---

## 12. Failure / Stop Conditions

**Stop and fix before continuing** if:

| Condition | Action |
| --------- | ------ |
| Intake / start gate incomplete | Return to [`real-client-kickoff-packet.md`](real-client-kickoff-packet.md) |
| Lint / typecheck / build fails | Fix baseline — do not patch around in content only |
| HI Seas / removed-test strings in `src/` | Remove artifacts; do not ship |
| Starter copy would pass as client-final | Replace or document temporary |
| Contact Outcome 3 chosen but provider not planned | Schedule implementation sprint; do not launch |
| Scope creep (ecommerce, CMS, admin, booking) | Re-scope; update non-goals |
| Changes only in AtlasFront main | Move work to client copy |
| Route smoke fails on in-scope routes | Fix before stakeholder sign-off |

---

## Handoff After Sign-Off

When dry-run sign-off is complete and blockers are known:

1. Complete [`client-implementation-handoff-template.md`](client-implementation-handoff-template.md) (identity, sprint lanes, content/asset/visual plans, no-clone check, contact outcome, v1 non-goals, report-back rules)
2. Plan **one** client-specific implementation sprint lane at a time in the **fork only**
3. Do **not** auto-start contact provider, ecommerce, or Road Repave
4. Feed reusable friction to [`framework-backlog.md`](framework-backlog.md) via [`sprint-decision-checklist.md`](sprint-decision-checklist.md)
5. Before public launch: [`client-launch-readiness-checklist.md`](client-launch-readiness-checklist.md) → [`first-deploy-checklist.md`](first-deploy-checklist.md)
6. After launch: post-launch handoff → ongoing upkeep; upstream ports per [`client-fork-upkeep-upstream-update-strategy.md`](client-fork-upkeep-upstream-update-strategy.md) + post-launch §34

---

*Client fork dry-run checklist version: Sprint 085 — post-launch upkeep pointer.*
