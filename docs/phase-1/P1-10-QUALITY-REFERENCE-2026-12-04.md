# ROHI SYSTEM — P1-10 Quality Reference

| Field | Value |
| --- | --- |
| Work item | P1-10 (deliverable 4 of `P1-10-DOCUMENTATION-DEMO-AND-REVIEW-v0.1.md`) |
| Version | v0.1 |
| Date | 2026-12-04 |
| Recorded commit | `f56bd25` (`main`); local re-verification also at `f56bd25` |
| Status | Prepared 2026-12-04; pending partner review |

## CI workflow (committed and active)

`.github/workflows/ci.yml` — workflow name `CI`; triggers: every `pull_request` and every
`push` to `main`. A push to any other branch alone does **not** trigger CI. Single job
`quality` ("Quality baseline (Node 26.14.0, pnpm 12.26.0)") on `ubuntu-latest`, steps in
order:

1. Checkout
2. Install pnpm 12.26.0 (pnpm/action-setup@v4)
3. Install Node.js 26.14.0 (actions/setup-node@v5, version from `.nvmrc`, pnpm cache)
4. `pnpm install --frozen-lockfile`
5. `pnpm lint`
6. `pnpm format:check`
7. `pnpm typecheck`
8. `pnpm test`
9. `pnpm exec playwright install --with-deps chromium`
10. `pnpm test:e2e` (build + serve + browser smoke)

The workflow is **check-only**: no deployment, publishing, secrets, production data or
paid services, and no `continue-on-error` on any gate.

## CI evidence (recorded runs)

| Run | Commit | Date | Result |
| --- | --- | --- | --- |
| 47339257956 | `f56bd25` (main) | 2026-12-04 | Success — every check green |

URL: https://github.com/contactrohisystem-rgb/ROHI-SYSTEM-QR-CODE-/actions/runs/47339257956

Notes: one informational runner warning was printed ("Node.js 20 is deprecated, actions
targeting Node.js 20 being forced to run on Node.js 24") — a GitHub-hosted-runner notice
about action internals, not a project failure; tracked as defect-log item D-001. Runs
executed after 2026-12-04 (for example, the commits that delivered this documentation set)
must be read from the Actions history at their own run IDs; only executed runs may be cited.

## Local verification record (P1-10 preparation, 2026-12-04)

Environment: clean `git clone` of `main` at exactly
`f56bd2519aa5afe1bbe1b9ba7d2c08cefe775320`; Node.js v26.14.0 (official binary); pnpm
12.26.0. Executed results:

| Command | Result | Notes |
| --- | --- | --- |
| `pnpm install --frozen-lockfile` | exit 0 | 6.2 s; lockfile up to date, resolution skipped |
| `pnpm lint` | exit 0 | ESLint, no findings |
| `pnpm format:check` | exit 0 | all files conform |
| `pnpm typecheck` | exit 0 | `tsc --noEmit`, strict |
| `pnpm test` | exit 0 | 3/3 component tests passed |
| `pnpm build` | exit 0 | production build |
| `pnpm test:e2e` | exit 0 | 4/4 browser smoke runs passed (2 specs × 2 viewports, 3.1 s) |
| `pnpm check` | exit 0 | combined gate |
| `pnpm dev` | HTTP 200 | booted, served title "ROHI SYSTEM", stopped cleanly |
| `pnpm start` | exercised | via the Playwright webServer started by `pnpm test:e2e` |
| `pnpm vitest` (watch mode) | not executed | interactive watch mode; same runner as `pnpm test` |
| `pnpm format:write` | not executed | modifies files; local convenience only |

No retries were needed in this session. History note: the earlier P1-09 local verification
recorded one environment-only e2e retry (sandbox Chromium reinstall), documented in the
P1-09 reports; CI itself has never needed a retry.

## Browser and device matrix

Automated (Playwright, Chromium pinned by @playwright/test 1.65.2; local run used Chromium
Headless Shell 159.0.8154.6):

| Project | Viewport | Origin |
| --- | --- | --- |
| mobile-low-end | 360×800 | P0 low-end Android class, P1-01 device matrix |
| desktop | 1366×768 | P0 desktop class, P1-01 device matrix |

Configuration: `workers 1`, `retries 0`, 30 s test timeout, list reporter; webServer
`pnpm start` on http://localhost:3000 (120 s timeout).

Not automated: other browsers and the wider P1-01 device classes (manual review only until
later work items). Not coverable yet: role layouts and customer routes (not implemented).

## How to interpret CI failures

A red run is a real failure: the workflow has no `continue-on-error` and no skipped step.
Report only runs actually executed, with run IDs.

| Failing step | Meaning | First local equivalent |
| --- | --- | --- |
| Install (frozen-lockfile) | `package.json` and `pnpm-lock.yaml` disagree | run `pnpm install` locally, review the lockfile diff, commit manifest + lockfile together |
| Lint | ESLint rule violations | `pnpm lint` |
| Format check | files not Prettier-conformant | `pnpm format:write`, review the diff, commit |
| Type check | TypeScript strict errors | `pnpm typecheck` |
| Component tests | user-visible behaviour regression | `pnpm test` |
| Playwright install | runner/browser environment issue | `pnpm exec playwright install chromium` |
| Browser smoke (`test:e2e`) | build, production-server or smoke-expectation failure | `pnpm build && pnpm start`, then `pnpm exec playwright test` |

## Known limitations (quality scope)

- Automated accessibility checks (axe) and localisation coverage land with the
  component/shell work items.
- Playwright automates Chromium only.
- The application surface is a single root page; deeper flows are not yet automatable.
- Fonts pending the licensing decision (system stack active); final typography review is
  pending that decision.

## Pending acceptance items

1. **Red-light probe (intentional-failure run) — not executed.** Purpose: prove CI fails
   when the code fails (the "red" element of the green/red/green evidence chain; the green
   elements are recorded above). Procedure (owner decision required before execution):
   1. Create a temporary branch off `main`.
   2. Introduce one deliberate, obvious quality failure (for example, a single ESLint
      violation) in a commit message clearly marked "intentional failure probe — never
      merge".
   3. Open a pull request from that branch (a push to a non-main branch alone does not
      trigger CI; the workflow fires on `pull_request` and pushes to `main`).
   4. Observe the expected red run on the PR and record its run ID.
   5. Close the PR without merging and delete the branch.
   It is pending instead of executed because AGENTS.md requires explicit approval before
   deleting branches, and the agent will not take branch/PR lifecycle actions unilaterally.
   The probe must **never** run against `main`.
2. **PR #2 disposition.** Open PR #2 ("docs(p1-09): implementation report — tooling
   baseline verified; lockfile/CI commits blocked (owner action required)", head `33100f1`)
   predates the final reports that already live on `main` and is recorded as
   `mergeable_state: dirty`. Recommendation recorded for the owners: review, then close
   without merging.

## Related documents

`P1-09-QUALITY-TOOLING-AND-CI-BASELINE-v0.1.md` (specification),
`P1-09-FRONTEND-QUALITY-TOOLING-AND-VERIFICATION-STRATEGY-v0.1.md`, the P1-09
implementation report and final completion report, and the P1-10 defect log and demo script
(same date).
