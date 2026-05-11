# QA checklist (local)

Short manual pass before tagging a release or handing off a client build.

## Commands

```bash
pnpm install
pnpm lint
pnpm typecheck
pnpm build
pnpm dev
```

Resolve port conflicts first: `netstat -ano | findstr :3000` (Windows), then stop the PID or reuse the running server.

## Route smoke test

Open each URL and confirm the page renders without obvious console errors:

- `/`
- `/about`
- `/services`
- `/services/brand-positioning` (or any valid slug from `services.content.ts`)
- `/services/not-real` (expect not-found UI)
- `/gallery`
- `/faq`
- `/contact`
- `/testimonials`
- `/team`
- `/privacy`
- `/terms`
- `/sitemap.xml`
- `/robots.txt`

Click primary nav and footer links; confirm destinations match expectations.

## Contact form (stub)

- Submit with empty required fields (browser should block submit when native validation is on).
- Submit with sample valid data: expect a clear **not configured** message, not a success toast.
- Confirm duplicate rapid submits do not stack requests awkwardly (submit disabled while pending).

## SEO plumbing

- `NEXT_PUBLIC_SITE_URL` / `site.config.ts` `url` drives absolute URLs in metadata, sitemap, and robots.
- Open `/sitemap.xml` and confirm origins match your configured public URL (localhost in dev is fine).
- Open `/robots.txt` and confirm `Sitemap:` points at the same origin + `/sitemap.xml`.

## Responsive + console

- Resize to mobile width: header/footer usable, no horizontal scroll on core pages.
- DevTools console: no repeating errors on navigation across the checklist routes.
