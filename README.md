# ROHI SYSTEM — Restaurant Platform Frontend

ROHI SYSTEM is a configurable digital operations and customer-experience platform for
restaurants in Mozambique. This repository holds the restaurant-platform frontend foundation.

**All application data is synthetic.** This Phase 1 frontend foundation has no backend, no
database, no authentication, no payments and no POS integration. See `AGENTS.md` and the
Phase 1 specifications under `docs/phase-1/` for scope and governance.

This README documents the quality and reproducibility baseline introduced by work item
P1-09 (`docs/phase-1/P1-09-QUALITY-TOOLING-AND-CI-BASELINE-v0.1.md`) and is maintained by
work item P1-10 (`docs/phase-1/P1-10-DOCUMENTATION-DEMO-AND-REVIEW-v0.1.md`).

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

`pnpm-lock.yaml` is committed (169,978 bytes; owner commit `f56bd25`, 2026-12-04, together
with the CI workflow), so the full dependency graph is frozen and reproducible. Install with:

```
pnpm install --frozen-lockfile
```

The frozen install fails if `package.json` and `pnpm-lock.yaml` disagree. If dependencies
legitimately change, run `pnpm install` and commit the updated lockfile together with the
manifest change.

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

## CI (GitHub Actions) — active

The workflow is committed at `.github/workflows/ci.yml` (owner commit `f56bd25`,
2026-12-04) and runs on every pull request and every push to `main`. It installs the exact
pinned runtime (Node.js 26.14.0 read from `.nvmrc`; pnpm 12.26.0), installs dependencies
with `pnpm install --frozen-lockfile`, and runs lint, the format check, the type check,
component tests, and — after installing Playwright Chromium — the browser smoke suite
against a production build.

**Evidence (2026-12-04):** the first CI run (run `47339257956`, commit `f56bd25`) completed
successfully with every check green. One informational runner warning was recorded
("Node.js 20 is deprecated, actions targeting Node.js 20 being forced to run on
Node.js 24" — a GitHub-hosted-runner notice about action internals, not a project failure).
The check inventory, the failure-interpretation guide and the pending red-light probe item
are in `docs/phase-1/P1-10-QUALITY-REFERENCE-2026-12-04.md`.

The workflow is **check-only**: no deployment, publishing, secrets, production data or
paid services, and no `continue-on-error` on any gate.

## Test layers

- **Component tests** (`tests/component/`, Vitest + React Testing Library, jsdom): verify
  user-visible behaviour of the root page with accessible queries (headings, truthful
  status text).
- **Browser smoke tests** (`tests/e2e/`, Playwright): drive the production build in Chromium
  at the two P0 viewports from the P1-01 device matrix — low-end mobile 360×800 and desktop
  1366×768. These are shell smoke checks, not end-to-end business flows.

## Demo and partner review (P1-10)

- `docs/phase-1/P1-10-DEMO-SCRIPT-2026-12-04.md` — demo walkthrough (Part A demonstrable
  today; Part B pending the remaining Phase 1 implementation items)
- `docs/phase-1/P1-10-REVIEW-CHECKLIST-2026-12-04.md` — partner review checklist
- `docs/phase-1/P1-10-DEFECT-LOG-2026-12-04.md` — defect log
- `docs/phase-1/P1-10-PARTNER-REVIEW-RECORD-2026-12-04.md` — partner review record
  (pending; Phase 1 completion requires both partners' written approval)

## Known limitations

- The application surface is currently a single root page (`src/app/page.tsx`); role
  layouts, customer/staff route families and the mock-service boundary are later Phase 1
  work items (P1-05 to P1-08 implementation).
- The intentional-failure CI probe (red-light run) has not been executed; see the quality
  reference for the documented procedure and its pending-owner-decision status.
- Playwright automates Chromium only; the wider P1-01 device matrix is not automated yet.
- Automated accessibility checks (axe) and full localisation coverage are scheduled with
  the component and shell work items that introduce real components.
- Manrope / JetBrains Mono web fonts are not bundled pending the font-asset licensing
  decision (P1-01 section C rule 5); a system font stack is used meanwhile.

## Documentation

- `AGENTS.md` — repository instructions and phase gates
- `docs/ai/PROJECT-CONTEXT-PACK.md` — self-contained project context
- `docs/phase-1/` — Phase 1 specifications and decision records, including the P1-09
  specification, implementation report and final completion report, and the P1-10
  specification (`P1-10-DOCUMENTATION-DEMO-AND-REVIEW-v0.1.md`) with its documentation set
  (2026-12-04): architecture note, design-system reference, quality reference, demo
  script, review checklist, defect log and partner review record
- `docs/phase-0/` — Phase 0 closure records and the Phase 0/1 gate reconciliation
