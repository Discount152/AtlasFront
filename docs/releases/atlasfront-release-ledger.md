# AtlasFront Release Ledger

Retroactive release buckets for AtlasFront framework/API capability. Tags are annotated and point at existing historical commits; no history was rewritten. Full per-commit classification: [`atlasfront-commit-inventory.md`](atlasfront-commit-inventory.md). AtlasFront does not describe Daymark product behavior; Daymark records its compatibility back to these tags in `Daymark/docs/dependency-compatibility.md`.

Range notation `A..B` lists the commits belonging to the bucket up to and including the tagged boundary commit `B` (git-exclusive of the previous boundary `A`).

| Version | Tag | Commit | Date | Type | Theme | Included range | Verification | Known limitations |
| ------- | --- | ------ | ---- | ---- | ----- | -------------- | ------------ | ----------------- |
| 0.1.0-alpha.0 | atlasfront-v0.1.0-alpha.0 | 67fada0 | 2026-05-28 | Feature | Foundation UI and form primitives | 75c7c8a..67fada0 | Sprints 001-006: routes, metadata, contact stub, UI + form primitives, design system | No recipes/platform; contact is a stub |
| 0.2.0-alpha.0 | atlasfront-v0.2.0-alpha.0 | 4c2da8f | 2026-05-28 | Governance | Repeatability and governance foundation | 67fada0..4c2da8f | Core boundary, core API + module contracts, feature audit, module governance | Docs/governance era; few new components |
| 0.3.0-alpha.0 | atlasfront-v0.3.0-alpha.0 | 7158e34 | 2026-05-30 | Feature | Homepage recipe family | 4c2da8f..7158e34 | Service, studio, local, product, landing, personal recipes | Manual adoption; no preview index yet |
| 0.3.1-alpha.0 | atlasfront-v0.3.1-alpha.0 | 3401b0a | 2026-06-02 | Enhancement | Recipe preview and adoption validation | 7158e34..3401b0a | Recipe preview index + adoption dry run | Reference previews only |
| 0.4.0-alpha.0 | atlasfront-v0.4.0-alpha.0 | e433858 | 2026-06-04 | Feature | Framework-era final reusable module baseline | 3401b0a..e433858 | Module hardening + feature component parity; **shares commit with `framework-era-final`** | Pre-platform pivot baseline |
| 0.5.0-alpha.0 | atlasfront-v0.5.0-alpha.0 | b77447b | 2026-06-04 | Feature | Platform schema/render/layout foundation | e433858..b77447b | Schema registry, builder metadata, layout zones, layout readiness review | Read-only scaffolds; no persistence |
| 0.6.0-alpha.0 | atlasfront-v0.6.0-alpha.0 | 5981d16 | 2026-06-08 | Feature | Persisted platform and site slug foundation | b77447b..5981d16 | Auth/data/editor/publish/public-route planning and scaffolds before the Daymark split | Platform work later moved to Daymark |
| 0.7.0-alpha.0 | atlasfront-v0.7.0-alpha.0 | 62434a7 | 2026-06-09 | Infrastructure | Packageable core for Daymark consumption | 5981d16..3e6a163 | Framework-only strip, packageable `@atlasfront/core`, generated package exports | Private/local-link; not published |
| 0.7.1-alpha.0 | atlasfront-v0.7.1-alpha.0 | 09405ce | 2026-06-10 | Compatibility | Daymark compatibility footer hydration fix | 3e6a163..09405ce | `SiteFooter` accepts stable `copyrightYear` from config to prevent hydration mismatch | Package remains private/local-link |
| 0.8.0-alpha.0 | atlasfront-v0.8.0-alpha.0 | 39f437d07d3a219757f3ca077a2db9f5adda7f1c | 2026-06-15 | Feature | Product-marketing visual system | 09405ce..835a66e | lint + typecheck + test + build green | Private/local-link; preset opt-in only |
| 0.9.0-alpha.0 | atlasfront-v0.9.0-alpha.0 | 428ca38 | 2026-06-19 | Feature | Product-marketing homepage parity | 835a66e..5c79c48 | lint + typecheck + build green | Private/local-link; preset opt-in only |
| 0.10.0-alpha.0 | atlasfront-v0.10.0-alpha.0 | bc0f1c8 | 2026-06-20 | Enhancement | Warm tint detached nav popovers | e021e77..f5c8459 | lint + typecheck + test + build green | Private/local-link; preset opt-in only |
| 0.11.0-alpha.0 | atlasfront-v0.11.0-alpha.0 | ac5a866 | 2026-06-20 | Feature | Auth visual primitives | bc0f1c8..a390a55 | lint + typecheck + test + build green | Private/local-link; visual primitives only |
| 0.11.1-alpha.0 | atlasfront-v0.11.1-alpha.0 | b0c0dfb | 2026-06-21 | Enhancement | Header/logo polish | ac5a866..b0c0dfb | lint + typecheck + test + build green | Private/local-link; preset opt-in only |
| 0.12.0-alpha.0 | atlasfront-v0.12.0-alpha.0 | a154730 | 2026-06-24 | Feature | Portfolio media sections + 390px handoff fix | 1192447..a154730 | lint + typecheck + test + build green | Private/local-link; preset opt-in only |

## Notes

- **Latest release:** `0.12.0-alpha.0` (portfolio `MediaHeroSection` / `EditorialMediaMosaic`, `#hosting-handoff` 390px overflow fix). Tag **`atlasfront-v0.12.0-alpha.0`** points at boundary commit **`a154730`**; release-cut metadata (`package.json`, ledgers) on `main` is commit **`6b87c4e`** — one commit ahead by design.
- **Boundary tag policy:** tags identify the last shipped capability/fix commit; the release-cut commit that bumps `package.json` and moves changelog sections is intentionally **not** retagged. A tag checkout may therefore show the previous `package.json` version while still containing all runtime changes in the bucket.
- **`0.7.0-alpha.0` tag** points at merge commit `62434a7` (the package-exports PR merge). The bucket's non-merge commits run `5981d16..3e6a163`.
- **`framework-era-final`** (annotated, `e433858`) is preserved as the historical anchor and shares its commit with `0.4.0-alpha.0`.
- **Unreleased:** empty after `0.12.0-alpha.0`.
