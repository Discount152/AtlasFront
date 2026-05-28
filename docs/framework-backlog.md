# AtlasFront framework backlog

Structured backlog for **AtlasFront framework/library** work. **Not implemented here**—tracking only.

Related: [`framework-roadmap.md`](framework-roadmap.md), [`starter-freeze-policy.md`](starter-freeze-policy.md), [`module-roadmap.md`](module-roadmap.md), [`project-direction.md`](project-direction.md), [`feature-module-maturity-audit.md`](feature-module-maturity-audit.md), [`module-maturity-checklist.md`](module-maturity-checklist.md).

**Status key:** `done` | `active` | `planned` | `deferred` | `blocked`

---

## Now

Framework-focused items for the next 1–2 sprints after Sprint 015.

| Item | Status | Reason | Blocked by | Trigger |
| ---- | ------ | ------ | ---------- | ------- |
| Feature module maturity audit | done | Level 0–4 pass on all modules | — | Sprint 015 |
| Module maturity checklist (formal doc) | done | Repeatable module sign-off | — | Sprint 015 |
| Gallery image pattern (`src` + `<Image>`) | planned | Biggest module gap (Level 1); blocks portfolio clients | Contract design | Option D sprint or portfolio client |
| Contact provider adapter decision | planned | Level 2 form exists; API still 501 | Provider choice | Option C sprint or client launch |
| Header/footer config-coupling decision | planned | Layout reads config directly today | Design choice | Core extraction or Option A sprint |
| Core API stability review | planned | Confirm docs match code; gap list | — | Any Core-touching sprint |

---

## Next

After Now items or when a **client launch** forces priority.

| Item | Status | Reason | Blocked by | Trigger |
| ---- | ------ | ------ | ---------- | ------- |
| Real contact delivery | deferred | Production need | Provider decision + env design | First client requires email |
| Gallery feature component (`GalleryGrid` / `GalleryImage`) | deferred | Level 2 extraction | Image pattern (`src` field) | Same sprint as gallery image pattern |
| Services `ServiceCard` component | deferred | Route UI sufficient today | Second consumer need | Homepage or embed reuse |
| FAQ / testimonials / team reusable components | deferred | Route-owned UI at Level 3 | Reuse need | Second route or embed |
| Decouple `ContactPageModel` from content `typeof` | deferred | Type hygiene | Contact contract sprint | Provider adapter design |
| Favicon/OG asset baseline in starter | deferred | Deploy readiness | Asset supply | Client fork or launch sprint |
| First **real** client fork (not dry run) | planned | Validate repeatability in prod | Client commitment | Business decision |
| Versioning / changelog basics | planned | Multi-fork maintenance | Release process | 2+ active client forks |
| Generic hero eyebrows → page content | deferred | Minor route strings remain | Low priority | Client fork complaint |
| Service detail rich body fields | deferred | Optional long copy per service | Type design | Content-heavy client |
| Team photo fields on `TeamMember` | deferred | No asset pattern yet | Asset conventions | Client headshots supplied |

---

## Later

Phase 2+ / Phase 3 items—documented, not scheduled.

| Item | Status | Reason | Blocked by | Trigger |
| ---- | ------ | ------ | ---------- | ------- |
| CMS adapters (content getters) | deferred | Non-dev editing | Stable getter contracts (Sprint 015: services/faq/testimonials/team ready) | 3+ clients or CMS requirement |
| Admin / backoffice | deferred | Out of starter scope | Product direction | Enterprise client |
| Auth / client portal | deferred | Not marketing starter | — | Portal requirement |
| Booking / scheduling | deferred | Integration complexity | — | Client need |
| Ecommerce | deferred | Out of scope | — | Explicit requirement |
| Analytics integration | deferred | Vendor + consent | — | Measurement requirement |
| Contact rate limit / spam hardening | deferred | Production abuse risk | Provider exists | Post-launch need |
| Package extraction pilot | deferred | [`package-extraction-notes.md`](package-extraction-notes.md) | Stable APIs + multi-client pain | 2–3 production forks |
| Monorepo evaluation | deferred | Overhead | Package decision | Team scale |
| Generator / CLI scaffold | deferred | Manual path works | 2–3 manual forks documented | Repeatability pain threshold |
| Maintenance workflows (deps, audits) | deferred | Phase 3 | Processes exist | Phase 3 start |
| Optional nav feature flags doc | deferred | Hide team/testimonials | — | Client without team page |

---

## Parking Lot

Ideas to remember—not roadmap commitments.

| Item | Status | Reason | Blocked by | Trigger |
| ---- | ------ | ------ | ---------- | ------- |
| AI automation (content, upgrades) | deferred | Phase 4 | Human processes | Phase 4 |
| Autonomous update contributors | deferred | Risk + immaturity | — | Never without human review |
| Multi-client maintenance dashboard | deferred | No fleet yet | Client count | Many active forks |
| Enterprise automation | deferred | Scope creep | — | — |
| Advanced CI/CD orchestration | deferred | Single-repo sufficient | Monorepo | — |
| MDX / rich legal workflow | deferred | TS content sufficient | — | Legal team demand |
| Theme toggle / dark mode UI | deferred | System preference only | — | Client brand requirement |
| Lightbox / gallery filters | deferred | Module not mature | Image pattern | After gallery Level 2 |
| Case study route template | deferred | Optional module | — | Portfolio client |
| Client handoff PDF export | deferred | Markdown checklists exist | — | Agency workflow ask |
| Gallery/FAQ route hardcoded CTAs | deferred | Starter leakage in routes | Low priority | Client fork cleanup |

---

## Known limitations (backlog context)

These remain **accurate** until a Now/Next item closes them:

- Contact: **501** stub — no email delivery
- Gallery: **placeholder** regions — no real image pattern
- Legal: **placeholder** — not counsel-approved
- Assets: no default client **favicon/OG**
- Packages: **none** — single repo
- `PlannedModulesSection`: **reference-specific** by design

See [`feature-module-maturity-audit.md`](feature-module-maturity-audit.md) for per-module gaps.

---

## How to use this backlog

1. Pick from **Now** for framework sprints (see [`framework-roadmap.md`](framework-roadmap.md) Option A–D).
2. Use [`module-maturity-checklist.md`](module-maturity-checklist.md) before promoting a module level.
3. Move items to **Next** when a client launch or fork forces them.
4. Do **not** pull Parking Lot items without explicit product decision.
5. Mark items `done` in sprint report-backs; update this file in the sprint that completes them.

**Decision rule:** Improve a module when it increases AtlasFront reuse—not when it only makes the starter website prettier ([`feature-module-maturity-audit.md`](feature-module-maturity-audit.md)).

---

*Framework backlog version: Sprint 015.*
