# AtlasFront Versioning Policy

How AtlasFront releases are numbered, labeled, and tagged. This system was added retroactively to label work already done **without rewriting git history**, and applies to all future work.

See also: [`../CHANGELOG.md`](../CHANGELOG.md) · [`releases/atlasfront-release-ledger.md`](releases/atlasfront-release-ledger.md) · [`releases/atlasfront-commit-inventory.md`](releases/atlasfront-commit-inventory.md).

---

## 1. What AtlasFront versions describe

AtlasFront versions track **framework / API capability** — reusable UI and layout primitives, feature modules, homepage recipes, design/token conventions, package exports, and package-consumption fixes.

They do **not** describe Daymark product behavior. Daymark is the self-service product that consumes AtlasFront through `@atlasfront/core`; it is versioned separately. Daymark records cross-repo compatibility in `Daymark/docs/dependency-compatibility.md`.

---

## 2. Version scheme

Pre-1.0 semver with an alpha pre-release, repo-prefixed in tags:

```txt
atlasfront-v<MAJOR>.<MINOR>.<PATCH>-alpha.<N>
```

- **MINOR** bumps for new framework/API capability (recipes, modules, platform foundation, package exports).
- **PATCH** bumps for fixes, compatibility patches, and docs/governance milestones.
- **MAJOR** stays `0` during active pre-1.0 framework development.
- The `atlasfront-` prefix prevents confusion when AtlasFront and Daymark are checked out together.

### Historical anchor

The annotated tag `framework-era-final` (commit `e433858`) marks the pre-pivot framework era and **must not be removed or renamed**. The same commit also carries the semver tag `atlasfront-v0.4.0-alpha.0`; both are intentional and point at the same commit.

---

## 3. History is not rewritten

This system **never** rewrites, renames, or squashes historical commits; edits old `package.json` versions inside old commits; or force-moves an existing tag. It adds a labeling layer only: commit inventory, release buckets, changelog, release ledger, and annotated tags.

---

## 4. Buckets vs tags

- **Every** non-merge commit belongs to exactly one release bucket (see [`releases/atlasfront-commit-inventory.md`](releases/atlasfront-commit-inventory.md)). No commit is left unclassified.
- **Not** every commit gets a tag — tags mark milestones, not every sprint.

---

## 5. Change type taxonomy

Each inventory commit gets one primary change type: `Feature`, `Enhancement`, `Fix`, `Docs`, `Refactor`, `Test`, `Infrastructure`, `Compatibility`, `Governance`, `Maintenance`.

---

## 6. `package.json` version rule

- AtlasFront package name is `@atlasfront/core`.
- While AtlasFront is private and locally linked into Daymark, the package `version` is **informational** — the authoritative release identity is the annotated git tag.
- `version` reflects only the latest release represented by current `main`. Old versions live in tags and the changelog, never by editing historical commits.

Current AtlasFront release: **`0.12.0-alpha.0`** (portfolio `MediaHeroSection` / `EditorialMediaMosaic`; `#hosting-handoff` 390px overflow fix). Tag **`atlasfront-v0.12.0-alpha.0`** → boundary **`a154730`**; `package.json` on `main` may be one commit ahead of the tag checkout.

**Boundary tag policy:** annotated tags point at the **last capability/fix commit** in the release bucket. The following `chore(release): cut atlasfront v…` commit updates `package.json`, changelog headings, and ledgers on `main` only — checking out the tag shows the prior `package.json` version by design, not a release error.

---

## 7. Future release workflow

**Cross-repo checklist:** Daymark [`docs/workflows/release-cut-checklist.md`](../../Daymark/docs/workflows/release-cut-checklist.md) — cut AtlasFront **before** Daymark when exports change; include release cut on capability PR merge.

**Before work:** confirm the release bucket (or add an `Unreleased` changelog entry); confirm whether the work affects Daymark consumption (exports, props, fixes Daymark needs).

**During work:** focused commits with `feat` / `fix` / `docs` / `refactor` / `test` / `chore` prefixes; append to `CHANGELOG.md` under `[Unreleased]`.

**Before merge (capability PRs):** run the release-cut checklist; bump `package.json` only as part of that cut.

**Tag (annotated only):**

```powershell
git tag -a atlasfront-vX.Y.Z-alpha.N <commit> -m "AtlasFront vX.Y.Z-alpha.N - short title"
```

**Push:** push the commit first, then explicit tag names. Do not use `git push --tags`. Never delete `framework-era-final`.

---

## 8. Rollback

- **Local tag, not pushed, wrong:** `git tag -d <tag>` and recreate.
- **Pushed tag, wrong:** only with explicit approval (`git push origin :refs/tags/<tag>`), then record the correction in the ledger.
- **Wrong changelog/ledger:** normal correction commit; never rewrite pushed release history without explicit approval.
