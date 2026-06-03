# Post-Launch Client Handoff And Maintenance Intake

After go-live: record **what launched**, what **limitations and future work** remain, and how **ongoing updates** are submitted — without scope drift or fake support contracts.

Related: [`phase-3-maintenance-systems-planning.md`](phase-3-maintenance-systems-planning.md), [`gated-work-registry.md`](gated-work-registry.md), [`client-launch-signoff-go-live-decision-workflow.md`](client-launch-signoff-go-live-decision-workflow.md), [`client-launch-readiness-checklist.md`](client-launch-readiness-checklist.md), [`client-change-request-workflow.md`](client-change-request-workflow.md), [`client-implementation-sprint-report-template.md`](client-implementation-sprint-report-template.md), [`post-launch-client-handoff-maintenance-intake-polish-report.md`](post-launch-client-handoff-maintenance-intake-polish-report.md).

Sprint 077 — **handoff + intake only**; no maintenance work, deploy, pricing, legal, or SLA language.

---

## Mandatory Distinction

```txt
launch sign-off / go-live ≠ post-launch handoff ≠ ongoing maintenance intake ≠ scope change request
```

| Stage | Meaning |
| ----- | ------- |
| **Launch sign-off / go-live** | Site approved and ready to go public ([`client-launch-signoff-go-live-decision-workflow.md`](client-launch-signoff-go-live-decision-workflow.md)) |
| **Post-launch handoff** | One-time snapshot of **what actually went live** |
| **Maintenance intake** | Future updates, fixes, and client requests **after** launch |
| **Scope change request** | Changes that alter approved v1 scope ([`client-change-request-workflow.md`](client-change-request-workflow.md)) |

**Launch is not maintenance.** Filled records stay in the **client fork** or private PM — **not** AtlasFront main.

---

## Client Fork Record Ladder (Do Not Merge)

| Workflow stage | Client fork / private record |
| -------------- | ---------------------------- |
| Scope approval before build | `docs/CLIENT-SCOPE-APPROVAL.md` |
| Launch sign-off | `docs/CLIENT-LAUNCH-SIGNOFF.md` |
| Go-live decision | `docs/CLIENT-GO-LIVE-DECISION.md` |
| **Post-launch handoff** | `docs/CLIENT-POST-LAUNCH-HANDOFF.md` |
| **Ongoing maintenance / updates** | `docs/CLIENT-MAINTENANCE-REQUESTS.md` |
| Scope-changing requests | `docs/CLIENT-CHANGE-REQUESTS.md` |
| Preview feedback | Per [`client-preview-feedback-workflow.md`](client-preview-feedback-workflow.md) |
| QA findings / launch blockers | `CLIENT-QA-FINDINGS.md` / `CLIENT-LAUNCH-BLOCKERS.md` per [`client-qa-launch-blocker-triage-workflow.md`](client-qa-launch-blocker-triage-workflow.md) |

Optional per request: `docs/maintenance-requests/MNT-###.md`.

---

## Yellow Vs Post-Launch Update

| Label | Meaning |
| ----- | ------- |
| **Yellow accepted at launch** | Known limitation **explicitly accepted** as acceptable for public launch (written; often in blocker log + launch sign-off) |
| **Needs post-launch update** | **Planned follow-up work** after handoff — may fix a Yellow item or be separate improvement |

A Yellow item **may** also generate a maintenance request (`MNT-###`), but the labels are **not identical**.

---

## 1. Purpose And Audience

**Audience:** Client + developer/delivery lead after production deploy.

**Share with the client:**

> Post-launch handoff confirms what went live, what limitations or future items remain, what you should keep track of, and how to submit future update requests.

**Not:** Legal support obligations, paid maintenance terms, response-time guarantees, or pricing.

**Developer rules:**

- Complete handoff **once** (or on major relaunch) in `CLIENT-POST-LAUNCH-HANDOFF.md`.
- Route routine post-launch work through `CLIENT-MAINTENANCE-REQUESTS.md`.
- Route scope changes through change requests — do not blur with maintenance.

---

## 2. Post-Launch Handoff Record Template

**One-time snapshot** in client fork: `docs/CLIENT-POST-LAUNCH-HANDOFF.md`.

```markdown
# Post-Launch Handoff

- **Client / business:**
- **Client fork / repo:**
- **Launch / go-live date:**
- **Launch candidate commit:**
- **Deployed commit (if known):**
- **Production URL:**
- **Launch sign-off ref:** CLIENT-LAUNCH-SIGNOFF.md
- **Go-live decision ref:** CLIENT-GO-LIVE-DECISION.md
- **Handoff completed by / date:**

## Delivered at launch
- **Site goal:**
- **Scope approval ref:** CLIENT-SCOPE-APPROVAL.md
- **Primary recipe:**
- **Modules live:**
- **Pages/routes live:**
- **Routes excluded:**
- **V1 non-goals still excluded:**

## Contact at launch
- **Outcome:** 1 / 2 / 3
- **Behavior summary:**
- **Limitations:**

## Content / assets / identity (summary)
- **Content state:** (see §6–§8 tables in workflow)
- **Asset/visual state:**
- **No-clone confirmation:**

## Limitations & future
- **Yellow acceptances:** (list or none)
- **Post-launch follow-ups:**
- **Future-phase table:** (list or none)

## Responsibilities
- **Client after launch:**
- **Build after launch:**
- **Maintenance request path:** CLIENT-MAINTENANCE-REQUESTS.md

## Post-launch checks
- **Checklist used:** client-launch-readiness-checklist.md § Post-Launch
- **Results summary:** (copy/summarize here — checklist owns operational ticks)

## Next follow-up
- **Recommended:**
```

No legal signature, pricing, or invoice fields.

---

## 3. Delivered Scope Summary

Summarize from scope approval, handoff, sprint reports, and launch sign-off:

- Site goal delivered  
- Approved scope version  
- Live pages/routes, sections, modules  
- Primary recipe + borrowed patterns  
- Intentionally excluded pages/features  
- v1 non-goals still excluded  

Helps future maintainers know what **actually** launched.

---

## 4. Launched Routes / Pages / Modules Summary

List what is **live** (in-scope only):

`/`, `/about`, `/services`, `/services/[slug]`, `/gallery`, `/faq`, `/testimonials`, `/team`, `/contact`, `/privacy`, `/terms`, recipe-specific sections, excluded routes.

**Post-launch smoke (manual):** Pass / Partial / Fail / Not run — homepage, key routes, 404 on invalid slug. No automated tooling.

---

## 5. Contact Behavior At Launch

Outcomes per [`contact-delivery-launch-decision-gate.md`](contact-delivery-launch-decision-gate.md):

| Outcome | At launch |
| ------- | --------- |
| **1** | Honest stub/limitation — document; no misleading success |
| **2** | Approved phone/email/social/external path |
| **3** | Only if provider separately scoped **and** implemented |

Post-launch contact **changes** → maintenance request; outcome change → change request + contact gate.

---

## 6. Content State At Launch

Per area classify:

```txt
Final at launch | Yellow accepted | Needs post-launch update | Future phase | Not included
```

Areas: homepage, about, services, details, gallery copy, FAQ, testimonials, team, contact, metadata, privacy/terms.

---

## 7. Asset / Visual State At Launch

Per asset classify:

```txt
Public Launch Candidate | Yellow accepted | Needs post-launch follow-up | Future phase | Not included
```

Areas: logo, favicon, OG, gallery, imagery, colors, fonts, tokens, visual QA, licensing.

Readiness states: [`visual-launch-readiness-workflow.md`](visual-launch-readiness-workflow.md).

---

## 8. No-Clone / Custom Identity Confirmation

**Rule:** Same framework quality system. Different client visual identity.

Record: differences from starter; brand visible; key copy/asset/section choices; remaining visual limits; post-launch visual follow-up if any.

---

## 9. Known Limitations At Launch

Classify each:

```txt
Yellow accepted at launch | Post-launch follow-up needed | Future phase | Not included | Resolved before launch
```

Fields: limitation, why it launched, who accepted, follow-up owner, target date if known, visitor impact.

Examples: temp favicon, partial gallery, pending OG, Outcome 2 contact path, deferred polish, client/external legal review later — **no legal contract language**.

---

## 10. Future-Phase Items

Table deferred work (not in v1 now):

CMS, admin, ecommerce, booking, portal, provider form, gallery lightbox, blog, motion, extra pages, automation, etc.

Classify: **Future phase** | **Needs discovery** | **Needs approval** | **Needs provider decision** | **Framework/Core candidate** | **Not included**.

Future phase ≠ included now.

---

## 11. Client Responsibilities After Launch

Examples: review live site; report broken links; supply future copy/images; approve contact changes; maintain domain/DNS/provider access; external legal review of privacy/terms; prioritize future phases; submit requests via `CLIENT-MAINTENANCE-REQUESTS.md`.

**Not** legal obligations or SLA commitments.

---

## 12. Developer / Build Responsibilities After Launch

Examples: complete handoff record; document limitations; run agreed post-launch checks; classify requests; route urgent vs normal; maintain fork history; recommend next sprint; keep private records out of AtlasFront main.

**Does not** define paid support, response times, or maintenance contracts.

---

## 13. Post-Launch Check Summary

1. Run operational checks in [`client-launch-readiness-checklist.md`](client-launch-readiness-checklist.md) § **Post-Launch Checks**.  
2. **Copy or summarize results** into `CLIENT-POST-LAUNCH-HANDOFF.md` — do not duplicate the full checklist here.

Typical checks: production homepage, key routes, contact as approved, nav/footer, responsive spot-check, no starter/demo copy, sitemap/robots if relevant, Yellow items still documented.

No deployment automation or automated monitoring.

---

## 14. Maintenance / Update Request Intake

**Ongoing log:** `docs/CLIENT-MAINTENANCE-REQUESTS.md` (append) or `docs/maintenance-requests/MNT-###.md`.

```markdown
## Maintenance Request — [title]

- **Client / business:**
- **Requested by / date:**
- **Description (client language):**
- **Affected page/route/section/module:**
- **Affected area:** content / asset / contact / style / bug / feature idea
- **Urgency:** Urgent / Normal
- **Classification:** (see §15)
- **Status:** New / In progress / Resolved / Deferred / Rejected / → CR
- **Owner:**
- **Related CR:** CR-### if converted
- **Maintenance sprint ref:** sprint report ID if any
- **Date resolved:**
```

No pricing or legal fields.

---

## 15. Maintenance Request Classifications

| Classification | Route |
| -------------- | ----- |
| Small content update | Normal maintenance sprint |
| Asset/image update | Maintenance; client assets if needed |
| Contact/hours/business info | Maintenance; CR if outcome changes |
| Bug/regression report | Urgent if live-critical; QA note |
| QA follow-up | Link QA log |
| Yellow acceptance follow-up | Planned MNT; may close Yellow |
| Future-phase request | Future table; not v1 unless CR |
| Scope expansion | **→ Change request** |
| Provider/service change | CR or separate discovery |
| Framework/Core candidate | Governed sprint in main |
| Not included / rejected | Document reason |
| Needs separate discovery | Pause; meeting |

---

## 16. Urgent Fix Vs Normal Update

**Classification guidance only** — not SLA language, response-time guarantees, maintenance contracts, or pricing.

| Urgent (live impact) | Normal |
| -------------------- | ------ |
| Critical route broken | Small copy edit |
| Contact path broken | New image |
| Wrong public phone/email | FAQ tweak |
| Severe layout break | Testimonial add |
| Deploy regression | Future feature idea |
| Primary CTA blocked | Minor visual polish |

Urgent items may skip queue informally but still get logged as `MNT-###`.

---

## 17. Post-Launch Change Request Handling

Use [`client-change-request-workflow.md`](client-change-request-workflow.md) when a maintenance request:

- Changes approved scope  
- Adds page/route or module/feature  
- Changes contact **outcome**  
- Adds CMS/admin/ecommerce/booking  
- Changes visual direction substantially  
- Needs AtlasFront Core work  
- Moves v1 non-goals into active work  

**Routine maintenance** (copy, images, hours, bugs inside scope) stays in `CLIENT-MAINTENANCE-REQUESTS.md`.

---

## 18. Maintenance Sprint Reporting

Use [`client-implementation-sprint-report-template.md`](client-implementation-sprint-report-template.md) §12e for maintenance sprints — **no separate report doc**.

Include: MNT IDs addressed, files changed, routes affected, verification, client responsibilities, new blockers, commit status, next action.

---

## 19. Post-Launch Record Placement

| Location | Content |
| -------- | ------- |
| AtlasFront `docs/` | This workflow + blank templates |
| Fork `CLIENT-POST-LAUNCH-HANDOFF.md` | One-time handoff |
| Fork `CLIENT-MAINTENANCE-REQUESTS.md` | Ongoing requests |
| Private PM | Optional mirror |

Never commit real client post-launch details to AtlasFront main.

---

## 20. Stop Conditions

**Pause or escalate** before treating work as routine maintenance when:

- Pricing/legal/support agreement needed outside AtlasFront docs  
- CMS/admin/ecommerce/booking requested without scope  
- Provider credentials unavailable  
- AtlasFront Core change required in main  
- Site goal changes materially → new phase  
- Copy-another-site request  
- Urgent live issue — handle before normal queue  
- Private client data would land in AtlasFront main  

---

## 21. Next Workflow Trigger

If this workflow is complete and links are clean, default next Phase 2 step:

```txt
AtlasFront Sprint 078 — Client Workflow End-To-End Navigation Audit
```

Audit intake → post-launch for navigable, linked, non-contradictory docs before Phase 2 closure review. Do **not** run that audit in Sprint 077.

---

## Workflow Placement

```txt
… → launch sign-off → go-live decision → deploy (runbook)
  → post-launch checks (launch readiness checklist)
  → CLIENT-POST-LAUNCH-HANDOFF.md
  → CLIENT-MAINTENANCE-REQUESTS.md (ongoing)
  → change requests when scope changes
```

**Master map:** [`client-delivery-workflow-index.md`](client-delivery-workflow-index.md).

---

*Post-launch client handoff and maintenance intake version: Sprint 077.*
