---
name: pinterest-release-pipeline
description: Check release readiness and guide the npm OIDC release process for this Pinterest n8n node repository.
metadata:
  short-description: Validate Pinterest npm release readiness
---

# Pinterest release pipeline

Use this skill when preparing, validating, or troubleshooting a release of `@sinehypernova-0718/n8n-nodes-pinterest`. Ground every check in the current repository files and report each item as **pass**, **blocked**, or **unverified**, with concise evidence. Do not treat an unknown GitHub or npm setting as configured.

## Readiness review

Inspect the current release files before relying on this guide: `.github/workflows/publish.yml`, `.github/workflows/ci.yml`, `.release-it.json`, `package.json`, `pnpm-lock.yaml`, `README.md`, and the relevant `CHANGELOG.md` entries. The workflow is authoritative if prose documentation disagrees; report the discrepancy so the docs can be corrected.

Check these gates:

- **Git state:** release-it requires branch `master`, a clean working tree, an upstream, and commits. Confirm the intended changes are committed and `master` is current with its upstream. Stop short of release if user changes would be disturbed.
- **Package and toolchain:** verify the package name and current version in `package.json`, the `pnpm@12.4.2` package manager declaration, and the resolved `@n8n/node-cli` version in the lockfile. The publish workflow requires `@n8n/node-cli` 0.23.0 or newer. Its Node 24 runner must have npm 11.5.1 or newer for npm trusted publishing; the workflow checks this at runtime.
- **Quality and package contents:** confirm the intended release changes and changelog are ready. The local release hook runs `pnpm run lint` and `pnpm run build`; CI and publish also install with `pnpm install --frozen-lockfile`, lint, and build. Review that the package's `n8n` node and credential paths point into `dist/` and that the build is expected to include them.
- **Version and tag:** release-it creates `v${version}` tags on `master`. Publish runs for `v*.*.*` tag pushes and checks that the tag exactly matches `package.json`. A manual workflow dispatch resolves to the latest matching version tag, so verify which tag it will select before recommending dispatch.
- **npm OIDC trusted publisher:** verify in npm package settings that the trusted publisher is GitHub Actions for owner `sinehypernova-0718`, repository `n8n-nodes-pinterest`, workflow filename `publish.yml`, with Environment left blank. Confirm npm's allowed actions include direct `npm publish`. The workflow grants `id-token: write` and intentionally omits `setup-node`'s `registry-url` so npm can perform the OIDC exchange.
- **Credentials and publication state:** OIDC is the intended path and does not need `NPM_TOKEN`. This repository currently retains a temporary `NPM_TOKEN` fallback; if present, the workflow writes it to npm config. Never print or request secret values. Confirm the target package version is not already published; the workflow skips an existing version and fails closed for registry errors other than E404.
- **GitHub release:** `.release-it.json` enables GitHub releases. Check whether the local operator has the required GitHub authorization if release-it needs to create one; do not expose tokens.

## Release flow

The documented local entry point is `pnpm run release:local`. It prompts for the version, updates the changelog, commits and tags, then pushes. That push triggers the publish workflow, which builds and publishes with provenance through `pnpm run release`. State this clearly: the local command has Git side effects, and the Actions job publishes to npm. Do not run either release entry point, push tags, dispatch publication, or change npm/GitHub settings unless the user explicitly authorizes that action.

For a readiness review, run appropriate non-mutating inspections and checks, including the repository's documented quality commands (`pnpm run lint`, `pnpm run build`) when practical, and report their actual results. A dry readiness review should not create a release tag or publish a package.

## Report

Summarize the readiness gates as pass, blocked, or unverified. Separate local evidence from settings that require npm or GitHub access. Call out concrete release blockers first, then the exact next action needed for each. Do not claim OIDC is configured merely because the workflow requests an ID token, and do not claim a release is ready while a required setting or check remains unverified.

