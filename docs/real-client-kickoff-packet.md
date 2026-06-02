# Real Client Kickoff Packet

Use **before** starting a **real** AtlasFront client fork — when a business has committed to a site and you are about to copy AtlasFront into a client-specific workspace.

Related: [`first-real-client-readiness-gate.md`](first-real-client-readiness-gate.md), [`client-delivery-workflow-index.md`](client-delivery-workflow-index.md), [`client-intake-packet.md`](client-intake-packet.md), [`client-fork-procedure.md`](client-fork-procedure.md), [`repeatability-readiness-gate.md`](repeatability-readiness-gate.md), [`homepage-recipe-adoption-guide.md`](homepage-recipe-adoption-guide.md), [`contact-delivery-launch-decision-gate.md`](contact-delivery-launch-decision-gate.md), [`asset-starter-pack.md`](asset-starter-pack.md).

Sprint 046 — **workflow guidance only**; not a fake-client dry run, not a generator, not contact implementation.

---

## Purpose

**Prerequisite for real clients:** Pass [`first-real-client-readiness-gate.md`](first-real-client-readiness-gate.md) (AtlasFront workflow ready — not per-client content).

This packet answers: **“Should we take this project, and what do we need before forking AtlasFront?”**

Make clear:

- This is for **real client projects** with a named business and launch intent.
- This is **not** a fictional dry run (see [`dry-runs/`](dry-runs/) for validation scenarios).
- **AtlasFront main** stays the reusable product — client work happens in a **separate client copy**.
- This packet does **not** replace [`client-launch-readiness-checklist.md`](client-launch-readiness-checklist.md) — it runs **before** fork work; launch checklist runs **before** public go-live.
- For field-level intake tables, also use [`client-intake-packet.md`](client-intake-packet.md).

---

## Before Accepting The Project

Confirm these are known or explicitly deferred with a named owner:

- [ ] **Client / business name** known
- [ ] **Decision maker** known (who approves copy, design, launch)
- [ ] **Site purpose** known (why the site exists)
- [ ] **Rough page needs** known (which routes/modules matter)
- [ ] **Launch timeline** known (draft vs hard deadline)
- [ ] **Budget / scope** aligned (what is in v1 vs later)
- [ ] **Domain / hosting expectations** known (who buys domain, which host)
- [ ] **Who supplies copy and assets** known
- [ ] **Whether contact form must work at launch** known (or alternate path accepted)
- [ ] **Whether legal / privacy copy is needed** for public launch known

If multiple items are **unknown**, treat as **stop conditions** (see below) or document as **launch blockers** in the kickoff summary.

---

## Client Intake Questions

### Business Identity

| Question | Notes |
| -------- | ----- |
| Business name (public) | Header, metadata, footer |
| Owner / decision maker | Approvals, sign-off |
| Location / service area | Local vs remote, service radius |
| Contact methods | Phone, email, social — what visitors should use |
| Social links | Which platforms are in scope |
| Existing site URL | Migration, redirects, brand reference |

**Maps to:** `src/config/site.config.ts`, about/contact content.

---

### Site Goal

| Question | Notes |
| -------- | ----- |
| What should visitors **do**? | Call, book, browse services, view work, buy/inquire, sign up |
| What is the **primary CTA**? | One main action for homepage |
| Site type | Informational, portfolio, local presence, product showcase, **campaign/landing**, or **personal brand** |

Use answers to narrow homepage recipe (next section).

---

### Homepage Recipe Selection

AtlasFront ships **six** manual homepage recipes. Preview in AtlasFront main at `/recipes`, then choose one for the client copy’s `/`.

| Recipe | Best when |
| ------ | --------- |
| **serviceBusiness** | Service-led local/professional business (default when unsure) |
| **studioPortfolio** | Visual/portfolio work should lead |
| **localBusiness** | Location, hours, visit, neighborhood presence lead |
| **productBrand** | Products/categories/brand story lead (not ecommerce cart) |
| **landingPage** | Single offer / campaign / conversion focus |
| **personalBrand** | Individual-led consultant/coach/creator |

**Workflow:** [`homepage-recipe-adoption-guide.md`](homepage-recipe-adoption-guide.md) — selection matrix, decision tree, manual `page.tsx` adoption.

**After adoption:** [`recipe-content-contract-audit.md`](recipe-content-contract-audit.md), [`recipe-validation-strategy.md`](recipe-validation-strategy.md).

**Not available:** config-selected recipe switching, registry, or runtime switcher.

---

### Pages / Routes

Ask which starter routes the client needs in **v1**:

| Route | Needed? | Notes |
| ----- | ------- | ----- |
| `/` (homepage) | Usually yes | Recipe vs framework reference |
| `/about` | | |
| `/services` + `/services/[slug]` | | Service records in content |
| `/gallery` | | Record readiness: no / partial / launch-ready — [`gallery-asset-workflow.md`](gallery-asset-workflow.md) |
| `/faq` | | |
| `/contact` | | Form + contact decision gate |
| `/testimonials` | | Permission to publish quotes |
| `/team` | | Headshots optional |
| `/privacy` | | Required for many public launches |
| `/terms` | | As needed |
| **Custom pages** | | Out of starter — scope explicitly |

Disable or de-emphasize nav items the client does not need via config.

---

### Content

| Content | Who provides? | Ready for draft? | Ready for launch? |
| ------- | ------------- | ---------------- | ----------------- |
| Homepage copy | | | |
| Service descriptions | | | |
| About copy | | | |
| FAQ | | | |
| Testimonials / reviews | | | Permission documented? |
| Team bios | | | |
| Legal (privacy/terms) | Client/legal | Placeholder OK for draft | Counsel-approved for launch |

**Rule:** Authored copy lives in `src/content/` and `src/config/` — not hardcoded in components. See [`customization-map.md`](customization-map.md).

---

### Assets

Collect or document deferrals:

| Asset | Status | Reference |
| ----- | ------ | --------- |
| Logo | | [`asset-starter-pack.md`](asset-starter-pack.md) |
| Favicon / app icon | | [`social-preview-and-favicon-guide.md`](social-preview-and-favicon-guide.md) |
| OG / social preview image | | Same |
| Gallery images | | [`assets-and-media.md`](assets-and-media.md) |
| Service / product images | | |
| Team / headshots | | |
| Proof / review assets | | |
| **Image ownership / license** confirmed | | Client responsibility |

---

### Visual Direction

| Question | Notes |
| -------- | ----- |
| Preferred aesthetic | Calm, bold, minimal, warm, etc. |
| Brand colors | Hex or references |
| Font preferences | Or stay on semantic tokens |
| Sites they like / dislike | Positioning only — no copying |
| Accessibility concerns | Contrast, motion, readability |

**Workflow:** [`manual-visual-preset-adoption.md`](manual-visual-preset-adoption.md), [`visual-preset-strategy.md`](visual-preset-strategy.md) (strategy only — no runtime preset switcher).

**Visual / assets:** [`visual-launch-readiness-workflow.md`](visual-launch-readiness-workflow.md), [`asset-starter-pack.md`](asset-starter-pack.md) quick table. **After token changes:** [`token-change-safety-gate.md`](token-change-safety-gate.md), [`visual-qa-checklist.md`](visual-qa-checklist.md).

---

### Contact Delivery

Record primary outcome in kickoff summary: **1** stub honest / **2** alternate path / **3** provider required. Guide: [`contact-launch-boundary-polish-report.md`](contact-launch-boundary-polish-report.md).

| Question | Notes |
| -------- | ----- |
| Must the **built-in form send email** at launch? | If yes → **Outcome 3** + implementation sprint in client fork |
| Is **mailto / phone / social / external form** enough? | **Outcome 2** — built-in form optional or honestly limited |
| Local preview only, client accepts 501? | **Outcome 1** — not for public launch that promises form delivery |
| Who owns the **recipient inbox**? | |
| Is **DNS / domain** access available for provider verification? | |
| Who maintains **provider credentials**? | |

**Decide using:** [`contact-delivery-launch-decision-gate.md`](contact-delivery-launch-decision-gate.md).

**If Outcome 3:** [`contact-provider-selection-criteria.md`](contact-provider-selection-criteria.md) (choose provider) + [`contact-provider-contract.md`](contact-provider-contract.md) (implement in client fork). **Do not** open selection criteria for Outcomes 1 or 2.

**Today in starter:** valid form POST → **501** `CONTACT_DELIVERY_NOT_CONFIGURED` — honest UI, no fake success.

---

### Launch / Deployment

| Question | Notes |
| -------- | ----- |
| Domain name | |
| Hosting target | Vercel, Netlify, other |
| Production URL | `NEXT_PUBLIC_SITE_URL` |
| Who controls **DNS** | |
| Launch **deadline** | |
| Launch **approver** | Decision maker sign-off |

**Later:** [`deployment-runbook.md`](deployment-runbook.md), [`first-deploy-checklist.md`](first-deploy-checklist.md), [`client-launch-readiness-checklist.md`](client-launch-readiness-checklist.md).

---

## Kickoff Decision Summary

Copy into the client fork report or project notes:

```markdown
## Kickoff Decision Summary

- **Client / business:**
- **Decision maker:**
- **Selected recipe:**
- **Visual direction:**
- **Required routes:**
- **Contact outcome:** (stub honest / alternate path / provider implementation required)
- **Asset status:** (ready / partial / deferred — list gaps)
- **Legal status:** (placeholder / approved / N/A)
- **Deployment target:**
- **Launch date / milestone:**
- **Known launch blockers:**
- **Framework backlog candidates:** (friction to feed AtlasFront main)
```

---

## Stop Conditions

**Stop — do not start the client fork** until resolved or explicitly accepted as launch blockers:

**Continue** to [`client-fork-procedure.md`](client-fork-procedure.md) only when [`first-real-client-readiness-gate.md`](first-real-client-readiness-gate.md) allows (**Ready** or **Ready With Known Limitations**) **and** the table below is clear.

| Condition | Why it blocks |
| --------- | ------------- |
| No decision maker | No one can approve copy, design, or launch |
| No clear site goal | Recipe and IA cannot be chosen |
| No agreement on **contact delivery** | Risk of misleading form or lost leads |
| Missing **launch-critical assets** without written deferral | Broken brand trust at go-live |
| **Legal / privacy** uncertainty for public launch | Compliance risk |
| **Unrealistic scope** (custom app, ecommerce, CMS, booking in v1) | Wrong product fit — re-scope or defer |
| Unclear ownership of **domain / DNS / provider credentials** | Deploy and contact sprints stall |

Validation dry runs may proceed with fictional scenarios; **real client kickoff** should not.

---

## Handoff To Client Fork Procedure

After kickoff summary is drafted, follow docs **in this order**:

1. [`client-fork-procedure.md`](client-fork-procedure.md) — create client copy, pre-fork checks
2. [`homepage-recipe-adoption-guide.md`](homepage-recipe-adoption-guide.md) — preview, choose, wire `page.tsx`
3. [`customization-map.md`](customization-map.md) — content, config, assets
4. [`asset-starter-pack.md`](asset-starter-pack.md) + [`social-preview-and-favicon-guide.md`](social-preview-and-favicon-guide.md)
5. [`contact-delivery-launch-decision-gate.md`](contact-delivery-launch-decision-gate.md)
6. [`local-preview-checklist.md`](local-preview-checklist.md) + [`qa-checklist.md`](qa-checklist.md)
7. [`visual-qa-checklist.md`](visual-qa-checklist.md) — after visual/token edits
8. [`client-launch-readiness-checklist.md`](client-launch-readiness-checklist.md) — before public launch
9. [`deployment-runbook.md`](deployment-runbook.md) — deploy

**Master map:** [`client-delivery-workflow-index.md`](client-delivery-workflow-index.md).

**Recorded kickoffs:** [`client-kickoffs/hi-seas-lures-kickoff.md`](client-kickoffs/hi-seas-lures-kickoff.md) (Sprint 048). **Current status:** HI Seas fork is **frozen** feasibility evidence — [`hi-seas-lures-feasibility-freeze.md`](client-kickoffs/hi-seas-lures-feasibility-freeze.md). **Do not** treat HI Seas as the default next client unless explicitly reauthorized.

---

*Real client kickoff packet version: Sprint 048.*
