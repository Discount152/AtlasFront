# Client Homepage Recipes

Reusable client-facing homepage compositions for AtlasFront client forks.

Related: [`homepage-template-strategy.md`](homepage-template-strategy.md), [`layout-composition-roadmap.md`](layout-composition-roadmap.md), [`recipe-variant-strategy.md`](recipe-variant-strategy.md), [`customization-map.md`](customization-map.md), [`client-fork-procedure.md`](client-fork-procedure.md), [`public-usage-matrix.md`](public-usage-matrix.md).

Sprint 036 — `localBusiness` recipe; Sprint 035 — `studioPortfolio` recipe; Sprint 031 — optional feature slots; **not a full template engine**.

---

## Preview Routes

Client homepage recipes can be previewed locally in AtlasFront main:

| Recipe | URL | Route file |
| ------ | --- | ---------- |
| **serviceBusiness** | `/recipes/service-business` | `src/app/recipes/service-business/page.tsx` |
| **studioPortfolio** | `/recipes/studio-portfolio` | `src/app/recipes/studio-portfolio/page.tsx` |
| **localBusiness** | `/recipes/local-business` | `src/app/recipes/local-business/page.tsx` |

| Detail | Value |
| ------ | ----- |
| Purpose | Framework/reference inspection only |
| Sitemap | **Excluded** — not in `STATIC_PATHS` in `src/app/sitemap.ts` |
| Primary nav | **Not linked** — direct URL access only |

These routes are **not** client sites or production homepages. The upstream **`/` homepage remains the framework/reference homepage**.

To view locally: `pnpm dev`, then open e.g. `http://localhost:3000/recipes/service-business`, `http://localhost:3000/recipes/studio-portfolio`, or `http://localhost:3000/recipes/local-business` (adjust port if needed).

Client forks use a recipe by importing the component and content into their own `src/app/page.tsx` — see [How to use in a client fork](#how-to-use-in-a-client-fork) below.

---

## Purpose

This doc tracks **optional homepage recipes** — composable page layouts built from Core/section primitives and content modules.

It makes clear:

- Recipes are **not** a full template engine, registry, or CLI output.
- Recipes are **optional building blocks** for client forks.
- The upstream **`/` homepage remains the framework/reference homepage** — not replaced by client recipes.
- Client forks may **swap** `src/app/page.tsx` to use a recipe when appropriate.
- Future **feature-slot** and **visual preset** direction is documented in [`recipe-variant-strategy.md`](recipe-variant-strategy.md) — **not implemented yet**.

---

## Current Recipes

| Recipe | Status | Best for | Route / usage | Notes |
| ------ | ------ | -------- | ------------- | ----- |
| **frameworkReference** | Existing | AtlasFront reference site | `/` — `src/app/page.tsx` + `home.content.ts` | Module roadmap; not default client homepage |
| **serviceBusiness** | Implemented (Sprint 029) | Local/service businesses — service-led rhythm | `/recipes/service-business` preview + component import for client forks | Preview route Sprint 030; optional slots Sprint 031 |
| **studioPortfolio** | Implemented (Sprint 035) | Visual/portfolio-led studios — gallery-forward rhythm | `/recipes/studio-portfolio` preview + component import for client forks | Preview route Sprint 035; optional slots via content omission |
| **localBusiness** | Implemented (Sprint 036) | Location/contact-forward local shops — hours, visit, trust | `/recipes/local-business` preview + component import for client forks | Preview route Sprint 036; optional slots via content omission |

---

## serviceBusiness Recipe

### Purpose

A client-facing homepage rhythm for local/service businesses: detailers, trades, salons, consultants, studios, fitness/coaching, small agencies, and similar providers.

Generic starter copy — **not** tied to one client brand.

### Intended clients

- Auto detailers, repair shops, salons, consultants, trades, studios, coaching/fitness, small agencies, local professional services

### Sections (in order)

1. Service-focused hero (optional primary/secondary CTAs)
2. Trust/value cards (`PrinciplesSection`)
3. Services preview (content-driven cards)
4. Process / how-it-works
5. Testimonials preview (placeholder slots)
6. Contact CTA (`MarketingCtaSection` → `/contact`)

### Optional feature slots

The `serviceBusiness` recipe supports **content-driven optional sections**. Only **`hero` is required**.

| Slot | Content key | Omission behavior |
| ---- | ----------- | ----------------- |
| Value props | `valueProps` | Omit key or use empty `items` — section not rendered |
| Services preview | `servicesPreview` | Omit key or use empty `items` — section not rendered |
| Process | `process` | Omit key or use empty `steps` — section not rendered |
| Testimonials preview | `testimonialsPreview` | Omit key or use empty `items` — section not rendered |
| Contact CTA | `cta` | Omit key — band not rendered |

**This is not a runtime feature switcher.** Client forks omit sections by editing `service-business-home.content.ts` (or passing a slimmer content object) — no config flags or global registry.

Example — hero + services + CTA only:

```typescript
export const serviceBusinessHomeContent = {
  hero: { /* ... */ },
  servicesPreview: { /* ... */ },
  cta: { /* ... */ },
} satisfies ServiceBusinessHomeContent;
```

The upstream preview route keeps **full** generic content so all sections remain visible at `/recipes/service-business`.

### Files

| File | Role |
| ---- | ---- |
| `src/components/recipes/homepage/service-business-homepage.tsx` | Recipe component |
| `src/components/recipes/homepage/service-business-homepage.types.ts` | Content/props types |
| `src/content/pages/service-business-home.content.ts` | Generic starter copy |
| `src/app/recipes/service-business/page.tsx` | Framework/reference preview route (Sprint 030) |

### How to use in a client fork

1. Copy or keep the recipe files in the client repo (they ship in AtlasFront main).
2. Customize `src/content/pages/service-business-home.content.ts` with client copy, services, and real testimonials.
3. Replace `src/app/page.tsx` in the **client copy** (not AtlasFront main) to render the recipe:

```tsx
import { ServiceBusinessHomepage } from "@/components/recipes/homepage/service-business-homepage";
import { serviceBusinessHomeContent } from "@/content/pages/service-business-home.content";

export default function HomePage() {
  return <ServiceBusinessHomepage content={serviceBusinessHomeContent} />;
}
```

4. Run [`local-preview-checklist.md`](local-preview-checklist.md) — confirm the site no longer reads like the framework reference homepage unless intentional.
5. Document whether further layout changes are one-off or candidates for a new recipe ([`homepage-template-strategy.md`](homepage-template-strategy.md)).

**Upstream AtlasFront main:** keep `/` as the framework reference homepage. Do not replace it in main unless product direction explicitly changes.

### Limitations

- Preview route is for **inspection only** — not a substitute for client fork homepage adoption
- No recipe registry or `homepageTemplate` config key yet
- No config-selected template switching
- No feature-slot toggles via config yet — **content-driven omission only** (Sprint 031)
- No visual preset switching yet — client styling via `globals.css` only
- No generator/CLI scaffold
- No CMS integration
- No automatic route swapping in upstream main
- Contact delivery still **501 stub** — CTA links to `/contact` honestly
- Recipe API is **evolving** — not a stable published package export

---

## studioPortfolio Recipe

### Purpose

A client-facing homepage rhythm for **visual/portfolio-led studios**: artists, salons, photographers, tattoo shops, design studios, and similar creative service businesses.

Generic starter copy — **not** tied to one client brand. Leads with work and studio identity rather than a service-catalog rhythm.

### Intended clients

- Tattoo artists, photographers, salons, design studios, illustrators, visual creatives, portfolio-forward service businesses

### Sections (in order)

1. Visual/portfolio hero (optional primary/secondary CTAs in band below hero)
2. Featured work grid (portfolio slots; optional images per item)
3. Specialties / service lines (content-driven cards)
4. Studio intro (story/team context band)
5. Process / how inquiries work
6. Testimonials preview (placeholder slots)
7. Contact CTA (`MarketingCtaSection` → `/contact`)

### Optional feature slots

The `studioPortfolio` recipe supports **content-driven optional sections**. Only **`hero` is required**.

| Slot | Content key | Omission behavior |
| ---- | ----------- | ----------------- |
| Featured work | `featuredWork` | Omit key or use empty `items` — section not rendered |
| Specialties | `specialties` | Omit key or use empty `items` — section not rendered |
| Studio intro | `studioIntro` | Omit key or omit `title`/`body` — section not rendered |
| Process | `process` | Omit key or use empty `steps` — section not rendered |
| Testimonials preview | `testimonialsPreview` | Omit key or use empty `items` — section not rendered |
| Contact CTA | `cta` | Omit key or omit required CTA fields — band not rendered |

**This is not a runtime feature switcher.** Client forks omit sections by editing `studio-portfolio-home.content.ts` (or passing a slimmer content object) — no config flags or global registry.

Example — hero + featured work + CTA only:

```typescript
export const studioPortfolioHomeContent = {
  hero: { /* ... */ },
  featuredWork: { /* ... */ },
  cta: { /* ... */ },
} satisfies StudioPortfolioHomeContent;
```

The upstream preview route keeps **full** generic content so all sections remain visible at `/recipes/studio-portfolio`.

### Files

| File | Role |
| ---- | ---- |
| `src/components/recipes/homepage/studio-portfolio-homepage.tsx` | Recipe component |
| `src/components/recipes/homepage/studio-portfolio-homepage.types.ts` | Content/props types |
| `src/content/pages/studio-portfolio-home.content.ts` | Generic starter copy |
| `src/app/recipes/studio-portfolio/page.tsx` | Framework/reference preview route (Sprint 035) |

### How to use in a client fork

1. Copy or keep the recipe files in the client repo (they ship in AtlasFront main).
2. Customize `src/content/pages/studio-portfolio-home.content.ts` with client copy, featured work, specialties, and real testimonials.
3. Replace `src/app/page.tsx` in the **client copy** (not AtlasFront main) to render the recipe:

```tsx
import { StudioPortfolioHomepage } from "@/components/recipes/homepage/studio-portfolio-homepage";
import { studioPortfolioHomeContent } from "@/content/pages/studio-portfolio-home.content";

export default function HomePage() {
  return <StudioPortfolioHomepage content={studioPortfolioHomeContent} />;
}
```

4. Run [`local-preview-checklist.md`](local-preview-checklist.md) — confirm the site no longer reads like the framework reference homepage unless intentional.
5. Document whether further layout changes are one-off or candidates for a new recipe ([`homepage-template-strategy.md`](homepage-template-strategy.md)).

**Upstream AtlasFront main:** keep `/` as the framework reference homepage. Do not replace it in main unless product direction explicitly changes.

### Limitations

- Preview route is for **inspection only** — not a substitute for client fork homepage adoption
- No recipe registry or `homepageTemplate` config key yet
- No config-selected template switching
- No feature-slot toggles via config yet — **content-driven omission only**
- No visual preset switching yet — client styling via `globals.css` only (C2 preset files deferred)
- No generator/CLI scaffold
- No CMS integration
- No automatic route swapping in upstream main
- Featured work images are **optional** — placeholder slots render when `image` is omitted
- Contact delivery still **501 stub** — CTA links to `/contact` honestly
- Recipe API is **evolving** — not a stable published package export

---

## localBusiness Recipe

### Purpose

A client-facing homepage rhythm for **location/contact-forward local businesses**: retail shops, cafés, salons with a storefront, repair shops, and similar businesses where visit logistics and trust matter as much as services.

Generic starter copy — **not** tied to one client brand. Leads with location, hours, and visit context rather than a service catalog or portfolio grid.

### Intended clients

- Retail shops, cafés, bakeries, salons with walk-in traffic, repair shops, local studios with a physical location, neighborhood service businesses

### Sections (in order)

1. Location-forward hero (optional primary/secondary CTAs)
2. Quick info band (hours, address, contact shortcuts)
3. Offerings / services preview (content-driven cards)
4. Trust points (local proof, credentials, community signals)
5. Visit process (how to book, walk in, or inquire)
6. Reviews preview (placeholder slots)
7. Location CTA (`MarketingCtaSection` → `/contact` or map/directions emphasis)

### Optional feature slots

The `localBusiness` recipe supports **content-driven optional sections**. Only **`hero` is required**.

| Slot | Content key | Omission behavior |
| ---- | ----------- | ----------------- |
| Quick info | `quickInfo` | Omit key or omit required fields — section not rendered |
| Offerings | `offerings` | Omit key or use empty `items` — section not rendered |
| Trust points | `trustPoints` | Omit key or use empty `items` — section not rendered |
| Visit process | `visitProcess` | Omit key or use empty `steps` — section not rendered |
| Reviews preview | `reviewsPreview` | Omit key or use empty `items` — section not rendered |
| Location CTA | `locationCta` | Omit key or omit required CTA fields — band not rendered |

**This is not a runtime feature switcher.** Client forks omit sections by editing `local-business-home.content.ts` (or passing a slimmer content object) — no config flags or global registry.

Example — hero + quick info + location CTA only:

```typescript
export const localBusinessHomeContent = {
  hero: { /* ... */ },
  quickInfo: { /* ... */ },
  locationCta: { /* ... */ },
} satisfies LocalBusinessHomeContent;
```

The upstream preview route keeps **full** generic content so all sections remain visible at `/recipes/local-business`.

### Files

| File | Role |
| ---- | ---- |
| `src/components/recipes/homepage/local-business-homepage.tsx` | Recipe component |
| `src/components/recipes/homepage/local-business-homepage.types.ts` | Content/props types |
| `src/content/pages/local-business-home.content.ts` | Generic starter copy |
| `src/app/recipes/local-business/page.tsx` | Framework/reference preview route (Sprint 036) |

### How to use in a client fork

1. Copy or keep the recipe files in the client repo (they ship in AtlasFront main).
2. Customize `src/content/pages/local-business-home.content.ts` with client copy, hours, offerings, and real reviews.
3. Replace `src/app/page.tsx` in the **client copy** (not AtlasFront main) to render the recipe:

```tsx
import { LocalBusinessHomepage } from "@/components/recipes/homepage/local-business-homepage";
import { localBusinessHomeContent } from "@/content/pages/local-business-home.content";

export default function HomePage() {
  return <LocalBusinessHomepage content={localBusinessHomeContent} />;
}
```

4. Run [`local-preview-checklist.md`](local-preview-checklist.md) — confirm the site no longer reads like the framework reference homepage unless intentional.
5. Document whether further layout changes are one-off or candidates for a new recipe ([`homepage-template-strategy.md`](homepage-template-strategy.md)).

**Upstream AtlasFront main:** keep `/` as the framework reference homepage. Do not replace it in main unless product direction explicitly changes.

### Limitations

- Preview route is for **inspection only** — not a substitute for client fork homepage adoption
- No recipe registry or `homepageTemplate` config key yet
- No config-selected template switching
- No feature-slot toggles via config yet — **content-driven omission only**
- No visual preset switching yet — client styling via `globals.css` only
- No generator/CLI scaffold
- No CMS integration
- No automatic route swapping in upstream main
- Contact delivery still **501 stub** — CTA links to `/contact` honestly
- Recipe API is **evolving** — not a stable published package export

---

## Recipe comparison (serviceBusiness vs studioPortfolio vs localBusiness)

| Aspect | **serviceBusiness** | **studioPortfolio** | **localBusiness** |
| ------ | ------------------- | ------------------- | ----------------- |
| **Lead emphasis** | Service-led — trust, services, process | Portfolio-led — featured work, studio identity | Location/contact-forward — hours, visit, local trust |
| **Best for** | Trades, consultants, local professional services | Artists, salons, photographers, design studios | Retail shops, cafés, walk-in salons, neighborhood businesses |
| **Distinct sections** | `valueProps`, `servicesPreview` | `featuredWork`, `specialties`, `studioIntro` | `quickInfo`, `offerings`, `trustPoints`, `visitProcess`, `locationCta` |
| **Shared sections** | `hero`, `process`, `testimonialsPreview`, `cta` | `hero`, `process`, `testimonialsPreview`, `cta` | `hero`, `reviewsPreview` |
| **Preview route** | `/recipes/service-business` | `/recipes/studio-portfolio` | `/recipes/local-business` |
| **Content file** | `service-business-home.content.ts` | `studio-portfolio-home.content.ts` | `local-business-home.content.ts` |
| **Component** | `ServiceBusinessHomepage` | `StudioPortfolioHomepage` | `LocalBusinessHomepage` |

Choose **serviceBusiness** when the client homepage should lead with services and trust/value props. Choose **studioPortfolio** when the client homepage should lead with portfolio work and studio personality. Choose **localBusiness** when the client homepage should lead with location, hours, and visit/contact logistics.

---

## Future Candidates (not automatic)

| Recipe | Notes |
| ------ | ----- |
| **productBrand** | Product/catalog emphasis |
| **landingPage** | Single-offer conversion |
| **personalBrand** | Individual practitioner brand |
| **Visual presets** | Token/aesthetic bundles — see [`recipe-variant-strategy.md`](recipe-variant-strategy.md); C2 preset files deferred |
| **Feature-slot controls** | Optional section toggles within recipes |
| **Config-selected recipe switch** | `homepage.recipe` in config — Stage D |

Select via [`sprint-decision-checklist.md`](sprint-decision-checklist.md) when a real client need appears.

---

## Review Triggers

Revisit when:

- A client fork needs a fourth recipe pattern
- Repeated manual `page.tsx` edits suggest config-selected recipes (Stage 4)
- Public usage matrix or Core boundaries change
- Generator/CLI or package extraction is planned

---

*Client homepage recipes version: Sprint 036.*
