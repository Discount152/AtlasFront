# Product Marketing Visual System

Reusable AtlasFront framework support for the approved **Daymark product-marketing homepage** visual direction (Open Design handoff `homepage-product-marketing-visual-system-2026-06-15`).

Related: [`visual-preset-strategy.md`](visual-preset-strategy.md), [`theme-token-audit.md`](theme-token-audit.md), [`public-usage-matrix.md`](public-usage-matrix.md), Daymark decision record `design-handoffs/open-design/04-decisions/homepage-product-marketing-visual-system-2026-06-15.md`.

---

## Purpose

AtlasFront now ships:

1. An **active visual preset** (`daymarkProductMarketing`) with real preset-scoped CSS variables.
2. **Reusable product-marketing section components** that Daymark can compose on its product homepage and related marketing surfaces.

This is **framework capability**, not a Daymark homepage replacement. Daymark adoption is a **separate follow-up task**.

---

## Opt into the active visual preset

Apply the preset on a layout root (`html` or `body`). There is **no runtime theme switcher**.

```tsx
import { visualPresetRootProps } from "@atlasfront/core/lib/visual-presets";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" {...visualPresetRootProps("daymarkProductMarketing")}>
      <body>{children}</body>
    </html>
  );
}
```

Ensure the app imports AtlasFront styles:

```tsx
import "@atlasfront/core/styles/globals.css";
```

Preset-scoped variables live under `[data-visual-preset="daymarkProductMarketing"]` in `src/styles/globals.css`. Helpers and metadata: `src/lib/visual-presets.ts`, `src/config/visual-presets.config.ts`.

---

## Visual-system components

| Component | Export path | Role |
| --------- | ----------- | ---- |
| `BuilderHeroShowcaseSection` | `@atlasfront/core/components/sections/product-marketing/builder-hero-showcase-section` | Animated finished-site preview hero |
| `TemplateShowcaseSection` | `@atlasfront/core/components/sections/product-marketing/template-showcase-section` | Large template showcase cards (homepage belt) |
| `TemplateGallerySection` | `@atlasfront/core/components/sections/product-marketing/template-gallery-section` | Starting-point template grid with structure summaries |
| `GuidedCreationFlowSection` | `@atlasfront/core/components/sections/product-marketing/guided-creation-flow-section` | Choose → shape → preview → handoff tabs |
| `HostingHandoffSection` | `@atlasfront/core/components/sections/product-marketing/hosting-handoff-section` | Ownership / host-elsewhere block |

Shared prop types: `@atlasfront/core/components/sections/product-marketing/product-marketing.types`.

Decorative motion CSS: `src/styles/product-marketing-visual-system.css` (imported by `globals.css`). Motion is disabled under `prefers-reduced-motion: reduce`.

---

## Reusable vs Daymark-specific

| Layer | Owner | Notes |
| ----- | ----- | ----- |
| Preset tokens + marketing radii/shadows/motion | **AtlasFront** | Semantic CSS variables; preset opt-in |
| Product-marketing section components | **AtlasFront** | Content via props; no Daymark branding baked in |
| Product homepage copy, nav, routes, CTAs targets | **Daymark** | Composes AtlasFront sections with Daymark content |
| Editor, export generation, publish behavior | **Daymark** | Not part of this framework layer |

---

## Product language (required)

Use safe language in props and surrounding copy:

- Preview site
- Export-ready files
- Prepare hosting handoff
- Host it anywhere
- Preview before handoff

Avoid implying live export generation, final Daymark hosting, or automated host login unless those product features are actually implemented.

---

## Intentionally not built

- Runtime visual preset switcher
- Editor visual style controls
- Full export package generation
- Daymark homepage replacement (follow-up task)
- AtlasFront demo route wiring for these sections (Daymark composes them first)
- **Customer-site motion media** (video-like hero/section media for exported sites) — future capability documented in Daymark [`docs/future-motion-media-system.md`](../../Daymark/docs/future-motion-media-system.md); not the same as today's decorative CSS keyframes on product-marketing sections

---

## Verification

After changes touching this layer:

```bash
pnpm lint && pnpm typecheck && pnpm test && pnpm build
```

Preset helper tests: `src/lib/__tests__/visual-presets.test.ts`.
