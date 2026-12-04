# ROHI SYSTEM — Restaurant Platform Frontend

ROHI SYSTEM is a configurable digital operations and customer-experience platform for
restaurants in Mozambique. This repository holds the restaurant-platform frontend foundation.

**All application data is synthetic.** This Phase 1 frontend foundation has no backend, no
database, no authentication, no payments and no POS integration. See `AGENTS.md` and the
Phase 1 specifications under `docs/phase-1/` for scope and governance.

This README documents the quality and reproducibility baseline introduced by work item
P1-09 (`docs/phase-1/P1-09-QUALITY-TOOLING-AND-CI-BASELINE-v0.1.md`).

## Prerequisites

| Tool    | Exact version        | Where pinned                     | Install                                                                                                    |
| ------- | -------------------- | -------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| Node.js | 26.14.0 (Active LTS) | `.nvmrc`, `package.json` engines | [nodejs.org](https://nodejs.org/en/download) or `nvm install 26.14.0 && nvm use 26.14.0`                   |
| pnpm    | 12.26.0              | `package.json` packageManager    | `corepack enable && corepack prepare pnpm@12.26.0 --activate` (or [pnpm.io](https://pnpm.io/installation)) |

Verify before installing dependencies:

```
node -v    # v26.14.0
pnpm -v    # 12.26.0
```

## Setup (clean checkout)

> **Lockfile status (2026-12-04):** a real, generated `pnpm-lock.yaml` (169,978 bytes)
> exists and is verified, but is **not yet committed to this repository**: the
> implementation integration cannot transfer the file in a single API call, and the
> workflow that would generate it on a CI runner cannot be written without the Workflows
> write permission. The byte-exact file and the owner steps to commit it are in the P1-09
> implementation report (`docs/phase-1/P1-09-IMPLEMENTATION-REPORT-2026-12-04.md`,
> section 6). Until the lockfile is committed, install with:

```
pnpm install
```

All direct dependency versions in `package.json` are exact pins (no floating ranges), so
the direct dependency versions are deterministic; transitive resolution is not frozen
until the lockfile is committed. Once `pnpm-lock.yaml` is committed, the full dependency
graph is locked and the frozen install applies:

```
pnpm install --frozen-lockfile
```

## Development

```
pnpm dev     # Next.js dev server on http://localhost:3000
```

## Verification commands

| Check                   | Command             | What it runs                                                                                |
| ----------------------- | ------------------- | ------------------------------------------------------------------------------------------- |
| Lint                    | `pnpm lint`         | ESLint (flat config, `eslint-config-next`)                                                  |
| Formatting check        | `pnpm format:check` | Prettier check mode; never modifies files                                                   |
| Formatting write        | `pnpm format:write` | Prettier write mode; local convenience only                                                 |
| Type check              | `pnpm typecheck`    | `tsc --noEmit` with `strict: true`                                                          |
| Component tests         | `pnpm test`         | Vitest + React Testing Library in jsdom, once (CI mode)                                     |
| Component tests (watch) | `pnpm vitest`       | Vitest watch mode for local development                                                     |
| Browser smoke tests     | `pnpm test:e2e`     | production build (`next build`), `next start`, then Playwright Chromium at two P0 viewports |
| Combined gate           | `pnpm check`        | lint → format:check → typecheck → test, chained with `&&` (first failure stops the chain)   |
| Production build        | `pnpm build`        | `next build`                                                                                |
| Production server       | `pnpm start`        | `next start` (after `pnpm build`)                                                           |

Browser smoke tests need the Playwright Chromium browser locally:

```
pnpm exec playwright install chromium
```

## CI (GitHub Actions) — planned, not yet available

The P1-09 baseline defines a minimal, check-only CI workflow (`.github/workflows/ci.yml`)
that would run on pull requests and pushes to `main`, use the exact pinned runtime
(Node.js 26.14.0 read from `.nvmrc`; pnpm 12.26.0), install with
`pnpm install --frozen-lockfile` once the lockfile is committed, and run lint, the format
check, the type check, component tests, and the Playwright Chromium browser smoke suite.

**Status (2026-12-04): no workflow file exists in this repository and no CI has run.**
Committing any `.github/workflows/*` file is blocked: the connected GitHub integration
lacks the Workflows write permission (workflow-file writes return
`403 Resource not accessible by integration`). The exact workflow file, its git blob SHA,
and the owner steps to commit it (or to grant the permission) are in the P1-09
implementation report (section 6). Until CI exists, all checks are local-only; no CI
result exists or may be claimed.

The workflow is **check-only**: no deployment, publishing, secrets, production data or
paid services, and no `continue-on-error` on any gate.

## Test layers

- **Component tests** (`tests/component/`, Vitest + React Testing Library, jsdom): verify
  user-visible behaviour of the root page with accessible queries (headings, truthful
  status text).
- **Browser smoke tests** (`tests/e2e/`, Playwright): drive the production build in Chromium
  at the two P0 viewports from the P1-01 device matrix — low-end mobile 360×800 and desktop
  1366×768. These are shell smoke checks, not end-to-end business flows.

## Known limitations

- The generated `pnpm-lock.yaml` and the CI workflow are not yet committed (see the P1-09
  implementation report, section 6); the Setup and CI sections above describe the pending
  state and the owner actions required.
- The application surface is currently a single root page (`src/app/page.tsx`); role
  layouts, customer/staff route families and the mock-service boundary are later Phase 1
  work items (P1-05 to P1-08 implementation).
- Playwright automates Chromium only; the wider P1-01 device matrix is not automated yet.
- Automated accessibility checks (axe) and full localisation coverage are scheduled with
  the component and shell work items that introduce real components.
- Manrope / JetBrains Mono web fonts are not bundled pending the font-asset licensing
  decision (P1-01 section C rule 5); a system font stack is used meanwhile.

## Documentation

- `AGENTS.md` — repository instructions and phase gates
- `docs/ai/PROJECT-CONTEXT-PACK.md` — self-contained project context
- `docs/phase-1/` — Phase 1 specifications and decision records, including
  `P1-09-QUALITY-TOOLING-AND-CI-BASELINE-v0.1.md` (this baseline's specification),
  `P1-09-IMPLEMENTATION-REPORT-2026-12-04.md` (implementation report and pending items) and
  `P1-10-DOCUMENTATION-DEMO-AND-REVIEW-v0.1.md` (next work item)
- `docs/phase-0/` — Phase 0 closure records and the Phase 0/1 gate reconciliation
