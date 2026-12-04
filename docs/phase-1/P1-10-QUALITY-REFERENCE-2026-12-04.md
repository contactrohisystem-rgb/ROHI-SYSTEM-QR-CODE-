# ROHI SYSTEM — P1-10 Quality Reference

| Field | Value |
| --- | --- |
| Work item | P1-10 — documentation, demo and partner review |
| Version | v0.2 — Phase 1 implementation evidence |
| Date | 2026-12-04 |
| Working branch | `phase-1-foundation-completion` |
| Pull request | [#3 — Phase 1 frontend foundation](https://github.com/contactrohisystem-rgb/ROHI-SYSTEM-QR-CODE-/pull/3) |
| Status | Technical CI evidence recorded; partner review pending |

## CI workflow

`.github/workflows/ci.yml` is committed on `main` and triggers on every pull request and every push to `main`. It uses Node.js 26.14.0 and pnpm 12.26.0, runs a frozen-lockfile install, lint, Prettier check, TypeScript check, component tests, installs Playwright Chromium, then builds and runs the production browser suite.

The workflow is check-only: no deployment, publishing, secrets, production data or paid services. No check uses `continue-on-error`.

## CI evidence — actual runs

| Purpose | Run | Commit | Result |
| --- | --- | --- | --- |
| P1-09 baseline on main | [47339257956](https://github.com/contactrohisystem-rgb/ROHI-SYSTEM-QR-CODE-/actions/runs/47339257956) | `f56bd25` | Green — all checks passed |
| Phase 1 implementation | [47400173100](https://github.com/contactrohisystem-rgb/ROHI-SYSTEM-QR-CODE-/actions/runs/47400173100) | `9081f5b` | Green — install, lint, format, typecheck, component tests, production build and 36/36 browser tests |
| Controlled red probe | [47400554587](https://github.com/contactrohisystem-rgb/ROHI-SYSTEM-QR-CODE-/actions/runs/47400554587) | `710a7ed` | Expected red — the temporary deliberate component assertion failed; the component-test gate stopped CI |
| Recovery after probe removal | [47400703689](https://github.com/contactrohisystem-rgb/ROHI-SYSTEM-QR-CODE-/actions/runs/47400703689) | `7b639e3` | Green — all checks passed and 36/36 browser tests passed |

The red probe was executed on the existing pull-request branch only. The temporary test file was removed in the recovery commit. `main` was not modified by the probe. No additional task branch was created.

## Automated component and browser coverage

Component suite: 8 tests across two test files, using Vitest, React Testing Library and jsdom.

Playwright: 9 scenarios run against four Chromium projects (36 total):
- 360×800 — low-end mobile
- 390×844 — standard mobile
- 768×1024 — tablet
- 1366×768 — desktop

Scenarios cover Portuguese default copy, English copy and document language, manager/waiter/kitchen role shells, customer shell, deterministic mock-service error, unknown restaurant slug, responsive navigation presentation and horizontal-overflow checks across the home/customer/manager routes.

## How to interpret CI failures

A red run is a real failure. The deliberate probe demonstrates that a failing component test stops the pipeline before browser tests. The recovery run demonstrates the pipeline returns green after the temporary failing test is removed.

| Failing step | Meaning | First local equivalent |
| --- | --- | --- |
| Frozen install | manifest and lockfile disagree | `pnpm install --frozen-lockfile` |
| Lint | ESLint violations | `pnpm lint` |
| Format | files are not Prettier-conformant | `pnpm format:write`, review the diff |
| Type check | strict TypeScript errors | `pnpm typecheck` |
| Component tests | component behavior regression | `pnpm test` |
| Playwright install | runner/browser environment issue | `pnpm exec playwright install chromium` |
| Browser smoke | build, production-server or browser expectation failure | `pnpm test:e2e` |

## Known limitations

- Playwright covers Chromium only; Firefox, WebKit and real-device/browser testing remain manual.
- Automated axe checks were not added; no accessibility dependency was authorized. Semantic markup, keyboard focus styling and component tests exist, but manual keyboard and assistive-technology review remains outstanding.
- Manrope and JetBrains Mono are not bundled pending the font-asset licensing decision; the approved system fallback stack is active.
- All application data is synthetic. No backend, database, authentication, authorization, persistence, real order processing, payments, POS, delivery dispatch or production tenant isolation exists.
- Role routes select presentation only. Disabled navigation entries are not working business modules.
- The customer route is a shell preview only; it does not display a live menu, basket or submit an order.

## Remaining acceptance

1. Both partners must review the actual Phase 1 demo and record findings and written Phase 1 completion decisions in the partner review record.
2. Complete manual keyboard, zoom/reflow and assistive-technology review.
3. Resolve the font licensing decision before bundling Manrope or JetBrains Mono.
4. Close the obsolete PR #2 without merging and remove stale task branches after preserving their audit history; keep only the single current working branch during implementation.

Phase 2 remains blocked until partner review, blocking findings and written Phase 1 completion approval are recorded.
