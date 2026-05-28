# Template readiness audit

Honest assessment of AtlasFront as a **manual client starter template** (Sprint 008).

Related: [`dry-runs/first-client-site-dry-run.md`](dry-runs/first-client-site-dry-run.md), [`starter-readiness-checklist.md`](starter-readiness-checklist.md), [`client-site-setup.md`](client-site-setup.md).

---

## Current readiness (summary)

| Dimension | Status | Score (1–5) |
| --------- | ------ | ----------- |
| Install / setup | Documented manual flow | 4 |
| Route coverage | Full service-business marketing set | 5 |
| Content replacement | TS modules, clear map | 5 |
| Config replacement | Centralized config files | 5 |
| Theming | Semantic tokens; manual CSS vars | 4 |
| SEO / metadata | Helpers + per-route metadata | 4 |
| Sitemap / robots | Shipped | 5 |
| Contact flow | UI + 501 stub; no delivery | 3 |
| Responsive behavior | QA documented; mobile CTA patterns | 4 |
| Documentation | Setup, map, boundary, QA, dry run | 5 |
| Deployment readiness | Generic; env documented lightly | 3 |

**Overall:** Suitable as a **starting point** for local service-business marketing sites with documented caveats.

---

## Ready now

- **Install:** `pnpm install`, scripts in README
- **Routes:** `/`, about, services (+ slug), gallery, FAQ, contact, testimonials, team, privacy, terms, sitemap, robots, 404
- **Content architecture:** `src/content/` split (pages vs feature records); customization map
- **Config:** site, nav, footer, SEO, features, theme notes
- **Design system:** Container, Section, UI + form primitives, typography conventions
- **Metadata:** `buildPageMetadata`, `NEXT_PUBLIC_SITE_URL` integration
- **Sitemap / robots:** Dynamic from config + `getServices()`
- **Contact contract:** POST `/api/contact`, validation, honest 501 UI
- **Docs:** Project direction, architecture, QA checklist, client setup trilogy (Sprint 007), this audit (Sprint 008)
- **Verification:** lint, typecheck, build scripts

---

## Needs minor improvement

Small gaps before **first paid client handoff** (documentation or polish—not new features):

1. **Deployment runbook** — Add platform-specific deploy + env checklist (Vercel or host of choice)
2. **`.env.example` comments** — Explain production URL impact on OG, sitemap, robots
3. **Gallery assets** — Document recommended image sizes/formats and how to replace placeholder regions
4. **Favicon / OG defaults** — Checklist for replacing Next default assets in `public/` and metadata
5. **Contact stub client communication** — One-pager snippet for SOW: “form captures intent; email delivery Phase X”
6. **Optional page toggles** — Document how to hide team/testimonials from nav when client does not need them (config-only)
7. **Service detail body** — Detail pages still use generic “Sprint 002” placeholder body; clients need per-service content fields or MDX later

None of these block **starting** a client repo.

---

## Needs future module

Correctly **out of Core** today:

| Module | Why deferred |
| ------ | ------------ |
| Real contact delivery | Provider choice, secrets, spam, rate limits |
| CMS | Content editing for non-developers |
| Booking / scheduling | Integration complexity |
| Ecommerce | Out of starter scope |
| Admin / backoffice | Enterprise scope |
| Auth / client portal | Not marketing-starter scope |
| Analytics | Vendor choice + consent |
| Image management / CDN | Upload pipeline, optimization |
| Project generator / CLI | Phase 2 tooling |
| Monorepo / shared packages | Phase 2+ architecture |
| MDX / rich legal workflow | Deferred |
| Gallery lightbox | Nice-to-have module |

---

## Risks if used today

| Risk | Mitigation |
| ---- | ---------- |
| Contact form does not send email | Disclose in SOW; use 501 honest UI; show phone/email prominently |
| Legal copy is placeholder | Replace before launch; never ship demo privacy/terms to production |
| Gallery uses placeholder visuals | Client supplies photos; follow asset checklist when added |
| All customization is manual | Follow [`client-site-setup.md`](client-site-setup.md) + [`starter-readiness-checklist.md`](starter-readiness-checklist.md) |
| No generator | Acceptable for early clients; document effort (~2–4 days content/config) |
| No CMS | Developers or agencies edit TS content; not for non-technical daily edits |
| Theme = CSS variables only | Plan brand color pass in `globals.css`; no theme toggle |
| Single-repo per client | Fork management discipline; merge Core fixes upstream when possible |
| Demo business data in config | Must replace `site.config.ts` placeholders (hello@example.com, etc.) |

---

## Recommended next improvements (prioritized)

Do **not** implement in Sprint 008—roadmap fuel only:

1. **Deployment + env runbook** (highest leverage for real client)
2. **Gallery real-image pattern** (Image component + content field for `src`)
3. **Per-service detail content** (extend `Service` type with optional long body / features list)
4. **`.env.example` documentation** (production URL, future contact secrets placeholder comments)
5. **Optional nav feature flags** (hide team/testimonials without deleting routes)
6. **Contact delivery sprint** (env-gated provider—after dry-run validation)
7. **Favicon/OG starter assets** (documented swap procedure)
8. **Case study route template** (optional module for portfolio-heavy clients)
9. **Client handoff PDF/checklist export** (optional; starter-readiness checklist may suffice)
10. **Light generator sketch** (Phase 2—only after 2–3 manual client forks)

---

## Verdict

AtlasFront is **template-ready for manual reuse** as a local service-business marketing starter, with **documented limitations**.

First hypothetical client dry run: [**Yes, with minor manual edits**](dry-runs/first-client-site-dry-run.md).

Proceed to real client forks using existing docs; address “needs minor improvement” items before scaling to many concurrent clients.

---

*Audit date: Sprint 008. Refresh after major Core changes or first real client fork.*
