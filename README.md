# ROHI SYSTEM — Restaurant Platform Frontend

ROHI SYSTEM is a configurable digital operations and customer-experience platform for
restaurants in Mozambique. This repository holds the restaurant-platform frontend foundation.

**All application data is synthetic.** This Phase 1 frontend foundation has no backend, no
database, no authentication, no payments and no POS integration. See `AGENTS.md` and the
Phase 1 specifications under `docs/phase-1/` for scope and governance.

This README documents the Phase 1 frontend foundation and the quality/reproducibility baseline introduced by P1-09. The implementation status and evidence are tracked in `docs/phase-1/P1-02-TO-P1-08-IMPLEMENTATION-REPORT-2026-12-04.md`.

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
| Browser smoke tests     | `pnpm test:e2e`     | production build (`next build`), `next start`, then Playwright Chromium at four P1-01 viewports |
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

**Evidence (2026-12-04):**
- Baseline CI: [run 47339257956](https://github.com/contactrohisystem-rgb/ROHI-SYSTEM-QR-CODE-/actions/runs/47339257956) — all checks green on `main`.
- Phase 1 PR: [run 47400173100](https://github.com/contactrohisystem-rgb/ROHI-SYSTEM-QR-CODE-/actions/runs/47400173100) — all checks green; 36/36 Playwright tests across four viewports.
- Controlled red probe: [run 47400554587](https://github.com/contactrohisystem-rgb/ROHI-SYSTEM-QR-CODE-/actions/runs/47400554587) — expected component-test failure from a temporary deliberate assertion; probe was removed on the same branch.
- Recovery: [run 47400703689](https://github.com/contactrohisystem-rgb/ROHI-SYSTEM-QR-CODE-/actions/runs/47400703689) — all checks green; 36/36 Playwright tests.
The full evidence and limitations are recorded in `docs/phase-1/P1-10-QUALITY-REFERENCE-2026-12-04.md`.

The workflow is **check-only**: no deployment, publishing, secrets, production data or
paid services, and no `continue-on-error` on any gate.

## Test layers

- **Component tests** (`tests/component/`, Vitest + React Testing Library, jsdom): verify
  user-visible behaviour of the root page with accessible queries (headings, truthful
  status text).
- **Browser smoke tests** (`tests/e2e/`, Playwright): drive the production build in Chromium
  at four P1-01 viewports — 360×800, 390×844, 768×1024 and 1366×768. These are shell smoke
  checks, not end-to-end business flows.

## Demo and partner review (P1-10)

- `docs/phase-1/P1-10-DEMO-SCRIPT-2026-12-04.md` — demo walkthrough for the completed frontend foundation (business operations remain out of scope)
- `docs/phase-1/P1-10-REVIEW-CHECKLIST-2026-12-04.md` — partner review checklist
- `docs/phase-1/P1-10-DEFECT-LOG-2026-12-04.md` — defect log
- `docs/phase-1/P1-10-PARTNER-REVIEW-RECORD-2026-12-04.md` — joint owner acceptance record (both partners approved Phase 1 on 2026-12-04)

## Current frontend foundation

- `/` — Phase 1 overview and links to the four prototype surfaces.
- `/r/rohi-demo` — customer-facing shell with synthetic restaurant context.
- `/app/rohi-demo/manager`, `/waiter`, `/kitchen` — shared staff shell with role-specific navigation placeholders.
- Restaurant context is resolved through `src/mocks/services/`; the route slug is a demo identifier, never an authorization boundary.
- Loading/empty/error/offline/confirmation/not-found patterns are reusable presentation components. The home page demonstrates selected states.
- Tier 1 primitives include buttons, labelled text/select/textarea/checkbox fields, cards, status badges, inline alerts and reusable state panels.

## Known limitations

- All content is synthetic. No backend, database, API, authentication, authorization, persistence, real-time connection, ordering, menu management, payments, POS, delivery dispatch or production tenant isolation exists.
- Staff navigation entries are deliberately disabled placeholders; the role segment selects presentation only and grants no access rights.
- The customer route is a shell preview only; it does not display a live menu, basket or submit an order.
- Playwright automates Chromium at 360×800, 390×844, 768×1024 and 1366×768. Other browsers and assistive-technology review remain manual.
- No axe dependency was added because no accessibility package was approved for installation. Semantic markup and component tests are included, but manual assistive-technology review remains necessary.
- Typography matches the official ROHI website: Manrope for primary UI and JetBrains Mono for technical/data text, loaded from the same Google Fonts stylesheet; system fallbacks preserve readability if the service is unavailable.
- The controlled CI failure/recovery probe is complete; both project owners approved Phase 1 on 2026-12-04. Post-merge main CI run 47401807901 is green.

## Documentation

- `AGENTS.md` — repository instructions and phase gates
- `docs/ai/PROJECT-CONTEXT-PACK.md` — self-contained project context
- `docs/phase-1/` — Phase 1 specifications and decision records, including the P1-09
  specification, implementation report and final completion report, and the P1-10
  specification (`P1-10-DOCUMENTATION-DEMO-AND-REVIEW-v0.1.md`) with its documentation set
  (2026-12-04): architecture note, design-system reference, quality reference, demo
  script, review checklist, defect log and partner review record
- `docs/phase-0/` — Phase 0 closure records and the Phase 0/1 gate reconciliation


## Official ROHI typography

This application follows the typography used by the official ROHI SYSTEM website (`contactrohisystem-rgb/ROHI-SYSTEM`): **Manrope** for the primary interface, headings and body copy, and **JetBrains Mono** for technical and data-oriented text. It loads the same Google Fonts families and weights as the website. The CSS retains local system fallbacks for resilience. Client-branded software may use the client's approved typography.

## Phase 1 acceptance

Both project owners confirmed satisfaction with the delivered Phase 1 work and approved completion on 2026-12-04. See `docs/phase-1/P1-10-PARTNER-REVIEW-RECORD-2026-12-04.md`. Manual assistive-technology and non-Chromium browser testing remain follow-up quality items, not claims of completed testing.
