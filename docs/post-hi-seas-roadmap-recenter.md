# Post-HI Seas Roadmap Recenter

Recenters **AtlasFront** default work after the HI Seas Lures feasibility proof (Sprints 048–053, frozen Sprint 053).

**Current status (Sprint 058):** HI Seas client copy is **frozen** — not active rebuild. Road Repave Audit **execution** is **gated** (Sprint 055). For live navigation and next-work selection, use [`start-here.md`](start-here.md) and [`core-backlog-review.md`](core-backlog-review.md) — this doc retains Sprint 054 evaluation context.

Related: [`client-kickoffs/hi-seas-lures-feasibility-lessons.md`](client-kickoffs/hi-seas-lures-feasibility-lessons.md), [`client-kickoffs/hi-seas-lures-feasibility-freeze.md`](client-kickoffs/hi-seas-lures-feasibility-freeze.md), [`framework-roadmap.md`](framework-roadmap.md), [`framework-backlog.md`](framework-backlog.md), [`road-repave-audit-plan.md`](road-repave-audit-plan.md).

Sprint 054 — docs/roadmap only.

---

## Purpose

HI Seas proved AtlasFront **can** support a real client fork through static catalog preview. It did **not** complete a full client launch or ecommerce platform.

This document records:

- Default work returning to **AtlasFront framework roadmap**
- HI Seas remaining **frozen**
- **Road Repave Audit** gate decision (not execution)

---

## Current Decision

| Item | Decision |
| ---- | -------- |
| **Default workspace** | `Frameworks/AtlasFront` (AtlasFront main) |
| **HI Seas client copy** | Frozen feasibility artifact — **not** active rebuild |
| **HI Seas implementation** | **Paused** unless explicitly reauthorized |
| **AtlasFront Core** | Unchanged by HI Seas client code |

---

## Road Repave Audit Decision (Sprint 054)

### Evaluation

HI Seas provides **partial** trigger evidence:

| Repave plan trigger | HI Seas status |
| ------------------- | -------------- |
| First real client fork completes | **Partial** — fork + reports exist; not full launch |
| Doc contradictions | Reduced by 053 freeze + 054 recenter |
| Repetitive manual adoption | One fork; dry run (044) separate |
| About to green-light Stage D | **No** — explicitly gated |

### Decision

**Do not run the Road Repave Audit in Sprint 054** (or by default immediately after freeze).

**Rationale:**

- Feasibility fork ≠ completed **launch-ready** client delivery
- Catalog/shop patterns are **client-owned** and **not** validated across 2+ forks
- Running repave now risks theory-cleanup without enough **launch friction** data
- User did not authorize audit execution this sprint

### When to run repave (future)

Run **Road Repave Audit execution** when **any** of:

1. **User explicitly authorizes** audit sprint, **or**
2. **Second real client fork** (or full HI Seas rebuild reauthorized and completed through launch checklist) produces new friction reports, **or**
3. Team is about to green-light **config-selected recipe switching**, **runtime validation helpers**, **package extraction**, or **generator/CLI** — audit gate per [`road-repave-audit-plan.md`](road-repave-audit-plan.md), **or**
4. Severe **doc contradictions** return despite recenter

**Completed:** Sprint **055 — Road Repave decision gate** — [`road-repave-decision-gate.md`](road-repave-decision-gate.md) — **keep gated; do not run audit now**.

Output target when audit runs: `docs/phase-2-road-repave-audit.md` (per repave plan).

---

## Updated Roadmap Position

```txt
AtlasFront framework roadmap (default) ← YOU ARE HERE (Sprint 054)
    ↓
HI Seas fork frozen (proof only)
    ↓
Road Repave Audit — gated (decision 054: not yet)
    ↓
Stage D: config switching, validation helpers, visual preset files
    ↓
Package extraction / generator / CLI
    ↓
CMS / admin / ecommerce modules (Phase 2+ modules, not Core default)
```

---

## Allowed Next Work Categories

Safe **AtlasFront main** candidates (select via [`sprint-decision-checklist.md`](sprint-decision-checklist.md)):

| Category | Examples |
| -------- | -------- |
| **Road Repave decision gate** | Formalize go/no-go without executing audit |
| **Framework docs consolidation** | Reduce duplicate kickoff/fork guidance |
| **First full real client intake** | New client when business ready (not HI Seas by default) |
| **Asset / visual workflow refinement** | Starter pack, visual QA, preset strategy docs |
| **Contact decision workflow** | Provider criteria; still no SDK in main without gate |
| **Manual client workflow improvements** | Fork procedure, freeze pattern cross-links |
| **Core backlog items** | Per [`framework-backlog.md`](framework-backlog.md) — not HI Seas code |

---

## Still Gated / Deferred

| Item | Gate |
| ---- | ---- |
| Config-selected recipe switching | After repave or explicit override |
| Runtime validation helpers | After repave or repeated fork errors |
| Static visual preset token files | After repave or 2+ manual preset forks |
| Contact provider implementation | Client launch gate + provider choice |
| Package extraction / monorepo | Repave + 2–3 forks |
| Generator / CLI | Repave + documented pain |
| CMS / admin / auth / ecommerce in Core | Phase 2+ module governance |
| Motion / interactive sections | Repeated client need |
| **HI Seas full rebuild** | Explicit Bronson reauthorization only |

---

## Decision Rule Going Forward

1. **Do not continue client-specific implementation** unless the user names the client/project and authorizes scope.
2. **Do not assume HI Seas “next sprint”** — check [`client-kickoffs/hi-seas-lures-feasibility-freeze.md`](client-kickoffs/hi-seas-lures-feasibility-freeze.md).
3. **Do not promote client fork features to Core** without repeated reuse + repave (when run).
4. **Ask before HI Seas edits:** “Frozen proof or reauthorized rebuild?”

---

## Recommended Next Direction

**Historical (Sprint 054).** For current next-work guidance after Sprints 055–058:

- [`start-here.md`](start-here.md) — task routing and gated work
- [`core-backlog-review.md`](core-backlog-review.md) — Sprint 057 backlog review
- [`documentation-pruning-report.md`](documentation-pruning-report.md) — Sprint 058 source-of-truth map
- [`framework-backlog.md`](framework-backlog.md) — backlog status

**Still not default:** HI Seas full rebuild; Road Repave **execution** without authorization ([`road-repave-decision-gate.md`](road-repave-decision-gate.md)).

---

*Sprint 054 — AtlasFront roadmap recentered. HI Seas frozen at `963a165`.*
