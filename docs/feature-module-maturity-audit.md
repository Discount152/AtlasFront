# Feature module maturity audit

Sprint 015 audit of AtlasFront **feature modules** under `src/features/`—maturity levels, gaps, and prioritized improvement order.

Related: [`feature-module-maturity-sync-report.md`](feature-module-maturity-sync-report.md), [`feature-module-contract.md`](feature-module-contract.md), [`feature-content-boundary-audit.md`](feature-content-boundary-audit.md), [`module-maturity-checklist.md`](module-maturity-checklist.md), [`module-governance.md`](module-governance.md), [`framework-backlog.md`](framework-backlog.md), [`core-boundary.md`](core-boundary.md).

**Latest sync:** Sprint 062 — HEAD at `72d2435`; levels unchanged.

**Hardening roadmap (Sprint 101):** Implementation order — [`module-recipe-hardening-roadmap.md`](module-recipe-hardening-roadmap.md).

**Gallery hardening (Sprint 102):** [`gallery-module-hardening-implementation-report.md`](gallery-module-hardening-implementation-report.md).

**Team/services UI (Sprint 104):** [`team-services-module-hardening-implementation-report.md`](team-services-module-hardening-implementation-report.md).

**Contact boundary (Sprint 105):** Shared API codes, studio panel, delivery notice — [`contact-module-boundary-hardening-implementation-report.md`](contact-module-boundary-hardening-implementation-report.md). Provider still gated.

**Testimonials / FAQ UI (Sprint 106):** `TestimonialCard`, `TestimonialsGrid`, `FaqList` — [`testimonials-faq-module-hardening-implementation-report.md`](testimonials-faq-module-hardening-implementation-report.md).

---

## 1. Purpose

This audit evaluates current reusable feature modules and identifies **maturity gaps** before intentional implementation work.

It answers:

- What modules exist today?
- What maturity level is each at?
- What does the module own vs what stays in content/routes?
- What must improve before a module is truly reusable or adapter-ready?
- **Which module should be improved next?**

This is **framework/library** work—not demo-site polish.

---

## 2. Maturity levels

Reuses the model from [`feature-module-contract.md`](feature-module-contract.md):

| Level | Name | Description |
| ----- | ---- | ----------- |
| **0** | Content only | Records in content; route renders UI inline |
| **1** | Content + types/helpers | Typed getters read `src/content/` |
| **2** | Reusable feature components | Feature UI extracted; generic props |
| **3** | Adapter-ready | Helper contracts stable; CMS/API can replace internals |
| **4** | Package/module candidate | Stable API, docs, limited coupling, multi-client need |

**Do not force modules up the ladder** before real reuse justifies the work ([`module-maturity-checklist.md`](module-maturity-checklist.md)).

---

## 3. Module summary table

| Module | Level | Module owns | Content / route owns | Main gaps | Recommended next step |
| ------ | ----- | ----------- | -------------------- | --------- | --------------------- |
| **services** | **3** | `Service` type, `getServices()`, `getServiceBySlug()` | Records + page framing in `src/content/`; list/detail UI in routes | No `ServiceCard` component; detail layout in route | Optional card component when second consumer exists |
| **gallery** | **2** | `GalleryImage`, `GalleryItem`, `getGalleryItems()`, `GalleryCard`, `GalleryGrid` | Page intro + route CTAs in content/route | Lightbox/filters/upload; starter items omit `image` | Defer lightbox until client need |
| **faq** | **2** | `Faq` type, `getFaqs()`, `FaqAccordionItem`, `FaqList` | Page intro/CTA in content; route composes list | Recipe previews still inline | Reuse `FaqList` on second surface if needed |
| **testimonials** | **2** | `Testimonial` type, `getTestimonials()`, `TestimonialCard`, `TestimonialsGrid` | Records + disclaimer; `verified?` readiness (106) | Recipe previews still inline | Mark `verified: true` when publishing real quotes |
| **team** | **3** | `TeamMember` type, `getTeamMembers()` | Records + page intro in content; card grid in route | No `TeamMemberCard`; no photo field on type | Add `photoSrc?` when assets exist |
| **contact** | **2** | `ContactForm`, `ContactPageModel`, `getContactPageContent()` | Page copy in content; studio block in route; API in Core | No provider adapter implemented | Provider implementation when client launch needs email |

---

## 4. Per-module audit

### Module: services

**Path:** `src/features/services/`

| Area | Detail |
| ---- | ------ |
| **Files** | `types/service.types.ts`, `data/get-services.ts`, `data/get-service-by-slug.ts` |
| **Components** | None |
| **Content source** | `src/content/services/services.content.ts` (records); `src/content/pages/services.content.ts` (page framing + detail labels) |
| **Types** | `Service`: `slug`, `title`, `description`, optional `detailBody` |
| **Helpers** | `getServices()`, `getServiceBySlug(slug)` — sync, read static content |
| **Routes** | `/services`, `/services/[slug]`; `sitemap.ts`; homepage `PlannedModulesSection` sample |
| **Dependencies** | Content only; no cross-feature imports |
| **Reusable now** | Types + getters; stable slug lookup; detail body in content (Sprint 011) |
| **Starter/reference-owned** | Service list cards, detail page layout, breadcrumb, CTAs from `servicesPageContent` |
| **Maturity** | **Level 3** — adapter-ready getters; types sufficient for CMS swap |
| **Gaps** | No feature components; no per-service rich fields (features list, pricing); no empty-state helper |
| **Recommended next** | Keep Level 3 until CMS or second UI consumer; then consider `ServiceCard` / extended `Service` fields |

---

### Module: gallery

**Path:** `src/features/gallery/`

| Area | Detail |
| ---- | ------ |
| **Files** | `types/gallery.types.ts`, `data/get-gallery-items.ts`, `components/gallery-card.tsx`, `components/gallery-grid.tsx` |
| **Components** | `GalleryCard`, `GalleryGrid` |
| **Content source** | `src/content/gallery/gallery.content.ts` (`galleryPageContent` + `galleryItems`) |
| **Types** | `GalleryImage` (`src`, `alt`, optional dimensions); `GalleryItem`: `id`, `title`, optional `description`, `category`, `featured`, optional `image` |
| **Helpers** | `getGalleryItems()` |
| **Routes** | `/gallery` — uses `GalleryGrid`; placeholder when `image` omitted |
| **Dependencies** | Content only |
| **Reusable now** | Types, getters, card/grid components; `<Image>` when `image` provided |
| **Starter/reference-owned** | Route CTAs ("Discuss a shoot"); starter items omit `image` |
| **Maturity** | **Level 2** — feature components extracted (Sprint 016) |
| **Gaps** | No lightbox, filters, or upload; starter has no real gallery assets yet |
| **Recommended next** | Add `image` to content when client supplies `public/images/gallery/` assets; defer lightbox |

---

### Module: faq

**Path:** `src/features/faq/`

| Area | Detail |
| ---- | ------ |
| **Files** | `types/faq.types.ts`, `data/get-faqs.ts` |
| **Components** | `FaqAccordionItem`, `FaqList` (Sprint 106) |
| **Content source** | `src/content/faqs/faqs.content.ts` (page intro, CTA, `faqs` array) |
| **Types** | `Faq`: `question`, `answer` |
| **Helpers** | `getFaqs()` |
| **Routes** | `/faq` — composes `FaqList`; native details/summary in feature component |
| **Dependencies** | Content only |
| **Reusable now** | Types + getter; accordion pattern proven in route |
| **Starter/reference-owned** | Accordion markup, CTA section wiring, technical footer note |
| **Maturity** | **Level 3** — getter/type stable for adapter |
| **Gaps** | Accordion is route-owned; no shared component if multiple FAQ surfaces needed |
| **Recommended next** | Defer `FaqAccordion` component until second route or embed needs it |

---

### Module: testimonials

**Path:** `src/features/testimonials/`

| Area | Detail |
| ---- | ------ |
| **Files** | `types/testimonial.types.ts`, `data/get-testimonials.ts` |
| **Components** | `TestimonialCard`, `TestimonialsGrid`, `testimonial-readiness` (Sprint 106) |
| **Content source** | `src/content/testimonials/testimonials.content.ts` (records); `src/content/pages/testimonials.content.ts` (intro, disclaimer) |
| **Types** | `Testimonial`: core fields + optional `verified`, `rating`, `publishedAt` |
| **Helpers** | `getTestimonials()` |
| **Routes** | `/testimonials` — grid + readiness note; page disclaimer retained |
| **Dependencies** | Content only |
| **Reusable now** | Types + getter |
| **Starter/reference-owned** | Card layout, footer attribution labels ("Source:", "Location:") |
| **Maturity** | **Level 3** — adapter-ready data layer |
| **Gaps** | No `TestimonialCard`; no rating/date fields; no verification flag |
| **Recommended next** | Defer card component; extend type only when client needs fields |

---

### Module: team

**Path:** `src/features/team/`

| Area | Detail |
| ---- | ------ |
| **Files** | `types/team.types.ts`, `data/get-team-members.ts` |
| **Components** | None |
| **Content source** | `src/content/team/team.content.ts`; `src/content/pages/team.content.ts` |
| **Types** | `TeamMember`: `id`, `name`, `role`, `bio`, optional `specialties[]` — **no photo** |
| **Helpers** | `getTeamMembers()` |
| **Routes** | `/team` — card grid inline |
| **Dependencies** | Content only |
| **Reusable now** | Types + getter |
| **Starter/reference-owned** | Card grid markup, specialty badges |
| **Maturity** | **Level 3** — adapter-ready data layer |
| **Gaps** | No photo/`src` on type; no `TeamMemberCard` component |
| **Recommended next** | Add optional `photoSrc` + alt when asset pattern exists; defer card until reuse |

---

### Module: contact

**Path:** `src/features/contact/`

| Area | Detail |
| ---- | ------ |
| **Files** | `types/contact.types.ts`, `data/get-contact-page-content.ts`, `components/contact-form.tsx` |
| **Components** | `ContactForm` (client) — Core form primitives |
| **Content source** | `src/content/pages/contact.content.ts` |
| **Types** | `ContactPageModel`, `ContactFormLabels` — explicit feature-owned types (Sprint 021) |
| **Helpers** | `getContactPageContent()` |
| **API** | `POST /api/contact` in Core — **501** `CONTACT_DELIVERY_NOT_CONFIGURED` |
| **Routes** | `/contact` — hero, studio info from `siteConfig`, form via `ContactForm` |
| **Dependencies** | Core UI; Core API route; `siteConfig` in route (not module) |
| **Reusable now** | Form component with honest 501 handling; getter for page model |
| **Starter/reference-owned** | Studio address block in route; metadata imports content directly |
| **Maturity** | **Level 2** — feature component exists; delivery not adapter-ready |
| **Gaps** | No provider adapter; no rate limit/spam layer |
| **Recommended next** | Provider implementation sprint when client launch needs email |

**Future considerations (document only):** rate limiting, honeypot, provider webhooks, CRM adapter—none implemented.

---

## 5. Cross-module observations

### Content ownership — consistent

- All authored records live in `src/content/`.
- All feature `data/` helpers import from content—**no duplicated arrays** in features.
- Page-level framing split: `src/content/pages/*.content.ts` vs feature folders (services, gallery, faqs).

### Helper naming — consistent

Pattern: `getServices()`, `getGalleryItems()`, `getFaqs()`, `getTestimonials()`, `getTeamMembers()`, `getContactPageContent()`.

### Types location — consistent

Each module: `src/features/<name>/types/*.types.ts`.

### Route composition — consistent pattern

Routes import page content for metadata/heroes + feature helpers for records. Exceptions:

- `/contact` metadata uses `contactPageContent` directly while page body uses `getContactPageContent()` — minor duplication of import path, not data duplication (acceptable route composition).
- Gallery/FAQ routes include **hardcoded route CTAs or footer notes** — starter leakage in routes, not modules (document in backlog if needed).

### Missing reusable feature components

**Gallery**, **contact**, **team**, **services**, **testimonials**, and **faq** have Level 2 feature components (Sprints 102–106). Recipe homepage previews may still use inline markup until a second consumer warrants wiring shared components.

### Adapter-readiness

| Module | Adapter-ready data layer? | Blocker for CMS swap |
| ------ | ------------------------- | -------------------- |
| services | Yes | Async getters if CMS needs fetch |
| gallery | Yes | Starter items may omit `image`; add assets in `public/` for production |
| faq | Yes | — |
| testimonials | Yes | — |
| team | Yes | Optional photo fields |
| contact | No | Provider + decoupled types |

### Spot check (Sprint 015; contact types Sprint 021; full audit Sprint 022)

- No helpers import unrelated feature modules.
- ~~`contact.types.ts` imports content for `typeof`~~ — **resolved Sprint 021**.
- **Sprint 022:** All six modules **Clean** — no `types/` → `@/content/` imports. See [`feature-content-boundary-audit.md`](feature-content-boundary-audit.md).
- Routes generally use helpers for records; page content imported for framing — correct.

---

## 6. Recommended module improvement order

**Not automatic next sprints**—select via [`sprint-decision-checklist.md`](sprint-decision-checklist.md) and [`framework-backlog.md`](framework-backlog.md).

### Now (highest framework leverage — candidates)

1. ~~**Contact — launch boundary polish**~~ — **Done** Sprint 063 — [`contact-launch-boundary-polish-report.md`](contact-launch-boundary-polish-report.md).
2. ~~**Contact — provider contract decision**~~ — **Done** Sprint 045 (`contact-provider-contract.md`, selection criteria, launch gate).
3. ~~**Header/footer config-coupling**~~ — **Done** Sprint 018.

### Next (when reuse or client demands)

3. ~~**Gallery — optional image / asset workflow polish**~~ — **Done** Sprint 064 — [`gallery-optional-image-asset-polish-report.md`](gallery-optional-image-asset-polish-report.md), [`gallery-asset-workflow.md`](gallery-asset-workflow.md).
4. **Services — optional `ServiceCard`** — Only if homepage or index needs shared card outside `/services` route.
5. **Team — photo fields + card** — When client supplies headshots ([`assets-and-media.md`](assets-and-media.md)).
6. **FAQ / testimonials — wire shared components into recipe previews** — Only if homepage previews need parity with `/faq` and `/testimonials`.

### Later

7. **CMS adapters** — Behind existing getters per module.
8. **Level 4 packaging** — No module qualifies yet ([`package-extraction-notes.md`](package-extraction-notes.md)).
9. **Contact hardening** — Rate limits, spam, CRM—after provider exists.

---

## 7. Decision rule

> **Improve a module when it increases AtlasFront reuse, adapter readiness, or client-fork success—not when it only makes the starter website prettier.**

Examples:

- **Do:** Gallery `src` + component (enables real client galleries).
- **Do:** Contact provider contract (enables production forms).
- **Defer:** Prettier testimonial cards with no second consumer.
- **Defer:** FAQ component extraction while single `/faq` route suffices.

Align with [`starter-freeze-policy.md`](starter-freeze-policy.md) and [`module-governance.md`](module-governance.md).

---

## Known limitations (accurate)

- Contact: **501** stub — no email delivery
- Gallery: **placeholder when `image` omitted** — starter items have no real assets; `<Image>` renders when `image` is set
- Legal: placeholder copy — not counsel-approved
- Assets: no default client favicon/OG
- Packages: none — single repo
- `PlannedModulesSection`: reference-specific (not a feature module)

---

*Audit date: Sprint 015; gallery Level 2: Sprint 016; HEAD sync: Sprint 062; gallery asset polish: Sprint 064 — [`gallery-optional-image-asset-polish-report.md`](gallery-optional-image-asset-polish-report.md).*
