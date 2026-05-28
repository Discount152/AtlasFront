# AtlasFront Core API

Reference for AtlasFront’s **reusable Core foundation**—what starter routes and client forks should import, extend, and keep generic.

Related: [`core-boundary.md`](core-boundary.md), [`feature-module-contract.md`](feature-module-contract.md), [`architecture.md`](architecture.md), [`design-system.md`](design-system.md).

---

## 1. Purpose

**AtlasFront Core** is the reusable website-building layer shared across the starter/reference site and future client projects.

Core provides:

- UI and layout primitives
- Cross-page section patterns
- Metadata and URL helpers
- Semantic theming infrastructure
- Delivery **contracts** (contact API stub, sitemap, robots)

Core does **not** own authored business copy. Routes compose Core + feature helpers + `src/content/`.

---

## 2. Current Core areas

| Path | Role |
| ---- | ---- |
| `src/components/ui/` | Generic UI primitives |
| `src/components/layout/` | Page shell and layout primitives |
| `src/components/sections/` | Reusable and starter-specific section composition |
| `src/lib/` | Shared utilities (`cn`, metadata helpers) |
| `src/styles/` | Semantic tokens, global CSS, Tailwind `@theme` |
| `src/app/sitemap.ts` | Sitemap route (uses `siteConfig.url` + service slugs) |
| `src/app/robots.ts` | Robots route (points to sitemap URL) |
| `src/app/api/contact/route.ts` | Contact POST contract (501 stub today) |

**Import alias:** use `@/` for all internal imports (see [`development-standards.md`](development-standards.md)).

---

## 3. UI primitives

All live in `src/components/ui/`. **Framework-level**—no client-specific text or business logic.

### `Button`

- **Purpose:** Reusable action primitive for buttons and links.
- **Usage:** Pass `variant` (`primary`, `outline`, …), optional `href` for Next.js `<Link>` rendering.
- **Should not:** Contain client copy, feature-specific logic, or hardcoded routes beyond generic patterns.
- **Level:** Core / framework.

### `Card`

- **Purpose:** Surface container for grouped content blocks.
- **Usage:** Wrap lists, quotes, form sections, service summaries.
- **Should not:** Encode layout for one route only when a section component would be clearer.
- **Level:** Core / framework.

### `Badge`

- **Purpose:** Small status or category label.
- **Usage:** Tags, disclaimers, module labels.
- **Should not:** Replace semantic headings or contain long prose.
- **Level:** Core / framework.

### `Label`

- **Purpose:** Accessible form field label (`htmlFor` + `id` pairing).
- **Usage:** Contact and future forms.
- **Should not:** Hardcode field names for one client—receive text via props or content.
- **Level:** Core / framework.

### `Input`

- **Purpose:** Single-line text input styled with semantic tokens.
- **Usage:** Name, email, short fields.
- **Should not:** Own validation messages—pair with `FormMessage`.
- **Level:** Core / framework.

### `Textarea`

- **Purpose:** Multi-line text input.
- **Usage:** Message body, long-form fields.
- **Should not:** Embed submit logic.
- **Level:** Core / framework.

### `FormMessage`

- **Purpose:** Inline status/error text with `role="status"` and `aria-live="polite"`.
- **Usage:** Form validation and API response messages.
- **Should not:** Decide business rules—display messages passed in or derived in the feature layer.
- **Level:** Core / framework.

---

## 4. Layout primitives

### `Container`

- **Purpose:** Max-width page wrapper + horizontal padding.
- **Usage:** Wrap main content on marketing routes (`className="space-y-12 py-12 sm:py-16"` is the common pattern).
- **Level:** Core / framework — **stable**.

### `Section`

- **Purpose:** Full-width vertical band with spacing and tone variants (`spacing`, `tone`).
- **Usage:** Homepage sections; pairs with inner `Container`.
- **Level:** Core / framework — **stable**.

### `SiteHeader`

- **Purpose:** Primary site header with logo/name link and nav from `navigation.config.ts`.
- **Usage:** Root layout.
- **Notes:** Reusable but **site-structure-aware**—reads `siteConfig` and nav config. Future package extraction may treat header/footer separately from lower-level primitives.
- **Level:** Core layout — **starter-coupled to config**, still reusable across client forks via config edits.

### `SiteFooter`

- **Purpose:** Footer with explore + legal links from `footer.config.ts` and business info from `siteConfig`.
- **Usage:** Root layout.
- **Notes:** Same as header—config-driven, reusable via config not code edits.
- **Level:** Core layout — **starter-coupled to config**.

---

## 5. Section components

Located in `src/components/sections/`.

### Cross-page (more Core-stable)

| Component | Purpose | Stability |
| --------- | ------- | --------- |
| `PageHeroSection` | Inner-page hero (eyebrow, title, description) | **Stable** — props-driven, no content imports |
| `MarketingCtaSection` | Bottom CTA block (title, body, primary/secondary links) | **Stable** — props-driven |

### Homepage / starter-specific (less Core-stable)

| Component | Purpose | Stability |
| --------- | ------- | --------- |
| `HeroSection` | Homepage hero | **Starter-coupled** — props typed from `home.content.ts` |
| `PrinciplesSection` | Homepage principles grid | **Starter-coupled** — props typed from `home.content.ts` |
| `PlannedModulesSection` | Feature-flag roadmap + services preview | **Starter/reference** — reads `featuresConfig`, uses `Service` type |
| `NextStepsSection` | Homepage closing CTA band | **Starter-coupled** — props typed from `home.content.ts` |

**Rule:** Cross-page sections accept **generic props**. Homepage sections may type props from starter content modules today—that is acceptable for the reference site but **not fully extractable as Core** until props are decoupled from `src/content/` types (documented future cleanup).

---

## 6. Utility helpers

### `cn()` — `src/lib/cn.ts`

- **Purpose:** Tailwind class merging (`clsx` + `tailwind-merge`).
- **Usage:** All components for conditional classes.
- **Level:** Core utility — **stable**.

### `buildPageMetadata()` — `src/lib/metadata.ts`

- **Purpose:** Compose Next.js `Metadata` with consistent `metadataBase`, canonical URL, Open Graph, and Twitter fields.
- **Usage:** Export `metadata` from route `page.tsx` files; call with `title`, `description`, optional `pathname`.
- **Depends on:** `siteConfig.url` / `NEXT_PUBLIC_SITE_URL` for absolute URLs.
- **Level:** Core utility — **stable**.

### `getCanonicalUrl()` — `src/lib/metadata.ts`

- **Purpose:** Build absolute public URL for a path (e.g. `/about`).
- **Usage:** Metadata helpers; sitemap/robots use `siteConfig.url` directly.
- **Level:** Core utility — **stable**.

### `buildRootMetadata()`

- **Purpose:** Default root layout metadata wrapper.
- **Level:** Core utility — **stable**.

---

## 7. Contact API contract

**Path:** `src/app/api/contact/route.ts`

Acts as a Core/starter **delivery contract stub**—not production email delivery.

| Behavior | Detail |
| -------- | ------ |
| Method | `POST` only |
| Body | JSON object with `name`, `email`, `message` (all non-empty strings) |
| Validation errors | `400` with `INVALID_JSON`, `INVALID_BODY`, or `VALIDATION_ERROR` |
| Delivery | **Always `501`** with `CONTACT_DELIVERY_NOT_CONFIGURED` today |
| Storage | None |
| Email | None |

**UI contract:** `ContactForm` (`features/contact/components/`) posts here and shows honest not-configured messaging—never fake success.

**Future:** Provider-backed delivery replaces route internals behind env gating; route shape and validation should remain stable.

---

## 8. Metadata routes

### `src/app/sitemap.ts`

- Generates static + service slug URLs from `siteConfig.url` and `getServices()`.
- **Note:** Imports feature data helper—acceptable Core plumbing (see import audit in [`feature-module-contract.md`](feature-module-contract.md)).

### `src/app/robots.ts`

- Allows all crawlers; points to `{siteConfig.url}/sitemap.xml`.

Both rebuild when `NEXT_PUBLIC_SITE_URL` changes.

---

## 9. Theming

- **Tokens:** `src/styles/globals.css` (CSS variables + `@theme` bridge).
- **Notes:** `src/config/theme.config.ts` (non-visual defaults).
- **Level:** Core — no `features/theme/` folder.

Client branding changes tokens in `globals.css`; Core components consume semantic token class names only.

---

## 10. What is not Core

Not implemented in Core today—future optional modules:

| Area | Status |
| ---- | ------ |
| Real contact provider (Resend, SMTP, CRM) | Stub only |
| CMS / content adapters | Deferred |
| Admin / backoffice | Deferred |
| Auth / client portal | Deferred |
| Ecommerce / booking | Deferred |
| Analytics | Deferred |
| Dashboard | Deferred |
| AI automation / maintenance automation | Phase 3–4 |
| Package extraction / monorepo | Documented only — see [`package-extraction-notes.md`](package-extraction-notes.md) |

---

## 11. Stability summary

| Tier | Examples | Expectation |
| ---- | -------- | ----------- |
| **Stable Core** | `Button`, `Container`, `PageHeroSection`, `cn`, `buildPageMetadata` | Safe to reuse; API changes should be rare and documented |
| **Config-coupled Core** | `SiteHeader`, `SiteFooter` | Reusable via `src/config/` edits |
| **Starter-coupled sections** | `HeroSection`, `PlannedModulesSection` | May refactor before package extraction |
| **Contracts** | `/api/contact`, sitemap, robots | Shape stable; implementation may grow |

---

## Known limitations (accurate)

- Contact returns **501** — no email delivery
- Gallery uses **placeholder regions** — no real image pattern in Core yet
- Legal content is **placeholder** — not counsel-approved
- No default client **favicon/OG** assets
- Homepage sections still import types from `src/content/` — future decoupling optional

---

*Core API doc version: Sprint 012.*
