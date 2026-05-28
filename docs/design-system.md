# Design system

## Direction

Premium, calm, and modern: generous spacing, clear hierarchy, restrained color, and system-native typography (Geist via `next/font`).

## Semantic tokens

Reusable UI references **semantic Tailwind classes** backed by CSS variables, for example:

- `bg-background` / `text-foreground`
- `bg-surface`, `bg-surface-muted`, `bg-surface-elevated` + `border-border`
- `text-muted-foreground` for secondary copy
- `text-primary` on accents, `bg-primary` + `text-primary-foreground` for solid actions
- `bg-secondary` / `text-secondary-foreground`, `bg-accent` / `text-accent-foreground` when needed
- Status tokens: `bg-success`, `bg-destructive`, `bg-warning`, `bg-info` (use sparingly)

Avoid hardcoded marketing palette classes inside shared primitives (for example, `bg-zinc-950`, `text-white`, or `bg-blue-600`) so themes and client brands stay swappable.

**Sprint 005 audit:** reusable components under `src/components/` use semantic tokens only. Intentional exceptions are limited to **demo/placeholder** styling on legal disclaimer cards (`border-dashed bg-surface-muted/30`)—still token-based, not raw hex or Tailwind palette names.

Raw layout utilities (`grid`, `gap-6`, responsive columns) are encouraged.

## Layout primitives (Sprint 005)

| Primitive | Path | Purpose |
| --------- | ---- | ------- |
| **`Container`** | `src/components/layout/container.tsx` | Centered max width + horizontal padding (`size="default"` → `max-w-5xl`, `size="narrow"` → `max-w-3xl`) |
| **`Section`** | `src/components/layout/section.tsx` | Full-width vertical bands with `spacing` (`md` / `lg`) and `tone` (`default` / `muted` / `elevated`) |

**Typical marketing page:**

```tsx
<Container className="space-y-12 py-12 sm:py-16">
  <PageHeroSection ... />
  {/* page body */}
  <MarketingCtaSection ... />
</Container>
```

**Homepage bands** compose `Section` + inner `Container` (see `HeroSection`, `PrinciplesSection`, etc.).

## Section patterns

| Component | Use when |
| --------- | -------- |
| **`PageHeroSection`** | Standard inner-page header (eyebrow badge + title + intro) |
| **`MarketingCtaSection`** | Reusable CTA block at page bottom (`layout="row"` default; `stack` for narrow flows) |
| **`HeroSection`** | Homepage hero only (full-width band, not for inner routes) |
| **`PrinciplesSection`**, **`PlannedModulesSection`**, **`NextStepsSection`** | Homepage-specific composition |

Do not introduce a generic “everything section” abstraction—keep sections purposeful.

## UI primitives

| Primitive | Notes |
| --------- | ----- |
| **`Button`** | Variants: `primary`, `secondary`, `outline`, `ghost`. Renders `<Link>` when `href` is set. Focus ring via `ring-ring`. |
| **`Card`** | Default surface card (`bg-surface`, `border-border`, `p-6`). Override padding via `className` when needed (e.g. gallery media cards). |
| **`Badge`** | Variants: `default`, `dashed` (demo/legal placeholders). |

Variants use plain string maps—**no `class-variance-authority`** until logic outgrows readable `cn()` calls.

## Tailwind version and wiring

This project uses **Tailwind CSS v4.3.x** with the **PostCSS** pipeline (`@tailwindcss/postcss`).

- Entry: `@import "tailwindcss";` in `src/styles/globals.css`.
- Semantic colors are defined as **CSS custom properties** on `:root`, overridden under `@media (prefers-color-scheme: dark)`.
- Tailwind utilities are mapped with **`@theme inline`**, binding each `--color-*` key to the corresponding variable (for example `--color-background: var(--background)`).

**Do not** mix Tailwind class-based dark mode (`dark:` with `class` strategy), `[data-theme]`, and the media-query variable approach. One strategy only: **CSS variables + system preference**.

## Theme toggle

Interactive light/dark/system toggles and `next-themes` are **out of scope**. When a toggle is approved, document the migration path in this file and switch strategies deliberately.

## Scope

Foundation tokens, layout primitives, and a small UI set—**not** a full component library. Add icon packs, motion libraries, and shadcn when a sprint explicitly approves them.
