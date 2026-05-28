# Customization map

Quick reference: **what to edit** when standing up a new client site from AtlasFront.

For the full manual workflow, see [`client-site-setup.md`](client-site-setup.md). For Core vs starter boundaries, see [`core-boundary.md`](core-boundary.md) and [`framework-vs-starter.md`](framework-vs-starter.md). For framework change rules, see [`module-governance.md`](module-governance.md) and [`implementation-rules.md`](implementation-rules.md). For readiness assessment, see [`template-readiness-audit.md`](template-readiness-audit.md) and [`dry-runs/first-client-site-dry-run.md`](dry-runs/first-client-site-dry-run.md). For deploy, see [`deployment-runbook.md`](deployment-runbook.md).

## Edit this for a new client

| Need | Edit |
| ---- | ---- |
| Business name, contact info, social | `src/config/site.config.ts` |
| Public site URL (metadata, sitemap, robots) | `.env.local` → `NEXT_PUBLIC_SITE_URL` |
| Primary navigation | `src/config/navigation.config.ts` |
| Footer explore + legal links | `src/config/footer.config.ts` |
| Theme notes / defaults | `src/config/theme.config.ts` |
| Brand color tokens | `src/styles/globals.css` (CSS variables) |
| SEO defaults | `src/config/seo.config.ts` |
| Feature flags (roadmap copy toggles) | `src/config/features.config.ts` |
| Homepage copy | `src/content/pages/home.content.ts` |
| About page copy + hero eyebrow | `src/content/pages/about.content.ts` — `eyebrow`, `title`, `intro`, … |
| Services page framing + detail labels | `src/content/pages/services.content.ts` — `detailSectionTitle`, `detailPrimaryCtaLabel`, `detailSecondaryCtaLabel` |
| Service line items + detail body | `src/content/services/services.content.ts` — `detailBody` per service |
| Gallery page + items | `src/content/gallery/gallery.content.ts` — optional `image: { src, alt }` per item; omit `image` until assets exist in `public/images/gallery/` |
| FAQ page + items | `src/content/faqs/faqs.content.ts` |
| Testimonials page intro + disclaimer | `src/content/pages/testimonials.content.ts` — `disclaimerBadge`, `disclaimerText` |
| Testimonial records | `src/content/testimonials/testimonials.content.ts` |
| Team page intro | `src/content/pages/team.content.ts` |
| Team member records | `src/content/team/team.content.ts` |
| Contact page copy | `src/content/pages/contact.content.ts` |
| Privacy placeholder | `src/content/legal/privacy.content.ts` |
| Terms placeholder | `src/content/legal/terms.content.ts` |
| Favicon, logos, OG images, static files | `public/` (see [`assets-and-media.md`](assets-and-media.md)) |

## Route copy (Sprint 011 — content-driven)

Sprint 010 fork leaks are **fixed in Core**. Client forks should edit content modules, not route files, for:

| Need | Edit |
| ---- | ---- |
| About hero eyebrow | `about.content.ts` → `eyebrow` |
| Service detail body | `services.content.ts` → `detailBody` per service |
| Service detail section title + CTAs | `services.content.ts` (pages) → `detailSectionTitle`, `detailPrimaryCtaLabel`, `detailSecondaryCtaLabel` |
| Testimonials demo disclaimer | `testimonials.content.ts` (pages) → `disclaimerBadge`, `disclaimerText` |

Some generic hero eyebrows (e.g. “Modules”, “People”, “Visuals”, “Proof”, “Answers”) still live in route files—edit the route or move to page content if a client needs to change them. See [`core-boundary.md`](core-boundary.md) and Sprint 024 validation: [`dry-runs/controlled-client-fork-validation.md`](dry-runs/controlled-client-fork-validation.md).

| Route-level CTA (not in content yet) | Edit |
| ---- | ---- |
| Gallery page primary button label (`Discuss a shoot`) | `src/app/gallery/page.tsx` — move to content in a future sprint if reuse need appears |

## Safe customization areas

These are **expected** to change per client:

- `src/content/` — all authored copy and structured records
- `src/config/` — site identity, navigation, SEO, feature toggles
- `public/` — static assets
- `.env.local` — public URL and future secrets (never commit real secrets)

## Careful customization areas

Change here only when improving **reusable behavior** or when the client truly needs a new pattern that belongs in the framework:

- `src/components/` — UI, layout, sections
- `src/features/` — feature components and data getters
- `src/lib/` — metadata and shared helpers
- `src/styles/` — semantic tokens and global CSS
- `src/app/` — routes (add/remove pages, wire new content)

If you add a route, update navigation, footer, and sitemap (`src/app/sitemap.ts`) together.

## Usually do not touch (client-only reasons)

Unless there is a technical requirement:

| File | Why leave alone |
| ---- | ---------------- |
| `package.json` | Dependency versions shared across projects |
| `tsconfig.json` | TypeScript baseline |
| `eslint.config.mjs` | Lint rules |
| `next.config.ts` | Next.js baseline |
| `postcss.config.mjs` | Tailwind/PostCSS pipeline |

Client branding and copy should **not** require edits to these files.

## Contact & SEO (current state)

| Capability | Status |
| ---------- | ------ |
| Contact form UI | Shipped — uses `Label`, `Input`, `Textarea`, `FormMessage` |
| `POST /api/contact` | Shipped — **501 stub**, no email delivery |
| `/sitemap.xml` | Shipped — `src/app/sitemap.ts` |
| `/robots.txt` | Shipped — `src/app/robots.ts` |
| Real email / CRM | **Not shipped** — future sprint |

## Verification after edits

```bash
pnpm lint
pnpm typecheck
pnpm build
```

Then run [`qa-checklist.md`](qa-checklist.md).
