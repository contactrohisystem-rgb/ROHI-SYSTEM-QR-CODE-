# ROHI SYSTEM — Restaurant Platform Frontend

ROHI SYSTEM is a configurable digital operations and customer-experience platform for
restaurants in Mozambique. This repository holds the restaurant-platform frontend foundation.

**All application data is synthetic.** This Phase 1 frontend foundation has no backend, no
database, no authentication, no payments and no POS integration. See `AGENTS.md` and the
Phase 1 specifications under `docs/phase-1/` for scope and governance.

This README documents the quality and reproducibility baseline introduced by work item
P1-09 (`docs/phase-1/P1-09-QUALITY-TOOLING-AND-CI-BASELINE-v0.1.md`).

## Prerequisites

| Tool    | Exact version        | Where pinned                               | Install                                                                                                    |
| ------- | -------------------- | ------------------------------------------ | ---------------------------------------------------------------------------------------------------------- |
| Node.js | 26.14.0 (Active LTS) | `.nvmrc`, `package.json` engines           | [nodejs.org](https://nodejs.org/en/download) or `nvm install 26.14.0 && nvm use 26.14.0`                   |
| pnpm    | 12.26.0              | `package.json` packageManager, CI workflow | `corepack enable && corepack prepare pnpm@12.26.0 --activate` (or [pnpm.io](https://pnpm.io/installation)) |

Verify before installing dependencies:

```
node -v    # v26.14.0
pnpm -v    # 12.26.0
```

## Setup (clean checkout)

```
pnpm install --frozen-lockfile
```

The committed `pnpm-lock.yaml` guarantees a deterministic install of the exact pinned
dependency versions recorded in `package.json` (no floating ranges anywhere).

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

## CI (GitHub Actions)

`.github/workflows/ci.yml` runs on every pull request and every push to `main`. It uses the
exact pinned runtime (Node.js 26.14.0 read from `.nvmrc`; pnpm 12.26.0), installs with
`pnpm install --frozen-lockfile`, and runs the same checks as local development: lint, format
check, type check, component tests, and the Playwright browser smoke suite against Chromium.

CI is **check-only**: no deployment, publishing, secrets, production data or paid services,
and no `continue-on-error` on any gate.

## Test layers

- **Component tests** (`tests/component/`, Vitest + React Testing Library, jsdom): verify
  user-visible behaviour of the root page with accessible queries (headings, truthful
  status text).
- **Browser smoke tests** (`tests/e2e/`, Playwright): drive the production build in Chromium
  at the two P0 viewports from the P1-01 device matrix — low-end mobile 360×800 and desktop
  1366×768. These are shell smoke checks, not end-to-end business flows.

## Known limitations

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
  `P1-09-QUALITY-TOOLING-AND-CI-BASELINE-v0.1.md` (this baseline's specification) and
  `P1-10-DOCUMENTATION-DEMO-AND-REVIEW-v0.1.md` (next work item)
- `docs/phase-0/` — Phase 0 closure records and the Phase 0/1 gate reconciliation
