# ROHI SYSTEM — P1-10 Architecture Reference

| Field | Value |
|---|---|
| Version | v0.1 |
| Date | 2026-12-04 |
| Status | Prepared by the authorized P1-10 documentation pass |
| Documents | The frontend as actually implemented on `main` @ `f56bd2519aa5afe1bbe1b9ba7d2c08cefe775320` |
| Depends on | P1-02, P1-05, P1-06, P1-07, P1-08 (planning specifications); P1-09 implementation records |

## 1. Purpose

This note documents the **actual implemented frontend architecture** so a partner
unfamiliar with the codebase can understand what exists today. Where Phase 1
planning specifications describe structures that are **not yet implemented**,
that is stated explicitly and the governing specification is referenced.
Nothing in this document invents or promises unimplemented architecture.

At the time of writing, the implemented application surface is a **single
root page** (the P1-09 quality-tooling baseline's minimal app seed). The
shell, role layouts, restaurant-scoped routes, mock-service boundary and
reusable UI states specified by P1-05 through P1-08 are **planning
specifications, not implemented code**.

## 2. Implemented repository layout

The repository contains **60 tracked files** at `main` @ `f56bd25`. The
application, tooling and test files (22 files):

```text
/
├── .editorconfig                  # UTF-8, LF, 2-space indent; markdown trailing spaces preserved
├── .github/workflows/ci.yml      # check-only CI workflow (owner-committed at f56bd25)
├── .gitignore
├── .nvmrc                        # 26.14.0
├── .prettierignore                # excludes docs/, pnpm-lock.yaml, build/test output
├── .prettierrc.json               # printWidth: 100
├── AGENTS.md / README.md
├── eslint.config.mjs              # flat config, eslint-config-next/core-web-vitals
├── next.config.ts                 # empty NextConfig (framework defaults)
├── package.json                   # scripts, engines, packageManager, exact dependency pins
├── playwright.config.ts           # 2 viewport projects, webServer: pnpm start
├── pnpm-lock.yaml                 # 169,978 bytes, 5,090 lines (owner-committed at f56bd25)
├── pnpm-workspace.yaml           # minimumReleaseAgeExclude: prettier@3.10.2
├── tsconfig.json                  # strict, noEmit, paths @/* -> ./src/*
├── vitest.config.ts               # jsdom environment, setupFiles tests/setup.ts
├── src/app/globals.css            # ROHI brand tokens as CSS custom properties + base styles
├── src/app/layout.tsx             # root layout (html lang="pt", metadata, viewport)
├── src/app/page.tsx               # the single home page
├── tests/setup.ts                 # React Testing Library cleanup hook
├── tests/component/home-page.test.tsx   # 3 component tests
└── tests/e2e/home.spec.ts         # 2 browser smoke specs (x 2 viewport projects)
```

The remaining 38 tracked files are documentation under `docs/` (2 × `docs/ai/`,
2 × `docs/architecture/`, 4 × `docs/phase-0/`, 26 × `docs/phase-1/`, 4 ×
`docs/ux/` including two SVG assets).

The directories proposed by P1-02 (`public/assets/`, `src/components/ui/`,
`src/components/shared/`, `src/features/`, `src/config/`, `src/lib/`,
`src/mocks/fixtures/`, `src/mocks/services/`, `src/types/`, `src/i18n/`,
`src/styles/`) **do not exist yet**; they are created only when the work that
needs them is authorized and implemented.

## 3. Application entry points

- `src/app/layout.tsx` — the root layout of the Next.js App Router. It renders
  `<html lang="pt">` (Portuguese default), imports `globals.css`, sets the
  document title `ROHI SYSTEM` and a Portuguese metadata description, and a
  standard mobile viewport (`width=device-width, initialScale=1`).
- `src/app/page.tsx` — the only page. A React Server Component (no `"use
  client"` directive anywhere in the codebase) rendering `<main>` with three
  elements: the phase badge `Fase 1 — fundação do frontend`, the `h1`
  `ROHI SYSTEM`, and a summary paragraph stating in Portuguese that the
  demonstration uses synthetic data and has no backend, payments or POS
  integration in this phase.
- `package.json` scripts are the operational entry points: `dev` (`next
  dev`), `build` (`next build`), `start` (`next start`), plus the quality
  scripts documented in the README.

The production build emits two static routes: `/` and `/_not-found`. There
are **no dynamic routes, no route handlers (`route.ts`), no middleware, no
server actions and no API surface** in the implemented codebase.

## 4. Route groups and role-oriented layouts — NOT implemented

Implemented routing is a single root route `/`. The following families are
specified but not implemented:

| Route family | Governing specification | Status |
|---|---|---|
| Customer: `/r/[restaurantSlug]` | P1-02 §3, P1-07 §3 | Not implemented |
| Staff: `/app/[restaurantSlug]/manager` | P1-02 §3, P1-06 §4.1, P1-07 §3 | Not implemented |
| Staff: `/app/[restaurantSlug]/waiter` | P1-02 §3, P1-06 §4.2, P1-07 §3 | Not implemented |
| Staff: `/app/[restaurantSlug]/kitchen` | P1-02 §3, P1-06 §4.3, P1-07 §3 | Not implemented |
| Route groups `(customer)` / `(workspace)` | P1-02 §2 | Not implemented |

Per P1-05/P1-06/P1-07: `restaurantSlug` is planned as a human-readable demo
identifier, never a security boundary; role segments select presentation
layouts only. None of this exists in code yet.

## 5. Restaurant-scoped demo context — NOT implemented

The typed synthetic context model specified by P1-07 §4
(`RestaurantSummary`, `BranchSummary`, `RestaurantContext` with
`defaultLocale`, `currency: "MZN"`, `status: "demo"`) does not exist in the
codebase. The only "context" today is the static Portuguese copy on the home
page, which truthfully discloses that the demonstration is synthetic.

## 6. Mock-service boundary — NOT implemented

P1-02 §7 and P1-07 §5 specify the planned pattern: UI components never
import fixture arrays directly; route/layout composition obtains mock data
through a typed service contract (e.g. `RestaurantContextService`), with
fixtures under `src/mocks/fixtures/` and mock implementations under
`src/mocks/services/`. None of these directories or contracts exist yet.
There are **no network calls, no persistence, no API routes and no database
access** anywhere in the implemented frontend.

## 7. Synthetic data and fixtures policy

- Implemented: the home page carries the synthetic-data disclosure ("dados
  sintéticos — sem backend, pagamentos ou integração POS nesta fase"), and
  component test 3 asserts that this truthful statement is rendered.
- Not implemented: synthetic fixture files (no `src/mocks/fixtures/`
  directory exists). The Phase 0 closure package (§E) and P1-07 define the
  planned customer/manager/waiter/kitchen screens and minimal fixtures; they
  are referenced by the P1-10 demo script as **specified-only** content.
- Policy (standing, from AGENTS.md and the Phase 1 scope): all demonstration
  data is synthetic; no real restaurant, customer or payment data.

## 8. Styling and design tokens (implemented)

`src/app/globals.css` defines, in `:root`, eleven ROHI brand color tokens as
CSS custom properties (`--color-deep-navy`, `--color-navy-soft`,
`--color-electric-teal`, `--color-teal-soft`, `--color-ink`,
`--color-ink-soft`, `--color-cloud`, `--color-white`, `--color-border`,
`--color-dark-background`, `--color-dark-card`) and two font-family
placeholders (`--font-sans`, `--font-mono`) using system font stacks while
the Manrope / JetBrains Mono licensing decision (P1-01 §C rule 5) is
pending. `html { color-scheme: light }` — only the light theme is active;
the dark-theme tokens are defined but unused. Layout: `main` is a centered
column capped at `max-width: 480px` with 24/16 px padding. See the
P1-10 design-system reference for the full token table and rules.

## 9. Test architecture (implemented)

- **Component tests** — Vitest with a jsdom environment
  (`vitest.config.ts`), React Testing Library, and a setup file that
  registers `cleanup()` after each test. 3 tests assert the home page's
  heading, Portuguese phase status, and synthetic-data disclosure via
  accessible queries.
- **Browser smoke tests** — Playwright with two projects mirroring the P1-01
  P0 device matrix: `mobile-low-end` (360×800) and `desktop` (1366×768);
  single worker, no retries, 30 s test timeout; `webServer` launches
  `pnpm start` (production server) on localhost:3000. Two specs (title/lang
  `pt` + heading visible; no horizontal overflow) run per viewport — 4 test
  executions total. These are shell smoke checks, not business-flow tests.

## 10. Tooling and CI (implemented)

- Runtime pins: Node.js 26.14.0 (`.nvmrc`, `package.json` engines), pnpm
  12.26.0 (`packageManager`), exact direct dependency pins (see the P1-10
  quality reference).
- Local scripts: `lint` (ESLint flat config), `format:check`/`format:write`
  (Prettier, `docs/` and the lockfile excluded from formatting),
  `typecheck` (`tsc --noEmit`, strict), `test` (Vitest), `build` (next
  build), `test:e2e` (build + Playwright), `check` (lint → format →
  typecheck → test chained with `&&`).
- CI: `.github/workflows/ci.yml` (owner-committed at `f56bd25`) runs the
  same checks on GitHub-hosted `ubuntu-latest` with the same pinned
  runtime. First run 47339257956 completed with conclusion `success` — see
  the P1-10 quality reference for the verified evidence.

## 11. Implemented vs specified — summary

| Area | Implemented on `main` @ `f56bd25` | Specified, not implemented |
|---|---|---|
| Routing | Root `/` page only | Customer + staff route families (P1-02/P1-07) |
| Layouts | Root layout, `lang="pt"` | Responsive staff shell, customer shell (P1-05) |
| Role surfaces | None | Manager / waiter / kitchen layouts + navigation (P1-06) |
| Demo context | Static truthful copy | Typed restaurant/branch fixtures + service (P1-07) |
| Mock service | None | Typed mock-service boundary (P1-02 §7) |
| UI states | None | Loading/empty/error/offline/confirmation patterns (P1-08) |
| Components | Semantic HTML in one page | Accessible primitive inventory (P1-04) |
| Tokens | 11 brand colors + font placeholders in `globals.css` | Semantic token layer, dark theme, Dark muted token (P1-03) |
| i18n | Hardcoded Portuguese strings | pt default + en support via i18n structure (P1-02 §2) |
| Tests | 3 component tests, 2 e2e specs × 2 viewports | Axe accessibility checks, wider matrix (P1-01 §D) |
| CI | Check-only workflow, first green run verified | Deliberate red-probe evidence (P1-09 acceptance, outstanding) |

## 12. Current application limitations

1. The user-facing surface is one static page; there is no interactivity, no
   forms, no navigation and no role screens.
2. Portuguese text is hardcoded; no localization infrastructure exists, so
   English support (a planning requirement) is not yet available.
3. Web fonts (Manrope / JetBrains Mono) are not bundled pending the
   font-asset licensing decision; system font stacks are used.
4. Only the light theme is active.
5. Browser automation covers Chromium at the two P0 viewports only.
6. The deliberate CI red-probe acceptance item of P1-09 remains outstanding
   (see the P1-10 quality reference).

## 13. Maintenance note

This reference describes the repository state at the time of writing
(`main` @ `f56bd25` plus the P1-10 documentation branch). Later work items
will change the implemented surface; read this file together with the
current-gate statement in `AGENTS.md` and `docs/ai/PROJECT-CONTEXT-PACK.md`.
