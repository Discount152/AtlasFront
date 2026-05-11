# Design system

## Direction

Premium, calm, and modern: generous spacing, clear hierarchy, restrained color, and system-native typography (Geist via `next/font`).

## Semantic tokens

Reusable UI references **semantic Tailwind classes** backed by CSS variables, for example:

- `bg-background` / `text-foreground`
- `bg-surface` + `border-border`
- `text-primary` on accents, `bg-primary` + `text-primary-foreground` for solid actions

Avoid hardcoded marketing hex classes inside shared primitives (for example, `bg-zinc-950` or `bg-blue-600`) so themes and client brands stay swappable.

Raw layout utilities (`grid`, `gap-6`, responsive columns) are encouraged.

## Tailwind version and wiring

This project uses **Tailwind CSS v4.3.x** with the **PostCSS** pipeline (`@tailwindcss/postcss`).

- Entry: `@import "tailwindcss";` in `src/styles/globals.css`.
- Semantic colors are defined as **CSS custom properties** on `:root`, overridden under `@media (prefers-color-scheme: dark)`.
- Tailwind utilities are mapped with **`@theme inline`**, binding each `--color-*` key to the corresponding variable (for example `--color-background: var(--background)`).

**Do not** mix Tailwind class-based dark mode (`dark:` with `class` strategy), `[data-theme]`, and the media-query variable approach in Sprint 001. One strategy only: **CSS variables + system preference**.

## Theme toggle

Interactive light/dark/system toggles and `next-themes` are **out of scope** for Sprint 001. When a toggle is approved, document the migration path in this file and switch strategies deliberately.

## Sprint 001 scope

Foundation tokens and documentation only—**not** a full component library. Add `class-variance-authority`, icon sets, and motion libraries when a primitive truly needs them.
