# P1-09 — Frontend Quality Tooling and Verification Strategy

| Field | Value |
|---|---|
| Version | v0.1 — DRAFT FOR BOTH PARTNERS' REVIEW |
| Prepared | 2026-12-04 |
| Phase | Phase 1 — Frontend Foundation |
| Depends on | P1-01 through P1-08; especially P1-01 version baseline, P1-02 structure, P1-03 accessibility targets, P1-04 component test gate and P1-08 UI state contracts |
| Status | Planning proposal only; no implementation authorized |

## 1. Purpose
Define the minimum reproducible quality checks for the Phase 1 frontend foundation: lint, formatting, TypeScript type-checking, component tests, accessibility checks and browser smoke tests. This is a tool-selection and acceptance plan, not permission to install packages, create configuration files or change CI.

## 2. Governing constraints
- P1-01 is the authority for the approved runtime, package manager, exact versions and device/browser matrix. Its decision sheet and approval record must agree before implementation.
- P1-02 is authoritative for app structure, TypeScript strictness and test-folder conventions.
- P1-03 is authoritative for responsive, accessibility and brand requirements.
- P1-04 defines the minimum per-component acceptance and accessibility evidence.
- P1-08 defines UI state behavior and truthful status requirements.
- Exact Node.js runtime and dependency versions must be pinned; commit the package-manager lockfile and use frozen-lockfile installs in repeatable environments.
- No backend, database, API, live payments, POS integration or Phase 2 business modules.

## 3. Proposed minimum toolchain

| Concern | Proposed approach | Notes / gate |
|---|---|---|
| Formatting | Prettier | One documented canonical command; CI check mode, no silent formatting in CI |
| Linting | ESLint with the compatible Next.js and TypeScript rules | Resolve framework/tool compatibility before pinning versions |
| Type checking | TypeScript compiler with strict settings; no emit | Must catch errors independently of lint |
| Component tests | Vitest + React Testing Library + user-event | Focus on user-visible behavior and accessibility semantics, not implementation details |
| Accessibility automation | axe-based checks integrated with component or browser tests | Automated scans supplement, never replace, manual keyboard and assistive-technology checks |
| Browser smoke tests | Playwright | Small set of critical route/shell journeys across agreed viewports; no broad end-to-end business workflow in Phase 1 |

These are proposed choices, not approved installed dependencies. Re-check current compatibility and security advisories at implementation authorization time. Do not add a tool merely because it is listed here if the repository or approved stack already provides an adequate capability.

## 4. Required package scripts (proposed)

Final script names must be confirmed against the chosen package manager and toolchain. Proposed command contract:

| Script purpose | Expected behavior |
|---|---|
| lint | Run ESLint; fail on errors |
| format:check | Verify formatting without modifying files |
| format:write | Apply formatting locally |
| typecheck | Run TypeScript compiler with no emit |
| test | Run component/unit test suite once in CI mode |
| test:watch | Run component tests in watch mode for local development |
| test:e2e | Run the agreed Playwright smoke suite |
| test:a11y | Run the agreed automated accessibility subset, or document its integration into test/e2e |
| check | Run the required deterministic static checks and component tests in a documented order |

Do not make a single check command hide or swallow failures from earlier commands. Document whether browser tests run separately because they require browser binaries or additional setup.

## 5. Minimum test coverage

### 5.1 Component tests
- Tier 1 P1-04 primitives: rendering, accessible name/role/state, keyboard operation, visible focus, disabled/loading behavior and relevant validation associations.
- P1-08 patterns: loading, empty, error, poor-connection/offline, confirmation and not-found states; Portuguese default and English variants.
- Test user-observable behavior and avoid brittle snapshots as the sole evidence.

### 5.2 Route and shell smoke tests
- Customer route /r/rohi-demo renders the customer shell and synthetic restaurant context.
- Manager, waiter and kitchen demo routes render their corresponding presentation layouts.
- Unknown restaurant slug renders localized not-found; mock-service failure renders safe error; no silent cross-restaurant fallback.
- Staff role route selection is presentation-only and must not be described as authentication or authorization.
- Responsive smoke checks cover the approved P0 viewport classes and confirm no essential shell navigation/content overlap or horizontal overflow.

### 5.3 Accessibility verification
- Automated axe-based checks for representative primitive and shell states.
- Manual keyboard-only walkthrough for primary navigation and essential controls.
- Spot-check screen-reader labels and announcements for loading, error and confirmation states.
- Verify reduced-motion behavior and focus visibility.
- Record the actual browser/device and versions used; do not claim physical-device coverage when only emulation was used.

## 6. CI and reproducibility requirements
- CI must use the exact Node.js runtime pinned in the repository and the exact package-manager version.
- Install dependencies using the committed lockfile and frozen-lockfile mode.
- Run lint, format:check, typecheck and component tests on every pull request.
- Run the browser smoke suite on pull requests when the CI environment can reliably provision the approved browser; otherwise make the limitation explicit and provide a documented required pre-merge run. The partners must decide whether browser smoke is a required CI check or a required reviewer-run check.
- CI must fail on any required check failure; no continue-on-error for required gates.
- Do not add deployment, release publishing, secrets or production environment workflows in P1-09.
- Keep CI configuration minimal; no paid runner or service without approval.

## 7. Acceptance criteria
1. Every required check has one documented command and a clear pass/fail result.
2. Exact runtime, package manager, direct dependency versions and lockfile are pinned consistently with the approved P1-01 record.
3. Lint, format check, type check and component tests run deterministically from a clean checkout.
4. Component test coverage meets the P1-04 minimum test gate for the primitives actually included in the foundation.
5. P1-08 UI states have representative tests for semantics, localization and truthful status.
6. Browser smoke coverage verifies customer and staff route families, unknown-slug/error handling and responsive shell basics.
7. Automated accessibility checks are included, with manual checks explicitly documented.
8. CI executes required checks without swallowing failures and uses pinned runtime/package manager versions.
9. README documents prerequisites, exact setup, commands, test layers, browser requirements and known limitations.
10. No backend, business module, real transaction, paid service or production deployment is introduced.

## 8. Explicit exclusions
- Backend/API/database tests or infrastructure.
- Real customer ordering, live payments, POS or delivery workflows.
- Load, penetration, security certification or formal WCAG audit; these belong to later hardening.
- Visual-regression service or paid testing platform unless separately justified and approved.
- Full cross-browser matrix automation beyond the agreed Phase 1 baseline.
- CI deployment, release publishing or production secrets.

## 9. Decisions required from partners
1. Approve or amend the proposed toolchain, subject to P1-01 and current compatibility checks.
2. Confirm whether Playwright smoke tests are required in CI or may be a documented reviewer-run pre-merge gate if CI browser provisioning is unreliable.
3. Confirm minimum required viewport/browser smoke coverage for Phase 1.
4. Confirm who reviews test evidence and records any accepted exceptions.

## 10. Project-level authorization gate
Approval of P1-09 closes this planning item only. It does not independently authorize tool installation or CI changes. Before implementation, reconcile and consistently record Phase 0 closure, P1-01 approval status, approval of the complete Phase 1 scope and the partners' explicit written implementation authorization.

## 11. Review instructions
Both partners should review this v0.1 proposal and reply APPROVE, AMEND or DEFER. Requested changes must be incorporated before approval.

**Current status: P1-09 v0.1 awaiting partner review; no implementation authorized.**