# ROHI SYSTEM — P1-09 Implementation Report and Status

| Field | Value |
| --- | --- |
| Date | 2026-12-04 |
| Work item | P1-09 — Quality tooling and CI baseline |
| Implementation agent | Z.ai (GLM) — implementation authorized per `docs/phase-0/PHASE-0-AND-PHASE-1-GATE-RECONCILIATION-2026-12-04.md` |
| Repository / branch | `contactrohisystem-rgb/ROHI-SYSTEM-QR-CODE-` — `main` |
| Overall status | **PARTIALLY COMPLETE — tooling baseline committed and fully verified locally; lockfile and CI-workflow commits blocked on two documented items requiring owner action (section 6)** |
| Superseding record | Section 10 (correction session, 2026-12-04) — read it for the verified current state |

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

---

## 10. Correction session addendum — 2026-12-04 (superseding record)

This section is the dated superseding record appended by the P1-09 correction session.
Sections 1–9 above are the original implementation report, preserved unchanged as the
historical record; nothing in it is erased or reworded. New evidence produced by the
correction session is recorded below and supersedes only where it explicitly says so.

### 10.1 What was previously reported (sections 1–9)

- The tooling baseline (19 files) was committed on `main` at `ae34ef7` and fully
  verified locally.
- A real lockfile (169,978 bytes, blob `9a622a2533ea5d223497f2e1d95fb7382291c5a8`) was
  generated locally and verified, but not committed (B2).
- CI workflow creation was blocked by the GitHub integration's permissions (B1).
- The lockfile upload hit an API payload limitation (B2).
- Overall status was PARTIALLY COMPLETE pending owner action.

All five statements were true when made and remain historically accurate.

### 10.2 What the correction session independently verified (2026-12-04)

1. **Fresh inspection of `main`** (at `3350dab`, before the correction commits):
   `pnpm-lock.yaml` absent; `.github/` absent; the 19-file baseline present at
   `ae34ef7` (470 additions, re-verified via the commit diff); `package.json` version
   pins intact (next 16.5.0, react 19.3.1, typescript 6.0.3, eslint 9.39.5,
   eslint-config-next 16.5.0, prettier 3.10.2, vitest 5.1.2, jsdom 31.0.1,
   @testing-library/react 16.3.3, @testing-library/dom 10.4.2,
   @testing-library/jest-dom 8.0.0, @playwright/test 1.65.2, @types/node 26.6.11,
   @types/react 19.3.3, @types/react-dom 19.3.0; engines node 26.14.0 / pnpm 12.26.0;
   packageManager pnpm@12.26.0; `.nvmrc` 26.14.0).
2. **B1 re-tested and still present.** Pushing `.github/workflows/generate-lockfile.yml`
   (byte-exact copy, blob `8b652711be01261c62f5c2cd7d36185f1f9f31c7`) via the git-trees
   API returned `403 Resource not accessible by integration` on 2026-12-04. Non-workflow
   writes through the same integration succeeded in the same session (the documentation
   commits in 10.3), which isolates the failure to the missing Workflows write
   permission. Both the generator-workflow path for the lockfile and direct transfer
   (B2) remain blocked; no workflow file and no lockfile could be committed by the
   agent in the correction session.
3. **The three provided files were re-verified byte-exact** in the implementation
   workspace on 2026-12-04: `P1-09-ci.yml` (984 bytes, blob
   `7a9283645dfdc12dfee31024bfc2a89bda8e2546`), `P1-09-generate-lockfile.yml`
   (1,127 bytes, blob `8b652711be01261c62f5c2cd7d36185f1f9f31c7`),
   `P1-09-pnpm-lock.yaml` (169,978 bytes, blob
   `9a622a2533ea5d223497f2e1d95fb7382291c5a8`). Their full contents, except the
   lockfile (too large), are embedded in 10.5 so this repository is self-contained.
4. **P1-08 verification.** The standalone P1-08 specification exists at
   `docs/phase-1/P1-08-REUSABLE-UI-STATES-AND-FEEDBACK-PATTERNS-v0.1.md`
   (v0.1, approved for planning), with its partner approval record at
   `docs/phase-1/P1-08-PARTNER-APPROVAL-RECORD-2026-12-04.md`. The earlier context-pack
   statement that no standalone P1-08 file was present was accurate for the gate-audit
   time and is now superseded (the file was committed on 2026-12-03).
5. **Clean-checkout verification re-run** (2026-12-04, after the documentation
   corrections; `git clone` of `main` @ `b9c2887` + the provided `pnpm-lock.yaml`
   staged exactly as an owner commit would deliver it; staged file verified as blob
   `9a622a2533ea5d223497f2e1d95fb7382291c5a8`; Node.js v26.14.0, pnpm 12.26.0):

| Command | Exit code | Actual result |
| --- | --- | --- |
| `pnpm install --frozen-lockfile` | 0 | lockfile passes supply-chain policies; "Lockfile is up to date, resolution step is skipped" |
| `pnpm lint` | 0 | `eslint .` clean |
| `pnpm format:check` | 0 | all files Prettier-clean, including the corrected README and AGENTS |
| `pnpm typecheck` | 0 | strict `tsc --noEmit` |
| `pnpm test` | 0 | 3/3 component tests |
| `pnpm build` | 0 | static routes `/` and `/_not-found` |
| `pnpm check` | 0 | combined gate |
| `pnpm exec playwright install chromium` | 0 | Chrome Headless Shell 159.0.8154.6 |
| `pnpm test:e2e` | 0 | 4/4 browser smoke tests (2 specs × 2 P0 viewports: 360×800, 1366×768) |

All results in this table are **local** results from the implementation sandbox. They
are not CI results — no CI exists yet (10.4) — and must not be presented as CI results.

### 10.3 What the correction session committed on `main` (2026-12-04)

| Commit | Content |
| --- | --- |
| `23f02e3` | `docs/phase-1/P1-09-IMPLEMENTATION-STATUS-2026-12-04.md` — original pre-implementation inspection preserved unchanged; dated superseding status appended (baseline committed; lockfile/CI blocked; no CI; P1-08 present; PARTIALLY COMPLETE) |
| `5084d60` | `README.md` corrected (Setup and CI sections now state the pending reality; interim `pnpm install` documented) and `AGENTS.md` gate text corrected |
| `b9c2887` | `docs/ai/PROJECT-CONTEXT-PACK.md` corrected (current-gate text, P1-01/P1-04/P1-08 status lines, navigation through P1-10 and this report) |
| this commit | this superseding implementation report placed on `main` |

No application source, configuration, dependency, or workflow file was changed by the
correction session; all four commits are documentation-only.

### 10.4 What remains blocked and the exact owner actions

Unchanged from section 6; both blockers were re-tested on 2026-12-04 and persist:

- **B1 (Workflows write)** — grant the connected GitHub integration the Workflows write
  permission, then instruct the agent to continue; or commit `.github/workflows/ci.yml`
  (blob `7a9283645dfdc12dfee31024bfc2a89bda8e2546`) manually (full contents in 10.5).
- **B2 (lockfile)** — commit the provided `pnpm-lock.yaml` (blob
  `9a622a2533ea5d223497f2e1d95fb7382291c5a8`) manually; or grant B1 so the one-shot
  generator workflow (blob `8b652711be01261c62f5c2cd7d36185f1f9f31c7`, full contents in
  10.5) can be written and run once.
- After both land on `main`, the CI evidence chain (first green run → deliberate red
  probe → revert green) can be recorded, and P1-09 can move beyond PARTIALLY COMPLETE
  following partner review.

**Classification remains PARTIALLY COMPLETE.** No workflow was committed, no CI has
run, and no CI result is claimed by the correction session.

### 10.5 Provided workflow files, full contents (for owner commit)

`.github/workflows/ci.yml` (984 bytes, git blob `7a9283645dfdc12dfee31024bfc2a89bda8e2546`):

```yaml
name: CI

on:
  pull_request:
  push:
    branches: [main]

jobs:
  quality:
    name: Quality baseline (Node 26.14.0, pnpm 12.26.0)
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v5

      - name: Install pnpm 12.26.0
        uses: pnpm/action-setup@v4
        with:
          version: 12.26.0

      - name: Install Node.js 26.14.0
        uses: actions/setup-node@v5
        with:
          node-version-file: .nvmrc
          cache: pnpm

      - name: Install dependencies (frozen lockfile)
        run: pnpm install --frozen-lockfile

      - name: Lint
        run: pnpm lint

      - name: Format check
        run: pnpm format:check

      - name: Type check
        run: pnpm typecheck

      - name: Component tests
        run: pnpm test

      - name: Install Playwright Chromium
        run: pnpm exec playwright install --with-deps chromium

      - name: Browser smoke tests (build, serve, test)
        run: pnpm test:e2e
```

`.github/workflows/generate-lockfile.yml` (1,127 bytes, git blob
`8b652711be01261c62f5c2cd7d36185f1f9f31c7`) — one-shot; delete after the lockfile is
committed and verified (byte-exact gate: blob
`9a622a2533ea5d223497f2e1d95fb7382291c5a8`):

```yaml
name: Generate pnpm lockfile (one-shot, P1-09)

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: write

jobs:
  generate:
    name: Generate and commit pnpm-lock.yaml
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v5

      - name: Install pnpm 12.26.0
        uses: pnpm/action-setup@v4
        with:
          version: 12.26.0

      - name: Install Node.js 26.14.0
        uses: actions/setup-node@v5
        with:
          node-version-file: .nvmrc

      - name: Generate lockfile with pinned pnpm
        run: pnpm install --no-frozen-lockfile

      - name: Commit and push lockfile if changed
        run: |
          git config user.name "github-actions[bot]"
          git config user.email "41898282+github-actions[bot]@users.noreply.github.com"
          git add pnpm-lock.yaml
          if git diff --cached --quiet; then
            echo "pnpm-lock.yaml unchanged; nothing to commit"
          else
            git commit -m "chore(p1-09): commit generated pnpm-lock.yaml (pnpm 12.26.0, Node 26.14.0)"
            git push
          fi
```

The 169,978-byte `pnpm-lock.yaml` cannot be embedded here for size; it is delivered as
the file `P1-09-pnpm-lock.yaml` alongside this report (in the implementation
conversation attachments) and is verified by its git blob SHA
`9a622a2533ea5d223497f2e1d95fb7382291c5a8` after committing (`git hash-object
pnpm-lock.yaml`).
