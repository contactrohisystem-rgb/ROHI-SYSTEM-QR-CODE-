# ROHI SYSTEM — P1-09 Quality Tooling and CI Baseline

| Field | Value |
|---|---|
| Version | v0.1 |
| Date | 2026-12-04 |
| Status | APPROVED; implementation authorized by owner-reported joint partner decision |
| Depends on | P1-01 through P1-08 requirements; Phase 1 gate reconciliation record |
| Scope | Frontend quality tooling and CI only |

## Objective

Provide repeatable local and CI checks for the Phase 1 frontend foundation. Tooling must be small, reproducible, version-pinned and compatible with the agreed frontend stack.

## Required outcomes

1. Exact Node.js runtime version pinned in `.nvmrc` and `package.json` engines.
2. Exact package-manager version pinned and documented; use the package manager agreed in P1-01.
3. Exact direct dependency versions; no floating `latest` ranges.
4. Committed lockfile.
5. Scripts for lint, formatting verification, TypeScript type-checking, component/unit tests and browser smoke tests.
6. Minimal GitHub Actions workflow using the exact pinned Node.js and package-manager versions.
7. CI must install from the lockfile (frozen/immutable mode) and run deterministic checks.
8. No secrets in workflow files, repository variables committed to source, or public logs.
9. CI must not deploy, publish packages, access production data or perform paid actions.
10. README instructions document prerequisites, install, development and every verification command.

## Baseline decisions

- Pin Node.js **26.14.0** in `.nvmrc` and `package.json` engines. The official Node.js release page lists v26.14.0 as the current LTS patch on 2026-12-04; Node.js 26 is the Active LTS line. Re-check before implementation commit and do not use an alpha/current prerelease.
- Pin pnpm **12.26.0** in the `packageManager` field and Corepack workflow. pnpm's official release record lists 12.26.0 on 2026-12-02. Use this exact version unless a reproducible compatibility blocker is found; any change requires a recorded reason and partner approval.
- Use the previously approved test baseline: Vitest, React Testing Library and Playwright. Select exact compatible stable dependency versions (no prereleases or floating ranges), document the selected versions, and commit the generated pnpm lockfile. Add only the minimum dependencies needed for actual Phase 1 source files.
- Use the existing agreed lint/format conventions. Do not introduce a second formatter or duplicate overlapping checks.
- CI runs on pull requests and pushes to the default branch. It performs checks only; no deployment.
- Do not install dependencies until the repository's exact baseline versions and lockfile are committed in the implementation change.

## Acceptance criteria

- A clean checkout can install deterministically using the documented pinned runtime and package manager.
- Lint, format-check, type-check and available component/browser smoke tests have documented commands.
- CI uses the same runtime and frozen lockfile install as local instructions.
- CI fails on a deliberately failing check (verified in a safe test change or documented workflow test).
- No secrets, paid services, deployment credentials or production data are used.
- The implementation report distinguishes checks actually executed from checks not yet applicable because no application component exists.

## Exclusions

No backend, database, API, authentication, production authorization, real payment, POS, hosting, deployment, Phase 2 business modules, repository visibility changes or paid tooling.

## Implementation note

The official Node.js release schedule identifies Node.js 26 as Active LTS and the Node.js download page lists v26.14.0 as the current LTS patch on the date checked. The official pnpm release page lists 12.26.0 as released on 2026-12-02. Sources:
- https://nodejs.org/en/about/previous-releases
- https://nodejs.org/en/download/current/

## Gate

P1-09 is approved and implementation is authorized by the owner-reported joint decision dated 2026-12-04. Completion requires committed configuration, lockfile and successful recorded checks; approval alone is not completion.
