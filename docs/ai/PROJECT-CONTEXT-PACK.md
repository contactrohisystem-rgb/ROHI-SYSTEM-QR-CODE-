# ROHI SYSTEM — Self-Contained AI Project Context Pack

Purpose: Portable project context for AI assistants that cannot access private Notion pages or are blocked from GitHub's normal web interface.

Repository: https://github.com/contactrohisystem-rgb/ROHI-SYSTEM-QR-CODE-
Market: Mozambique | Currency: MZN / MT | Prepared: 2026-12-03

## 1. Product identity
ROHI SYSTEM is a configurable digital operations and customer-experience platform for restaurants, cafés and hospitality/food-service businesses. It is not merely a QR menu. The long-term platform should accommodate dine-in/table service, takeaway/collection, counter ordering and delivery; different business sizes; multiple branches; and integrations with existing POS systems where supported. Prefer one shared platform with configurable modules, roles, branches and entitlements over separate codebases.

The initial prototype is deliberately narrower: a single synthetic restaurant demonstration with multi-tenant-shaped frontend boundaries.

## 2. Confirmed product decisions
- Customer accounts are optional; guest-first customer flow.
- Waiter involvement is configurable: direct-to-kitchen or waiter approval.
- Restaurant customer payments are intended to support cash and digital methods in later approved work; prototype payments are simulated only.
- Portuguese and English are supported; Portuguese is the default.
- Limited offline/poor-connectivity support is required, but offline order submission must never imply acceptance.
- Currency display uses MZN/MT.
- Customer QR experience runs in a mobile browser; no app download is required.
- Design for low-end Android devices and inconsistent connectivity.
- Dine-in, takeaway, counter and delivery must not be collapsed into a table-only workflow.
- Delivery is a first-class future service mode; driver/dispatch functionality is not assumed in the current frontend foundation.

## 3. UX principles
- Mobile-first, readable and fast; show prices, availability, modifiers, extras and totals clearly.
- Guest-first ordering, clear basket and confirmation states.
- Never imply an order was received, accepted by the restaurant or transferred to a POS until confirmed by the relevant system.
- Distinct customer, waiter, kitchen, manager/group manager and platform-operator workspaces.
- Apply least privilege; kitchen staff do not need subscription billing access.
- Status must not rely on colour alone.
- Plan for cancellation, unavailable items, duplicate submissions, payment failure, sync failure, network interruption, partial acceptance, split bills/refunds and reservation changes in their appropriate future phases.
- Suggested order states: received, awaiting restaurant confirmation, accepted, preparing, ready, served/collected/dispatched, completed; adapt to service mode.

## 4. ROHI brand system
All ROHI-owned software uses the official ROHI website identity:
- Deep Navy #0B1220; Navy Soft #111a2e.
- Electric Teal #20C7C9; Teal Soft #1AA9AB.
- Ink #111827; Ink Soft #667085.
- Cloud #F5F7FA; White #FFFFFF; Border #E6E8EC.
- Dark background #070b14; dark card #101828.
- Manrope primary typography; JetBrains Mono for technical/data use.
Use shared semantic design tokens, not invented colours. Light and dark interfaces may differ in layout but retain the same identity. Customer-specific software may use a customer's approved branding without changing the underlying ROHI platform identity.

## 5. Architecture and security direction
- Prefer a modular monolith over premature microservices.
- Proposed frontend: Next.js, React and TypeScript. Exact Node.js runtime and dependency versions must be pinned when implementation is authorized.
- Proposed later backend: Node.js/NestJS, TypeScript, PostgreSQL and REST/OpenAPI.
- Add Redis, queues, WebSockets or other infrastructure only when justified by a demonstrated requirement.
- Design for tenant/branch isolation from the beginning, but frontend route identifiers are never security controls.
- Future entitlements must be centrally evaluated and enforced server-side for APIs and background jobs. Hiding UI is not authorization.
- Security baseline applies to every subscription tier: authentication, RBAC, tenant isolation, secure secrets, encryption, audit logs, backups/recovery, rate limits, safe webhooks and least privilege.
- Verify payments server-to-server; use signed webhooks and idempotent processing. A redirect or client message is not proof of payment.
- Never store raw card details. Payment provider selection is not approved.
- Hosted architecture can protect trusted logic, but no software can be promised unhackable or piracy-proof.
- Do not claim POS acceptance or payment success without authoritative confirmation.

## 6. Phase plan and current gate
1. Phase 0 — product, UX, technical, operational and partner agreements.
2. Phase 1 — frontend foundation only.
3. Phase 2 — frontend business modules, one at a time.
4. Phase 3 — frontend end-to-end acceptance and freeze.
5. Phase 4 — backend foundation.
6. Phase 5 — backend business modules.
7. Phase 6 — frontend/backend integrations.
8. Phase 7 — hardening and pilot readiness.

CURRENT GATE (2026-12-04): Phase 0 closure and Phase 1 implementation authorization are recorded in docs/phase-0/PHASE-0-AND-PHASE-1-GATE-RECONCILIATION-2026-12-04.md, based on joint approval reported by the project owner. P1-09 is approved and PARTIALLY COMPLETE: the quality tooling baseline (configs, minimal app seed, tests, README) is committed on main (commit ae34ef7) with local verification recorded in docs/phase-1/P1-09-IMPLEMENTATION-REPORT-2026-12-04.md; the pnpm-lock.yaml and .github/workflows/ci.yml commits are blocked pending owner action (the integration cannot write workflow files — 403 — or transfer the 169,978-byte lockfile in a single API call), so no CI has run and no CI result may be claimed. P1-10 is the next work item and is not started. Approval is not evidence of completion; the implementation report requires partner review before P1-09 is recorded complete. Continue frontend-only work within the approved Phase 1 scope. No backend, production auth/authorization, live payments, POS, deployment, purchases, Phase 2 modules or repository visibility/settings changes are authorized.

UPDATE (2026-12-04, later): the project owner manually committed the verified pnpm-lock.yaml and .github/workflows/ci.yml in commit f56bd25 ("ci(p1-09): add verified lockfile and CI workflow"), and the first GitHub Actions run completed successfully (run 47339257956, every check green; evidence and failure-interpretation guide in docs/phase-1/P1-10-QUALITY-REFERENCE-2026-12-04.md), resolving the P1-09 blockers B1 and B2 by owner action. P1-09 is complete on the repository side pending joint partner sign-off of its reports; the red-light CI probe remains a pending acceptance item for owner decision (procedure in the quality reference; never on main). P1-10 preparation was executed on 2026-12-04 per the P1-10 specification's "authorized to prepare after P1-09" status and the owner's recorded authorization: the P1-10 documentation set (README correction, architecture note, design-system reference, quality reference, demo script, review checklist, defect log, partner review record template) is committed under docs/phase-1/ and every documented command was re-verified from a clean checkout at f56bd25 (all green). P1-10 completion and Phase 1 closure still require actual review evidence and written approval from both partners. The remaining Phase 1 implementation items (P1-02 to P1-08 implementations, per section 8) are still pending and their sequencing requires partner direction. No repository visibility/settings change was made.

## 7. Phase 1 planning decisions
- P1-01: pin exact Node.js runtime and exact dependency versions; commit the package-manager lockfile; document reproducible setup and verification. Status (2026-12-04): the pinned toolchain and exact direct dependency pins are committed as part of the authorized P1-09 implementation (commit ae34ef7); the lockfile is generated and verified but not yet committed (blocked — see the P1-09 implementation report, section 6). Status update (2026-12-04, later): the lockfile is now committed (owner commit f56bd25); the frozen install is verified locally and in CI, completing the P1-01 reproducibility requirement on the repository side.
- P1-02: frontend structure and TypeScript conventions approved as planning decisions.
- P1-03: official design tokens, Manrope/JetBrains Mono, accessibility and component standards approved as planning decisions; target WCAG 2.2 AA practices.
- P1-04: accessible primitive component standards approved as planning decisions, including keyboard/focus behaviour and test expectations. Status (2026-12-04): test tooling (Vitest, React Testing Library, Playwright) is installed and version-pinned as part of the authorized P1-09 implementation; the primitive component standards themselves remain unimplemented planning decisions.
- P1-05: responsive global shell/navigation approved. Staff mobile navigation uses an inline, non-modal disclosure; context label is static/non-interactive; shell chrome is non-sticky by default.
- P1-06: role layouts/navigation approved. Manager: Overview, Orders, Tables & QR, Menu, Takeaway & Delivery, Reports, Team & Settings. Waiter: Active Orders, Tables, Service Requests, Bills. Kitchen: Kitchen Queue, In Preparation, Ready, Order History. These are presentation structures, not production authorization.
- P1-07: jointly approved for planning on 2026-12-03, as reported by the project owner. Customer route /r/[restaurantSlug]. Staff routes /app/[restaurantSlug]/manager, /waiter and /kitchen. restaurantSlug is public demo context only, never a security boundary. Typed synthetic restaurant/branch context behind mock-service boundary. Unknown slug gives localized not-found; service failure gives safe error; no silent fallback. Portuguese default, English supported, MZN currency. No backend, database, API, persistence, auth, authorization or live data.
- P1-08 reusable loading, empty, error, offline/poor-connection and confirmation patterns remain required Phase 1 scope, governed by P1-03 and the approved Phase 0 UX agreement. Status (2026-12-04): the standalone P1-08 specification is present at docs/phase-1/P1-08-REUSABLE-UI-STATES-AND-FEEDBACK-PATTERNS-v0.1.md, approved for planning per docs/phase-1/P1-08-PARTNER-APPROVAL-RECORD-2026-12-04.md (owner-reported joint approval). It was absent at the earlier gate audit, which correctly recorded that fact at that time; the approval covers planning only and does not authorize implementation.

## 8. Proposed Phase 1 scope
The proposed output is a running frontend foundation: pinned app setup, design tokens, accessible primitives, responsive shells, role layout variants, customer shell, route conventions, typed mock-service boundary, synthetic fixtures, reusable UI states, lint/format/type-check/test setup and documentation.

Phase 1 excludes backend, database, API server, production authentication/authorization, production tenant enforcement, live payment processing, POS integration, production hosting/purchases and Phase 2 business modules. No real orders or payments.

## 9. AI assistant workflow
Before each task:
1. Read this context pack and the relevant repository specifications.
2. Inspect current repository state; do not rely on search snippets or assumptions.
3. State scope, dependencies and acceptance criteria.
4. Make only the smallest authorized change.
5. Run relevant checks; distinguish executed tests from proposed tests.
6. Report files changed, commit/PR reference, tests, limitations and remaining risks.
7. Stop at the phase gate and request owner review.

Never invent approvals, signatures, test results, file contents or feature completion. Do not make commercial, legal, partnership, product or payment-provider decisions for the owners. Do not assume access to private Notion. If a requirement is missing, ask the owners or request the relevant text.

## 10. Repository navigation
Start with AGENTS.md; docs/phase-0/PHASE-0-CLOSURE-PACKAGE.md; docs/phase-1/PHASE-1-SCOPE-DRAFT-v0.1.md; P1-01 through P1-10 specifications in docs/phase-1/ (including P1-08 reusable UI states and P1-09 quality tooling); the P1-09 implementation report at docs/phase-1/P1-09-IMPLEMENTATION-REPORT-2026-12-04.md; the P1-10 documentation set under docs/phase-1/ (2026-12-04: P1-10-ARCHITECTURE-NOTE, P1-10-DESIGN-SYSTEM-REFERENCE, P1-10-QUALITY-REFERENCE, P1-10-DEMO-SCRIPT, P1-10-REVIEW-CHECKLIST, P1-10-DEFECT-LOG, P1-10-PARTNER-REVIEW-RECORD); and docs/architecture/SUBSCRIPTION-ENTITLEMENTS-AND-SECURITY-ARCHITECTURE-v0.1.md.

If GitHub's web interface is blocked, use raw-file URLs on raw.githubusercontent.com or ask the project owner to upload this context pack and relevant specifications directly into the AI conversation. Do not infer missing repository content from a failed fetch.


## Latest project status — 2026-12-04 (supersedes earlier gate snapshots)

- Phase 0 planning is closed; Phase 1 frontend implementation was jointly authorized by the project owners.
- P1-09 repository baseline: the exact lockfile and CI workflow were committed by the owner in `f56bd25`; baseline CI run `47339257956` passed. The controlled red probe ran on the single Phase 1 PR branch and failed exactly at the deliberate component-test assertion (run `47400554587`); the temporary test was removed. Recovery run `47400703689` passed every gate and all 36 browser tests. P1-09 technical evidence is complete; partner review/sign-off remains a human acceptance item.
- P1-02 through P1-08 frontend foundation is implemented on the single working branch `phase-1-foundation-completion`, in [PR #3](https://github.com/contactrohisystem-rgb/ROHI-SYSTEM-QR-CODE-/pull/3). The green implementation run `47400173100` and recovery run `47400703689` cover frozen install, lint, formatting, typecheck, component tests, production build and 36/36 Chromium browser tests across 360×800, 390×844, 768×1024 and 1366×768.
- P1-10 documentation, demo script, quality reference and review checklist have been updated to match the implementation. The partner review record remains pending; do not fabricate reviewer names, findings, signatures or approval.
- The frontend remains a synthetic prototype. No backend, database, real authentication/authorization, ordering, payments, POS, delivery dispatch, persistence or deployment was added. Role paths are presentation only.
- Manual assistive-technology review and the font-asset licensing decision remain open. Phase 2 remains blocked until both partners review the actual demo, blocking findings are resolved and written Phase 1 completion approval is recorded.
- Use only the single existing working branch for further Phase 1 corrections. Do not create additional task branches or change repository settings/visibility. Do not merge until the project owners' authorization and green recovery evidence are confirmed.


### P1-02 to P1-08 implementation status override

The earlier planning-only statuses in section 7 are historical snapshots and are superseded by the implementation report `docs/phase-1/P1-02-TO-P1-08-IMPLEMENTATION-REPORT-2026-12-04.md`. The frontend foundation is now implemented on PR #3; the automated CI evidence is green/red/green as recorded in the P1-10 quality reference. The partner review record remains pending, and no Phase 2 implementation is authorized.


## Superseding owner decisions — 2026-12-04

- Both project owners explicitly confirmed satisfaction with the delivered Phase 1 work and approved Phase 1 completion on 2026-12-04. See `docs/phase-1/P1-10-PARTNER-REVIEW-RECORD-2026-12-04.md`.
- Phase 1 is approved and complete. Phase 2 planning may proceed under its separate scope and approval gate; this does not authorize Phase 2 implementation.
- Official ROHI-owned software typography matches the website: Manrope for primary UI and JetBrains Mono for technical/data text. The restaurant frontend loads the same Google Fonts families and weights. Client-branded software may use the client's approved typeface.
- Manual assistive-technology and non-Chromium browser testing remain follow-up quality items; do not claim completion.
- Main commit `5f27a83a316cb6aba88114aeee35d3165f38c367` merged PR #3. Post-merge CI run `47401807901` passed all jobs.
