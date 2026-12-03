# ROHI SYSTEM — P1-09 Implementation Report and Status

| Field | Value |
| --- | --- |
| Date | 2026-12-04 |
| Work item | P1-09 — Quality tooling and CI baseline |
| Implementation agent | Z.ai (GLM) — implementation authorized per `docs/phase-0/PHASE-0-AND-PHASE-1-GATE-RECONCILIATION-2026-12-04.md` |
| Repository / branch | `contactrohisystem-rgb/ROHI-SYSTEM-QR-CODE-` — `main` |
| Overall status | **PARTIALLY COMPLETE — tooling baseline committed and fully verified locally; lockfile and CI-workflow commits blocked on two documented items requiring owner action (section 6)** |

## 1. Status summary

- The P1-09 quality tooling baseline (19 files: configs, minimal app seed, tests, README) is committed on `main` (commit `ae34ef7`) and fully verified locally, including a deterministic clean-checkout frozen-lockfile install.
- The two remaining P1-09 deliverables — the committed `pnpm-lock.yaml` and the `.github/workflows/ci.yml` CI workflow (plus the CI evidence chain) — are **not yet on `main`** because of two mechanical blockers documented in section 6.
- No repository settings, visibility, branch protection, or any repository configuration was changed by the agent at any point.

## 2. What is committed on `main`

Commit `ae34ef7` — 19 files (the complete tooling baseline):

`.editorconfig`, `.gitignore`, `.nvmrc` (26.14.0), `.prettierrc.json`, `.prettierignore`,
`README.md` (prerequisites, setup, and every verification command), `eslint.config.mjs`,
`next.config.ts`, `package.json` (scripts, engines, packageManager, exact version pins),
`playwright.config.ts` (two P0 viewports: 360×800 and 1366×768), `pnpm-workspace.yaml`
(pnpm 12 supply-chain exclusion auto-recorded by pnpm 12.26.0), `src/app/globals.css`
(approved ROHI brand tokens), `src/app/layout.tsx` (Portuguese default), `src/app/page.tsx`
(synthetic-data-only declaration), `tests/setup.ts`, `tests/component/home-page.test.tsx`
(3 tests), `tests/e2e/home.spec.ts` (2 specs), `tsconfig.json` (strict),
`vitest.config.ts`.

Incident record (full transparency): commits `ee08712` + `3350dab` — an interrupted
tool transfer briefly committed a truncated lockfile fragment (`PLACEHOLDER-TRUNCATED-1`)
which was removed in the immediately following commit. Root cause and prevention are
documented in section 6 (blocker B2).

## 3. Exact dependency versions (all verified against the npm registry on 2026-12-04)

| Tool | Pinned version | Selection note |
| --- | --- | --- |
| Node.js | 26.14.0 | `.nvmrc` + `package.json` engines; Active LTS |
| pnpm | 12.26.0 | `packageManager` field; pnpm/action-setup pins the same in CI |
| next | 16.5.0 | latest stable |
| react / react-dom | 19.3.1 | latest stable |
| typescript | 6.0.3 | 7.0.2 exists but exceeds eslint-config-next peer range `>=4.8.4 <6.1.0` |
| eslint | 9.39.5 | 10.16.0 conflicts with plugins bundled in eslint-config-next@16.5.0 (peer `^9`); see note below |
| eslint-config-next | 16.5.0 | matches next 16.5.0 |
| prettier | 3.10.2 | |
| vitest | 5.1.2 | |
| jsdom | 31.0.1 | |
| @testing-library/react | 16.3.3 | |
| @testing-library/dom | 10.4.2 | |
| @testing-library/jest-dom | 8.0.0 | |
| @playwright/test | 1.65.2 | |
| @types/node | 26.6.11 | |
| @types/react | 19.3.3 | |
| @types/react-dom | 19.3.0 | |

Selection notes:

- ESLint is pinned to the 9.39.5 maintenance line because `eslint-config-next@16.5.0`'s
  plugin dependencies (`eslint-plugin-import@2.32.0`, `eslint-plugin-jsx-a11y@6.10.2`,
  `eslint-plugin-react@7.37.5`) declare peer ranges ending at `^9`; ESLint 10.16.0
  produced unmet-peer conflicts (`pnpm peers check` evidence recorded during
  implementation). The registry flags 9.39.5 as deprecated (end-of-support notice) —
  the ESLint 10 upgrade is deferred until eslint-config-next supports it.
- TypeScript 6.0.3 is the newest version inside the eslint-config-next peer range.

## 4. Local verification actually executed (all green)

Environment: Node.js v26.14.0, pnpm 12.26.0, Linux sandbox, repo at `/home/z/my-project/rohi`.

| Command | Actual result |
| --- | --- |
| `pnpm install` | PASS — 408 packages; real `pnpm-lock.yaml` generated: 5,090 lines, 169,978 bytes, git blob SHA `9a622a2533ea5d223497f2e1d95fb7382291c5a8` |
| `pnpm lint` | PASS — 9 files linted, exit 0 |
| `pnpm format:check` | PASS — all matched files Prettier-clean |
| `pnpm typecheck` | PASS — `tsc --noEmit`, strict mode |
| `pnpm test` | PASS — 3/3 component tests (Vitest + React Testing Library, jsdom) |
| `pnpm build` | PASS — static routes `/` and `/_not-found` |
| `pnpm exec playwright install chromium` | Chromium headless shell 159.0.8154.6 installed |
| `pnpm test:e2e` | PASS — 4/4 browser smoke tests (2 specs × 2 P0 viewports: 360×800 low-end mobile, 1366×768 desktop) |
| `pnpm check` | PASS — combined gate (lint → format:check → typecheck → test) |
| Clean checkout (`/tmp/rohi-clean`): `pnpm install --frozen-lockfile` | PASS — "Lockfile is up to date, resolution step is skipped" |
| Clean checkout: `pnpm test` | PASS — 3/3 |

Fresh-environment CI simulation (2026-12-04, `HOME=/tmp/fakehome`, `CI=true` — predicts
the runner environment exactly):

- `pnpm install --no-frozen-lockfile` produced a lockfile **byte-identical** to the
  local one (git blob SHA `9a622a2533ea5d223497f2e1d95fb7382291c5a8`) — this is exactly
  what the runner-side generator workflow will commit.
- `pnpm install --frozen-lockfile` (using that lockfile) then `pnpm lint`,
  `pnpm format:check`, `pnpm typecheck`, `pnpm test` (3/3), `pnpm build` — all green.

## 5. CI status and planned evidence chain

**No GitHub Actions workflow exists on `main` yet; no CI run has occurred; no CI result
is claimed.** This PR itself will therefore run no checks.

Planned verification sequence once the blockers (section 6) are resolved:

1. First CI run on the complete state (lockfile + `ci.yml` committed) — expected green.
2. Deliberate failure probe — a temporary test file
   (`tests/component/ci-failure-probe.test.tsx`) containing an intentionally failing
   assertion — expected red at the "Component tests" step; evidence recorded.
3. Probe revert — expected green (restored baseline).
4. Final state green (this report committed).

## 6. Blockers requiring owner action

### B1 — The GitHub integration cannot write workflow files (403)

Both write paths return `403 Resource not accessible by integration` for any
`.github/workflows/*` path:

- Contents API: `PUT /repos/contactrohisystem-rgb/ROHI-SYSTEM-QR-CODE-/contents/.github/workflows/generate-lockfile.yml` → 403
- Git data API via push_files: `POST /repos/contactrohisystem-rgb/ROHI-SYSTEM-QR-CODE-/git/trees` → 403

Non-workflow operations (branch creation, file commits, file deletion on this very
repository, during this same session) all succeed with the same integration. This is
GitHub's workflow-file protection: **the connected GitHub App/integration lacks the
"Workflows: write" permission.**

Owner options:

- (a) Grant the connected integration the Workflows write permission (GitHub →
  Settings → Applications → the connected app; if the app does not request this
  permission, its provider must add it and the installation must be re-authorized),
  then instruct the implementation agent to continue — the remaining sequence is fully
  scripted (section 5).
- (b) Commit `.github/workflows/ci.yml` manually (exact file provided alongside this
  report; git blob SHA `7a9283645dfdc12dfee31024bfc2a89bda8e2546`, 984 bytes). As soon
  as any workflow-file write works, the agent can complete everything else.

### B2 — The 169,978-byte lockfile cannot be transferred in a single API tool call

A single tool call carrying the full lockfile was truncated mid-content by tool payload
limits (the truncated fragment was accidentally committed as `PLACEHOLDER-TRUNCATED-1`
and removed in `3350dab`). A subagent transfer faces the same per-message limit, and
GitHub's contents/git APIs replace whole files, so the lockfile cannot be assembled
remotely piece-by-piece.

Solution once B1 is resolved — one-shot generator workflow
(`generate-lockfile.yml` provided; git blob SHA `8b652711be01261c62f5c2cd7d36185f1f9f31c7`,
1,127 bytes): it checks out the repo, installs dependencies with the exact pinned
toolchain (pnpm 12.26.0 via pnpm/action-setup@v4; Node 26.14.0 via `.nvmrc`), and commits
the generated `pnpm-lock.yaml` as `github-actions[bot]`.

**Verification gate: the remote lockfile git blob SHA must equal
`9a622a2533ea5d223497f2e1d95fb7382291c5a8` (169,978 bytes).** The fresh-environment
simulation in section 4 already proved the generator produces exactly this file byte-for-byte
under `CI=true`. After verification, the generator workflow is removed, leaving only the
check-only `ci.yml`.

Alternative to the generator: an owner commits the provided `pnpm-lock.yaml` directly:

```
git add pnpm-lock.yaml
git commit -m "chore(p1-09): commit generated pnpm-lock.yaml"
git push
```

Provided files (delivered alongside this report for either path):

| Provided file | Repo path | Bytes | Git blob SHA |
| --- | --- | --- | --- |
| `P1-09-ci.yml` | `.github/workflows/ci.yml` | 984 | `7a9283645dfdc12dfee31024bfc2a89bda8e2546` |
| `P1-09-generate-lockfile.yml` | `.github/workflows/generate-lockfile.yml` | 1,127 | `8b652711be01261c62f5c2cd7d36185f1f9f31c7` |
| `P1-09-pnpm-lock.yaml` | `pnpm-lock.yaml` | 169,978 | `9a622a2533ea5d223497f2e1d95fb7382291c5a8` |

## 7. Checks executed vs not yet applicable

**Executed locally:** lint, format check, type check, component tests, production build,
browser smoke tests (Chromium, two P0 viewports), frozen-lockfile clean-checkout install,
runner-side generator simulation.

**Not yet applicable / deferred (with reasons):**

- Automated accessibility (axe) checks — no real components exist yet; scheduled with
  the P1-03/P1-04 component work.
- `user-event` interaction tests — no interactive components in the current seed page.
- Tailwind CSS — approved stack element, but its setup belongs to the design-tokens
  implementation work item, not this tooling baseline ("add only the minimum
  dependencies needed for actual Phase 1 source files").
- Manrope / JetBrains Mono web fonts — pending the P1-01 font-asset licensing decision;
  a system font stack is in use meanwhile.
- CI runs — blocked (B1/B2); the full procedure is documented in section 5.
- CI red-probe evidence — pending CI enablement.

## 8. Open items

1. **Repository visibility (top open item).** The partners were asked on 2026-12-04 to
   confirm that the repository should remain public now that application source is
   committed; no answer was received. The agent did not and will not change visibility
   or any repository setting; the owners must either confirm "keep public" or switch the
   repository to private themselves.
2. Workflows write permission for the GitHub integration (B1).
3. Lockfile commit + CI enablement + CI evidence chain (B2 and section 5).
4. ESLint 9.39.5 registry deprecation notice — plan the ESLint 10 upgrade when
   `eslint-config-next` supports it.
5. TypeScript 7 upgrade path (currently capped by the eslint-config-next peer range).
6. Brand font-asset decision (P1-01) — affects a later work item, not this baseline.
7. The branch `p1-09-implementation-report` (this PR) can be deleted after merge.

## 9. P1-10 handoff (partner review)

- Review this report against the P1-09 specification's acceptance criteria.
- Decide the B1/B2 resolution path: grant the Workflows write permission and instruct
  the agent to continue (fully scripted), or commit the three provided files manually.
- Confirm the repository-visibility decision (item 8.1).
- Once the CI evidence chain exists (section 5), P1-09 can be recorded complete and
  P1-10 — the next authorized work item per the gate reconciliation record — proceeds
  to partner review per its specification.
