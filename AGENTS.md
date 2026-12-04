# ROHI SYSTEM — AI Developer Instructions

## Project identity

- Product: ROHI SYSTEM, an independent restaurant technology platform for Mozambique.
- Repository: https://github.com/contactrohisystem-rgb/ROHI-SYSTEM-QR-CODE-
- Default branch: main.
- This is the restaurant-platform repository, separate from the ROHI SYSTEM marketing/website repository. Do not modify the latter unless explicitly instructed.

## Mandatory starting point and source of truth

1. Read docs/ai/PROJECT-CONTEXT-PACK.md first for self-contained project context and current gate.
2. Read relevant specifications listed in that context pack before each task.
3. Read and follow this AGENTS.md file.
4. Do not assume access to private Notion or ask external AI tools to access it. If a necessary decision is missing, ask the project owners to provide it or record it in the repository.
5. If repository documents conflict, stop and identify exact conflicting statements/files. Do not silently choose.

## Non-negotiable phase gates

1. Phase 0 — product, UX, technical, operational and partner agreements.
2. Phase 1 — frontend foundation only.
3. Phase 2 — frontend business modules, one at a time.
4. Phase 3 — frontend end-to-end acceptance and freeze.
5. Phase 4 — backend foundation.
6. Phase 5 — backend business modules.
7. Phase 6 — frontend/backend integrations.
8. Phase 7 — hardening and pilot readiness.

CURRENT GATE (2026-12-04): Phase 0 is recorded closed for planning purposes, and Phase 1 scope/implementation authorization is recorded as joint approval reported by the project owner in docs/phase-0/PHASE-0-AND-PHASE-1-GATE-RECONCILIATION-2026-12-04.md. P1-09 is approved, implementation-authorized and PARTIALLY COMPLETE: the quality tooling baseline (19 files) is committed on main (commit ae34ef7) with local verification recorded in docs/phase-1/P1-09-IMPLEMENTATION-REPORT-2026-12-04.md, while the pnpm-lock.yaml and .github/workflows/ci.yml commits remain blocked pending owner action (the integration cannot write workflow files or transfer the 169,978-byte lockfile in one call); no CI has run and no CI result may be claimed. P1-10 is the next work item and is not started; it requires partner review before implementation. Continue frontend-only work; no backend, production auth/authorization, real payments, POS, deployment, purchases or Phase 2 modules. Do not change repository visibility/settings without explicit approval. Follow the P1-09 and P1-10 specs and record actual checks only.

UPDATE (2026-12-04, later): the project owner manually committed the verified pnpm-lock.yaml and .github/workflows/ci.yml in commit f56bd25 ("ci(p1-09): add verified lockfile and CI workflow"), and the first CI run completed successfully (run 47339257956, every check green; evidence and failure-interpretation guide in docs/phase-1/P1-10-QUALITY-REFERENCE-2026-12-04.md). The P1-09 report's B1 and B2 blockers are thereby resolved by owner action. The red-light (intentional-failure) CI probe is still not executed and is recorded as a pending acceptance item for owner decision (procedure in the quality reference; it must never run against main). P1-10 preparation was executed on 2026-12-04 per the P1-10 specification's "authorized to prepare after P1-09" status and the owner's recorded authorization: the P1-10 documentation set (README correction, architecture note, design-system reference, quality reference, demo script, review checklist, defect log, partner review record template) is committed under docs/phase-1/, and every documented command was re-verified from a clean checkout at f56bd25 (all green). The earlier statement that P1-10 "requires partner review before implementation" is reconciled by this update: preparation was authorized and executed; P1-10 completion and Phase 1 closure still require actual review evidence and written approval from both partners. No Phase 1 UI implementation item (P1-02 to P1-08) was started, and no repository visibility or settings change was made.

## Product scope

The long-term product is a configurable restaurant/hospitality operations and customer-experience platform supporting dine-in, takeaway, counter and delivery. The initial prototype is a single synthetic restaurant demonstration with multi-tenant-shaped frontend boundaries. The demonstration covers manager menu/table setup, customer QR browsing and order submission, waiter handling, kitchen preparation/readiness, waiter service, bill display and simulated payment status. Simulated payment must never be represented as real payment. Later capabilities require their own approved phase and scope.

## Engineering rules

- Prefer simple, maintainable and secure solutions over premature complexity.
- Keep secrets, API keys, passwords and private credentials out of source control.
- Frontend route slugs and role-oriented layouts are not authentication, authorization or tenant-isolation controls.
- Validate untrusted input server-side when a backend is authorized and exists.
- Enforce authentication, role-based authorization and tenant/branch isolation server-side in the appropriate backend phase.
- Never claim an order, POS transfer or payment succeeded without authoritative confirmation.
- Do not claim a feature works unless implemented and tested.
- Add tests for meaningful behavior and document how to run them.
- Keep changes focused; avoid unrelated refactors.
- Do not add paid services or infrastructure without approval.
- Do not make irreversible production changes without explicit approval.

## Version and dependency discipline

When implementation is explicitly authorized, pin the exact Node.js runtime version, pin exact direct dependency versions, commit the package-manager lockfile, document reproducible setup and verification commands, and keep CI runtime aligned with the pinned Node.js version. Do not install or upgrade dependencies before implementation authorization.

## AI development workflow

1. Confirm approved phase and relevant repository requirements.
2. State intended scope, exclusions and acceptance criteria.
3. Inspect the existing repository before editing.
4. Make the smallest coherent authorized change.
5. Run relevant checks/tests; report exactly what was and was not run.
6. Summarize files changed, decisions, test results and remaining risks.
7. Stop at the phase boundary and request human review/approval.

AI-generated work must be reviewed by the human project owners. Do not make product, commercial, legal, partnership or payment-provider decisions on their behalf.

## Git workflow

- Work in this repository only for the restaurant platform.
- Use descriptive branches and commit messages when asked to implement.
- Do not force-push, delete branches, rewrite history or change repository settings without explicit approval.
- Do not merge or deploy without explicit approval.


## Latest project status — 2026-12-04 (supersedes earlier gate snapshots)

- Phase 0 planning is closed; Phase 1 frontend implementation was jointly authorized by the project owners.
- P1-09 repository baseline: the exact lockfile and CI workflow were committed by the owner in `f56bd25`; baseline CI run `47339257956` passed. The controlled red probe ran on the single Phase 1 PR branch and failed exactly at the deliberate component-test assertion (run `47400554587`); the temporary test was removed. Recovery run `47400703689` passed every gate and all 36 browser tests. P1-09 technical evidence is complete; partner review/sign-off remains a human acceptance item.
- P1-02 through P1-08 frontend foundation is implemented on the single working branch `phase-1-foundation-completion`, in [PR #3](https://github.com/contactrohisystem-rgb/ROHI-SYSTEM-QR-CODE-/pull/3). The green implementation run `47400173100` and recovery run `47400703689` cover frozen install, lint, formatting, typecheck, component tests, production build and 36/36 Chromium browser tests across 360×800, 390×844, 768×1024 and 1366×768.
- P1-10 documentation, demo script, quality reference and review checklist have been updated to match the implementation. The partner review record remains pending; do not fabricate reviewer names, findings, signatures or approval.
- The frontend remains a synthetic prototype. No backend, database, real authentication/authorization, ordering, payments, POS, delivery dispatch, persistence or deployment was added. Role paths are presentation only.
- Manual assistive-technology review and the font-asset licensing decision remain open. Phase 2 remains blocked until both partners review the actual demo, blocking findings are resolved and written Phase 1 completion approval is recorded.
- Use only the single existing working branch for further Phase 1 corrections. Do not create additional task branches or change repository settings/visibility. Do not merge until the project owners' authorization and green recovery evidence are confirmed.


## Superseding owner decisions — 2026-12-04

- Both project owners explicitly confirmed satisfaction with the delivered Phase 1 work and approved Phase 1 completion on 2026-12-04. See `docs/phase-1/P1-10-PARTNER-REVIEW-RECORD-2026-12-04.md`.
- Phase 1 is approved and complete. Phase 2 planning may proceed under its separate scope and approval gate; this does not authorize Phase 2 implementation.
- Official ROHI-owned software typography matches the website: Manrope for primary UI and JetBrains Mono for technical/data text. The restaurant frontend loads the same Google Fonts families and weights. Client-branded software may use the client's approved typeface.
- Manual assistive-technology and non-Chromium browser testing remain follow-up quality items; do not claim completion.
- Main commit `5f27a83a316cb6aba88114aeee35d3165f38c367` merged PR #3. Post-merge CI run `47401807901` passed all jobs.
