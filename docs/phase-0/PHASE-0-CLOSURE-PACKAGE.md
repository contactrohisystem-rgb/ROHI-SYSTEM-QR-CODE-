# ROHI SYSTEM — Phase 0 Closure Package

| Field | Value |
| --- | --- |
| Document | Phase 0 Closure Package |
| Version / status | v1.2 — DRAFT FOR REVIEW. Not approved. Approval belongs to the two project partners alone. Revised after the second independent review round of v1.1 (repository-state consistency; see revision history). |
| Date | 2026-12-03 |
| Prepared by | AI Developer (Z.ai, primary developer role per the AI Developer Master Prompt) |
| Intended reviewers | The two project partners (owners); ChatGPT (independent technical reviewer) |
| Relationship to prior documents | Consolidates and builds on the Phase 0 Technical Readiness Report v0.2 (`docs/phase-0/TECHNICAL-READINESS-REPORT.md`, commit `b7baa03`, 2026-12-03), which is preserved unchanged. This package does not replace or overwrite it. This v1.2 supersedes closure package v1.1 (commit `2ee47cf`, 2026-12-03), which is preserved in the repository history, as is v1.0 (commit `d22d633`, 2026-12-03). |
| Source basis | (1) Master Project Context & Phase 0 Development Instructions v1.0, supplied 2026-12-03 as a self-contained project brief (referred to below as the "master context"); (2) `AGENTS.md` at the repository root (installed and verified; commit `b923e11`, 2026-12-03; unchanged since); (3) direct inspection of the repository `contactrohisystem-rgb/ROHI-SYSTEM-QR-CODE-` (branch `main`, 4 commits at the time of this v1.2 revision, HEAD `2ee47cf`); (4) market and regulatory research verified with dated sources, as recorded in Technical Readiness Report v0.2, Appendix B (all sources re-opened 2026-12-03). |
| Phase gate compliance | No application code written, no dependencies installed, no scaffolding created, no backend created, no purchases made, no repository settings changed. The only repository change made for this revision is this documentation file. Phase 1 remains blocked pending Phase 0 approval by both partners — and then only after an approved Phase 1 scope and explicit written authorization (section O.2). |

### Revision history

| Version | Date | Change |
| --- | --- | --- |
| v1.0 | 2026-12-03 | Initial delivery: sections A–P plus appendices, consolidating Phase 0 after the Technical Readiness Report v0.2 (commit `d22d633`). |
| v1.1 | 2026-12-03 | Revision after the first independent technical review of v1.0; six findings addressed. **(1) Circular exit criterion removed (Finding 1):** preparing and approving the Phase 1 scope is no longer a Phase 0 exit criterion; it moved to a separate Phase 1 entry checklist (new section O.2), and Phase 0 closes on its own exit criteria plus written partner approval — Phase 1 never starts automatically. **(2) Platform-operator permissions narrowed to least privilege (Finding 2):** no standing access to restaurant business data; exceptional support access requires a documented reason, explicit authorization, minimum necessary data, a time limit and an audit record, with revocation and review (new section D.2; matrix updated). **(3) Table-token security strengthened (Finding 3):** at least 128 bits of cryptographically secure randomness (CSPRNG), never predictable or sequential, with revocation and rotation, secure storage and transmission, rate limiting and abuse protection, and a defined token scope (sections D, F, G, I — the earlier 64-bit wording is superseded). **(4) Order, bill and payment workflow defined (Finding 4):** a complete state-transition table with responsible roles, conditions and audit logging, plus the seven required clarifications (new section D.4; sections E/F/G harmonized; simulated payment only, no real payment processing). **(5) Legal wording corrected (Finding 5):** verified publication facts are separated from obligations requiring legal interpretation; no incident-reporting deadlines or ROHI SYSTEM applicability asserted; regulatory monitoring added (new gap G-16; sections I.6, L, M — risk R-08 revised). **(6) GitHub Issue #1 updated (Finding 6):** its main body now reflects the current project state; comments and history preserved. |
| v1.2 | 2026-12-03 | Final repository-state correction and sign-off readiness revision, after the second independent review round (which found this document still reporting the pre-v1.1 repository state). **(a) A.8 corrected:** the repository state now reflects the verified actual state at the time of this revision — `main` at commit `2ee47cf` (four commits), contents `AGENTS.md` plus the two Phase 0 documents in `docs/phase-0/`, no application code; this revision is delivered as the next commit after `2ee47cf`. **(b) Source basis corrected:** repository inspection updated from 3 to 4 commits with the HEAD noted. **(c) Appendix A assumption 2 updated:** the as-of no-application-code verification commit is now `2ee47cf` (re-verified). **(d) Appendix B updated:** current inspection re-confirmed as 4 commits, 3 files. **(e) Appendix C updated:** delivery record, Issue #1 note and verification list refreshed for v1.2; new assumption 17 records this round. **(f) O.1 item 1 and section P updated:** the second review round is now recorded. No requirement, decision or status content changes: the six v1.0 findings remain addressed exactly as fixed in v1.1; all fifteen decisions remain open; Phase 0 remains unapproved; Phase 1 remains blocked. GitHub Issue #1 updated to match (body and title; comments and history preserved). |

**How to read this package.** It contains the sixteen required closure sections (A through P) and three appendices. Every item carries an explicit status so the partners can see exactly what is settled and what is not:

- **SUPPLIED** — present in the master context v1.0 or `AGENTS.md` as a stated project requirement or rule. Supplied content is treated as the working source of truth; formal recording in the Phase 0 decision record remains a partner action where noted.
- **PROPOSED** — prepared by the AI developer for partner consideration. Not a decision. Nothing PROPOSED becomes project direction until the partners approve it.
- **VERIFIED** — checked against a dated external source (Technical Readiness Report v0.2, Appendix B, sources re-opened 2026-12-03); scope of the claim is stated where relevant.
- **OPEN** — unresolved; an action for the partners or a later phase.

This package makes no product, commercial, legal, equity, payment-provider, or partnership decisions, and it does not mark Phase 0 approved. Per the master context, no further attempts will be made to access the private Notion documents; the master context and `AGENTS.md` are the working source of truth. Items added or reworded by the v1.1 revision are marked "(v1.1)" where that helps the reviewer trace the change; everything unmarked is carried from v1.0. The v1.2 revision corrects repository-state references only (see its row in the revision history); it changes no requirement, decision or status.

---

## A. Product requirements summary

### A.1 Identity and vision

ROHI SYSTEM is an independent restaurant technology platform for the initial market of Mozambique (SUPPLIED). The long-term platform is intended to include: QR-code menus; customer ordering; a restaurant management dashboard; waiter order management; kitchen order management; digital bills; digital payments; reservations; POS integration; inventory management; sales reports and analytics; customer loyalty and promotions; staff and waiter management; and support for multiple restaurants and branches (SUPPLIED — the long-term list is a vision, not prototype scope; see section B).

### A.2 The governing architectural principle

**The prototype content is single-restaurant. The platform structure must be multi-tenant.** The product must be designed to support multiple independent restaurants even though the first prototype demonstrates only one restaurant, so that no major redesign is needed when additional restaurants join (SUPPLIED; also relayed by the independent reviewer from the product blueprint and reconciled in Technical Readiness Report v0.2, section 5). Formal recording of this direction by the partners remains pending (decision D-03; section C proposes ready-to-adopt recording text).

### A.3 The first prototype — agreed seven-step workflow (SUPPLIED)

1. **Manager** — configures the restaurant menu; creates and manages tables; manages menu categories and items.
2. **Customer** — scans the QR code at their table; opens the restaurant menu in a mobile browser; browses menu categories and items; adds items to an order; submits the order.
3. **Waiter** — receives the order; views its table and order details; manages the order's progress.
4. **Kitchen** — receives the order; accepts it; prepares the items; marks the order ready.
5. **Waiter** — sees that the order is ready; serves the customer.
6. **Bill** — the customer's order is reflected in the bill; the bill displays the appropriate order details and totals.
7. **Payment status** — the prototype demonstrates a simulated payment status; no real financial transaction is processed. A simulated payment is never represented as a real payment (SUPPLIED, reinforced by `AGENTS.md`).

Proposed acceptance criteria for each step are in section F (PROPOSED).

### A.4 Roles

Manager, customer, waiter, kitchen (SUPPLIED) — plus a platform-operator permission space separate from restaurant staff permissions (SUPPLIED; role and permission matrix in section D). Staff memberships belong to restaurants and may be assigned to branches; staff permissions are scoped to their restaurant (SUPPLIED).

### A.5 Market and operating context (Mozambique)

- Limited and inconsistent internet connectivity; mobile-data affordability constraints; low-end Android devices; restaurant Wi-Fi as a possible primary pilot connection; mobile-first customer experience; Portuguese-language UX; MZN currency presentation; local payment providers include M-Pesa, e-Mola and mKesh (SUPPLIED). Detailed, sourced requirements are consolidated in section J.
- Market research inputs cited by the master context — DataReportal internet-use estimates, a GSMA-based affordability estimate reported in October 2026, mobile-money provider and interoperability information, and a reported standard VAT rate of 16% — were re-verified with dated sources in Technical Readiness Report v0.2, Appendix B, and are carried into section J with their verification statuses. These are research inputs, not permission to hardcode legal or commercial assumptions (SUPPLIED).
- Legal and compliance questions are referred to qualified Mozambican counsel; the AI developer makes no independent legal conclusions (SUPPLIED).

### A.6 Governance and authority

- Two human partners are the project owners with final decision-making authority (SUPPLIED). Combined development capacity is approximately 80 hours per week (approximately 40 each); suitable development computers are available; the partners are not salaried hires in the initial cash budget (SUPPLIED). Partner ownership, IP, equity, profit-sharing, responsibilities and decision rights must be documented by the partners (SUPPLIED — not a matter for the AI developer).
- Proposed partner responsibilities (SUPPLIED): Partner A — technical/platform lead (architecture, technical decisions, data model, security, backend direction in later approved phases, technical review). Partner B — experience/frontend lead (UX, design system, responsive interfaces, customer and staff journeys, frontend acceptance). Both partners must review and approve important project decisions.
- Z.ai (this AI developer) prepares plans and implementation only within approved scope; ChatGPT independently verifies (review workflow in section H.6 and the master context section 14). AI tools make no product, commercial, legal, equity, payment-provider or partnership decisions (SUPPLIED).

### A.7 Budget and effort envelope

- Provisional initial cash envelope: approximately 56,760–123,860 MT — not approved spending and not a supplier quotation (SUPPLIED). Hosting and budget options with clearly identified cost assumptions are in section K.
- Earlier planning estimate for Phases 1–7: approximately 15–25 calendar weeks, excluding a real payment integration; an estimate, not a commitment, to be re-estimated with actual scope, review time and partner availability (SUPPLIED). The phase-by-phase breakdown and assumptions are preserved in Technical Readiness Report v0.2, section 15.

### A.8 Phase structure and current gate status

Eight phases, 0 through 7 (SUPPLIED; identical in `AGENTS.md`): Phase 0 product/project agreement; Phase 1 frontend foundation; Phase 2 frontend modules one at a time; Phase 3 frontend end-to-end acceptance and freeze; Phase 4 backend foundation; Phase 5 backend business modules; Phase 6 frontend/backend integration; Phase 7 hardening and pilot readiness. **Phase 1 is blocked until Phase 0 is approved in writing by both partners. No backend implementation during Phases 1–3 (SUPPLIED).** Repository state at the time of this revision (v1.2), verified by direct inspection of GitHub on 2026-12-03: branch `main` at commit `2ee47cf` — four commits in total (`b923e11` install `AGENTS.md` → `b7baa03` Technical Readiness Report v0.2 → `d22d633` closure package v1.0 → `2ee47cf` closure package v1.1); contents are `AGENTS.md` plus the two Phase 0 documents in `docs/phase-0/` — no application code, consistent with the gate. This v1.2 revision is delivered as the next commit on `main` immediately after `2ee47cf`; that commit's SHA is recorded in the GitHub Issue #1 delivery comment.

---

## B. Confirmed product scope and exclusions

"Confirmed" below means SUPPLIED in the master context v1.0 and consistent with `AGENTS.md` — i.e., the working source of truth for development. Formal recording of the scope direction (especially the multi-tenant platform direction) in the Phase 0 decision record remains partner decision D-03. Longer-term capabilities in B.2 are structural design considerations only; implementing any of them requires an approved phase and scope (per `AGENTS.md`).

### B.1 In scope for the first prototype

| Item | Detail | Status |
| --- | --- | --- |
| Seven-step operational workflow | Manager configuration; customer QR ordering; waiter management; kitchen preparation; service; bill; simulated payment status | SUPPLIED |
| Four roles in the prototype | Manager, customer, waiter, kitchen | SUPPLIED |
| Restaurant menu configuration | Categories, items (name, description, price in MZN, availability) | SUPPLIED (field-level detail PROPOSED in section G) |
| Table and QR management | Tables created and managed by the manager; per-table QR codes encoding the customer URL | SUPPLIED (URL scheme PROPOSED, section C) |
| Customer mobile-browser ordering | No customer application installation; scan → browse → order → bill | SUPPLIED |
| Digital bill | Reflects order details and totals | SUPPLIED |
| Payment status | Simulated only; explicitly labeled; no real financial transaction | SUPPLIED |
| Multi-tenant-shaped structure | Routes, API contract shape, and mock fixtures tenant-shaped from the start; exactly one restaurant populated | SUPPLIED (master context section 4) + PROPOSED implementation detail (section C) |

### B.2 Platform capabilities preserved structurally, built only after approval

Multiple restaurants and branches as a foundational platform capability (SUPPLIED); menus belong to restaurants; tables belong to branches; branch-specific menu overrides require an explicit decision (SUPPLIED; recommended default OFF until decided — D-15). The remaining long-term list — digital payments, reservations, POS integration, inventory, reports and analytics, loyalty and promotions, staff and waiter management — is preserved as vision only; per `AGENTS.md`, early capabilities are not implemented unless the relevant phase and scope are approved (SUPPLIED).

### B.3 Explicit exclusions and prohibitions (until the stated approval exists)

| Exclusion / prohibition | Source |
| --- | --- |
| No real payment processing in the prototype; a simulated payment is never represented as real | SUPPLIED; `AGENTS.md` |
| No backend implementation during Phases 1–3 | SUPPLIED; `AGENTS.md` |
| No dependency installation, application scaffolding, or application code before the relevant phase is approved | SUPPLIED; `AGENTS.md` |
| No physical server for the initial pilot unless an evidence-based approved decision changes this | SUPPLIED |
| No Redis, queues, or WebSockets until a demonstrated requirement justifies them; start with simpler order updates such as polling if suitable | SUPPLIED |
| No paid subscriptions, expensive hosting, unnecessary infrastructure, or premature microservices | SUPPLIED |
| No payment-provider selection, domain purchase, hosting purchase, repository rename/visibility change, or partner ownership/financial decisions by the AI developer | SUPPLIED (stop conditions, master context section 16) |
| No independent legal conclusions by the AI developer; legal questions go to qualified Mozambican counsel | SUPPLIED |

### B.4 Language, currency, and customer channel

Portuguese-first frontend is proposed; MZN currency formatting is required to validate; an internationalization layer should be considered from the beginning; the customer experience is mobile-browser QR ordering with no application installation (SUPPLIED). The Portuguese-only versus Portuguese-and-English decision is D-10 (OPEN; recommended default in section N).

---

## C. Multi-tenant architecture decision proposal

This section is the proposed Phase 0 decision record entry for D-03 (with D-15 as its configuration-model companion). It preserves the supplied product direction without change; the partners' formal recording is what converts it from proposal to decision.

### C.1 The decision proposed for recording (D-03)

Ready-to-adopt recording text for the partners:

> **Multi-tenant platform direction (proposed record).** ROHI SYSTEM is a multi-restaurant technology platform. Each restaurant is an independent tenant; a restaurant may have multiple branches; tables belong to branches; menus belong to restaurants; staff memberships belong to restaurants (with optional branch assignment) and permissions are scoped to the restaurant; platform-operator permissions are separate from restaurant staff permissions. The first prototype demonstrates one restaurant only. During the frontend-only phases, the prototype content is single-restaurant while the platform structure is multi-tenant: customer URL routes, API contract shapes, and mock fixtures are restaurant-scoped from the first draft, so adding restaurants later is a data and onboarding change, not a redesign.

Rationale: single-tenant shortcuts baked into URLs, API contracts, data shapes and UI structure while only one restaurant exists are exactly the artifacts that become permanent later (printed QR codes, published API paths, schema migrations). The reconciliation rule **"prototype content is single-restaurant; prototype structure is multi-tenant"** preserves the supplied direction at near-zero prototype cost (Technical Readiness Report v0.2, section 5).

### C.2 Domain model summary (conceptual)

| Relationship | Rule | Status |
| --- | --- | --- |
| Restaurant → tenant root | Each restaurant is an independent tenant; restaurant slug used in customer URLs | SUPPLIED |
| Restaurant → Branch | A restaurant may have multiple branches | SUPPLIED |
| Branch → Table | Tables belong to branches | SUPPLIED |
| Restaurant → Menu | Menus belong to restaurants; branch-specific overrides require an explicit decision (recommended default: OFF) | SUPPLIED + PROPOSED default |
| Restaurant → Staff membership | Staff memberships belong to restaurants and may be assigned to branches; permissions scoped to their restaurant | SUPPLIED |
| Platform operator | Separate permission space from restaurant staff permissions | SUPPLIED |
| Customer URL | `/r/{restaurant-slug}/t/{table-token}` proposed structure; final domain and QR URL scheme must be approved by the partners before any QR codes are printed | SUPPLIED structure + SUPPLIED approval condition |

### C.3 How restaurant and branch context is represented, by layer

| Layer | Representation from the first draft | Notes |
| --- | --- | --- |
| URL / QR | Customer QR encodes `/r/{restaurant-slug}/t/{table-token}`; a compact-code alternative (server resolves a short code to restaurant + branch + table) is acceptable if QR brevity wins | Final scheme decided with the domain (D-05) and configuration model (D-15) before anything is printed |
| API contract | Every resource restaurant-scoped in the first OpenAPI draft (`/restaurants/{restaurantId}/...`); no singleton endpoints | Phases 1–3 mock adapter serves one restaurant out of an array-shaped collection so the Phase 6 swap is shape-compatible |
| Data model | Tenant key `restaurant_id` on every tenant-scoped entity from the first Phase 4 schema; `branch` a first-class entity | Mock fixtures already collection-shaped with one populated tenant |
| Staff auth | Restaurant-scoped memberships; tokens carry restaurant scope; platform-operator role separate | RBAC per restaurant, never global |
| UI routing | `/r/{restaurant-slug}/...` segments reserved in the customer app from Phase 1; staff consoles take restaurant context from authentication, not the URL | Prevents a later restructure at negligible cost |

(Condensed from Technical Readiness Report v0.2, section 5.2; the master context section 4 supplies the same direction.)

### C.4 Architectural decisions needed now (Phase 0/1 boundary)

1. URL/QR scheme carrying restaurant context — decided with the domain (D-05) and configuration model (D-15), before anything is printed.
2. OpenAPI paths scoped per restaurant from the first draft (the Phase 1 contract artifact).
3. Restaurant route segments reserved in the frontend structure from Phase 1.
4. Multi-tenant-shaped mock fixtures in Phase 2 (restaurants/branches/tables modeled, one restaurant populated).
5. Per-restaurant theming tokens (logo, colors) as placeholder values from Phase 2 so per-restaurant branding is a value change, not a code change.
6. Domain strategy — single platform domain with restaurant path segments (recommended: shorter QRs, one certificate, no cross-origin fan-out) versus per-restaurant subdomains; recorded with D-05.
7. Deployment topology — one deployment serving all tenants (SaaS) at pilot scale; separate per-restaurant deployments explicitly not the model.

### C.5 Security and data-isolation requirements designed now, enforced from Phase 4 (SUPPLIED, master context section 4)

- Tenant-scoped database records; `restaurant_id` on tenant-scoped entities.
- Repository queries enforce tenant context.
- Role-based access control per restaurant.
- Cross-tenant access tests.
- Unguessable table tokens — generated with at least 128 bits of cryptographically secure randomness (CSPRNG; section I.1) — and protection against restaurant and menu enumeration.
- Audit events tagged with restaurant context.
- PostgreSQL row-level security considered as defense-in-depth.
- (v1.1) Platform-operator access to restaurant business data: none by default; exceptional support access only via the controlled-access procedure of section D.2 (documented reason, explicit authorization, minimum necessary data, time limit, audit record).

### C.6 Scope neutrality

Confirming the multi-tenant direction adds no prototype scope: the demo still exercises exactly one restaurant; only the structure of routes, contracts and fixtures is tenant-shaped. The estimated overhead (~0.5–1 week) is absorbed within the existing Phase 1–2 estimate ranges (Technical Readiness Report v0.2, section 15).

---

## D. Role and permission matrix

**Status: PROPOSED — planning-level.** This matrix drives Phase 1 UI structure and Phase 4/5 authorization design (gap G-04). The enforced permission model is designed and tested in Phase 4; nothing here is implemented now. All staff permissions are scoped to the staff member's restaurant (SUPPLIED); cross-restaurant access is denied by design. The customer has no account and no login — access is via the unguessable table token in the QR URL (SUPPLIED structure; PROPOSED enforcement from Phase 4; the token is generated with at least 128 bits of cryptographically secure randomness (CSPRNG) — section I.1). The platform-operator permission space is separate from restaurant staff permissions (SUPPLIED); platform administration grants no standing access to restaurant business data (D.2 — least privilege, revised in v1.1). Sections D.2–D.4 (added in v1.1) define the platform-operator access model and the complete order/bill workflow behind this matrix.

### D.1 Permission matrix (baseline summary)

Legend: **Y** = permitted; **R** = read-only view; **N** = not permitted; **own** = only the customer's own order/bill/table context. Every staff permission is restaurant-scoped.

| Capability | Manager | Waiter | Kitchen | Customer | Platform operator |
| --- | --- | --- | --- | --- | --- |
| Sign in to staff areas | Y | Y | Y | N (token entry, no account) | Y (separate console) |
| View published menu | R | R | R (prep view) | Y (own table's restaurant) | N |
| Create/edit/archive menu categories | Y | N | N | N | N |
| Create/edit menu items (name, description, price MZN, availability) | Y | N | N | N | N |
| Create/manage tables (within a branch) | Y | N | N | N | N |
| Generate/regenerate per-table QR codes | Y | N | N | N | N |
| Manage branches (create; assign tables) | Y | N | N | N | N |
| Branch-specific menu overrides | OFF by default; explicit partner decision required (D-15) | N | N | N | N |
| Manage staff memberships and role assignments (own restaurant) | Y | N | N | N | N |
| Submit an order | N | N | N | Y (from the scanned table) | N |
| Cancel own order (only while submitted; conditions per D.4) | N | N | N | Y | N |
| View incoming/active orders (own restaurant) | R (visibility) | Y | Y (prep view) | own only | N |
| Open order detail (table, items, quantities, notes) | R | Y | Y | own only | N |
| Mark order received (acknowledge submission) | Y (fallback) | Y | N | R (status view) | N |
| Accept an order | Y (fallback) | N | Y | R (status view) | N |
| Reject an order (recorded reason; D.4) | Y | Y | N (flags item unavailability) | N | N |
| Mark order preparing / ready | Y (fallback) | N | Y | R (status view) | N |
| Mark order served | Y (fallback) | Y | N | R (status view) | N |
| Cancel an order (recorded reason; conditions per D.4) | Y (any state before served) | Y (while submitted or received) | N | N (own order only, per the row above) | N |
| View bill (items, totals, VAT display) | R | Y | N | Y (own bill) | N |
| Issue the bill for a table (may combine the table's orders; D.4) | Y | Y (final split per partner review) | N | N | N |
| Void / correct an issued bill (recorded reason; D.4) | Y | N | N | N | N |
| View payment status (simulated; clearly labeled) | Y | Y | N | Y (own bill) | N |
| Set simulated payment status (demonstration control; D.4) | Y | Y | N | N (may initiate a simulated payment action) | N |
| View restaurant reports/analytics | future capability; not prototype scope | N | N | N | N |
| Manage restaurants (onboarding, platform configuration — platform administration, not restaurant business data; see D.2) | N | N | N | N | Y |
| Access another restaurant's business data | N — denied for all staff roles by design; cross-tenant negative tests from Phase 4 | N | N | N (own table context only) | N by default — exceptional support access only under the controlled-access procedure (D.2) |

Notes:

1. The waiter/kitchen split of order-state ownership follows the supplied seven-step workflow (waiter receives and manages progress and service; kitchen accepts, prepares, marks ready). The complete state machine — every transition, its responsible role, its conditions and its audit-logging requirement — is tabulated in D.4 below; the matrix above is the proposed baseline summary, finalized with the partners before Phase 4 (G-04).
2. "Set simulated payment status" exists only to demonstrate the simulated payment-status flow; the UI and API must label it simulated at all times (payment integrity rule, SUPPLIED). The status transition itself is staff-controlled (D.4).
3. Platform operator is not a prototype role; it exists so the permission model separates platform administration from restaurant staff permissions from the first design (SUPPLIED). Platform administration grants no standing access to restaurant business data (D.2).

### D.2 Platform-operator access model — least privilege (v1.1, replaces the v1.0 broad-access wording)

Platform administration is distinct from restaurant-level business operations. By default, a platform operator administers the platform — tenant (restaurant) provisioning and onboarding, platform configuration, platform-level monitoring and support tooling — and holds **no standing access to restaurant business data** (orders, bills, menu content, staff records of any specific restaurant). Tenant isolation is a fundamental architecture and security requirement (sections C.5 and I.4), not a convenience that operational needs may override.

Exceptional support access to restaurant business data ("controlled access") is permitted only when **all** of the following hold:

1. **Specific documented reason** — a recorded ticket/issue reference stating the problem to be resolved.
2. **Explicit authorization** — from an appropriate authority: for a restaurant's business data, that restaurant's owner/manager or, for the prototype/pilot where the partners operate the platform, a designated partner; the authorization is recorded before or contemporaneously with access.
3. **Minimum necessary data** — access scoped to the smallest data set needed for the stated reason (specific tenant and specific records; read-only unless a write is expressly required and authorized).
4. **Defined time limit** — access expires automatically after a defined, short window.
5. **Audit record** — who accessed what data, when, why, and under whose authorization; retained and reviewable.

**Revocation and review:** exceptional access is revoked on expiry, on completion, or on demand by the authorizing party; the partners (or a designated platform-security owner) periodically review the exceptional-access log and investigate anomalies.

Enforcement is designed now and enforced from Phase 4 with the rest of the permission model (gap G-04); during Phases 1–3 the mock permission layer reflects the same rule — platform-operator consoles never display restaurant business data. Nothing here is implemented now.

### D.3 Responsibilities for order, bill and payment actions (v1.1)

- **Customer** — submits the order; may cancel the own order only while it is still `submitted` (within the cancellation window); requests the bill; may initiate a simulated payment action in the prototype UX; performs no staff-side transitions.
- **Waiter** — marks the order received; rejects an order that cannot be fulfilled (reason recorded); cancels an order while `submitted` or `received` (reason recorded); marks the order served; issues the bill; sets the simulated payment status.
- **Kitchen staff** — accepts the order; marks it preparing and ready; flags item unavailability (which the waiter/manager records as a rejection); never issues bills, voids bills, changes payment status, or cancels orders.
- **Restaurant manager** — may act as fallback for any order transition in the own restaurant; may reject or cancel an order at any pre-served state with a recorded reason; issues bills; voids a bill for correction (reason recorded); sets the simulated payment status.
- **Platform administrator** — performs **no** order, bill or payment transition, ever. Restaurant business operations belong to restaurant staff; platform-operator involvement in a tenant's data is limited to the controlled-access procedure of D.2, which is diagnostic and read-limited by default.

### D.4 Order and bill workflow — state-transition table (v1.1; PROPOSED)

Order states: `submitted` → `received` → `accepted` → `preparing` → `ready` → `served` → `billed`, with the terminal alternatives `rejected` and `cancelled`. Bill states: `open` → `issued` → `paid (simulated)`, with the alternative `void`. Every transition in the tables below is recorded in the audit log (tenant-tagged) from Phase 4; during Phases 1–3 the mock layer applies the same machine, so illegal transitions are not reachable in the UI. The prototype continues to use **simulated payment status only** — this workflow introduces no real payment processing and no payment-provider integration (SUPPLIED).

**Order transitions**

| # | Current state | Permitted next state | Responsible role | Conditions / authorization required | Audit log |
| --- | --- | --- | --- | --- | --- |
| 1 | (—) customer submits | `submitted` | Customer | Valid table token; items available; quantity limits; rate limits from Phase 4 | Yes |
| 2 | `submitted` | `received` | Waiter (manager fallback) | Waiter acknowledges receipt (workflow step 3) | Yes |
| 3 | `submitted` | `cancelled` | Customer (own order) | Within the cancellation window, before the order is received | Yes |
| 4 | `submitted` / `received` | `rejected` | Waiter or manager | Order cannot be fulfilled (e.g., items unavailable — kitchen flags, staff records); reason recorded | Yes |
| 5 | `received` | `accepted` | Kitchen (manager fallback) | Kitchen confirms it will prepare the order (workflow step 4) | Yes |
| 6 | `submitted` / `received` / `accepted` / `preparing` | `cancelled` | Waiter (while `submitted` or `received`) or manager (any state before `served`) | Recorded reason (customer left, duplicate, incident); after `served`, orders are not cancelled — corrections use bill void/re-issue (B3) | Yes |
| 7 | `accepted` | `preparing` | Kitchen (manager fallback) | Preparation started | Yes |
| 8 | `preparing` | `ready` | Kitchen (manager fallback) | Preparation complete | Yes |
| 9 | `ready` | `served` | Waiter (manager fallback) | Order served to the table (workflow step 5) | Yes |
| 10 | `served` | `billed` | Waiter or manager (bill issuance) | Included in an issued bill for the table (see bill transitions below) | Yes |

**Bill transitions**

| # | Current state | Permitted next state | Responsible role | Conditions / authorization required | Audit log |
| --- | --- | --- | --- | --- | --- |
| B1 | `open` (table with served, unbilled orders) | `issued` | Waiter or manager | Bill issued for the table; may combine multiple orders of the same table session (itemized per order); totals recalculated from stored menu prices (AC-6.2) | Yes |
| B2 | `issued` | `paid (simulated)` | Waiter or manager | Simulated payment confirmed — demonstration control only; labeled simulated in UI and API; never a real financial transaction | Yes |
| B3 | `issued` | `void` | Manager | Correction before simulated-payment confirmation; reason recorded; a replacement bill may be re-issued | Yes |

**The seven clarifications required by the independent review:**

1. **Who may accept or reject an order?** The kitchen accepts (`received` → `accepted`, row 5). Rejection is performed by the waiter or the manager with a recorded reason (row 4); the kitchen flags unavailability but does not itself close an order.
2. **Who may cancel an order, under what conditions?** The customer may cancel the own order only while it is `submitted` and within the cancellation window (row 3). After that, cancellation is by the waiter (while `submitted`/`received`) or the manager (any state before `served`), always with a recorded reason (row 6). Served orders are corrected through bill void/re-issue, not cancellation. The kitchen cannot cancel.
3. **Who may mark an order preparing, ready or served?** The kitchen marks `preparing` and `ready` (rows 7–8); the waiter marks `served` (row 9). The manager may act as fallback for any of these in the own restaurant.
4. **Who may issue a bill?** The waiter or the restaurant manager, for a table of the own restaurant (B1).
5. **Can a bill combine multiple orders?** Yes — one bill may aggregate multiple orders of the same table session, itemized per order; each included order is marked `billed` (row 10).
6. **Who may change a simulated payment status?** Only restaurant staff: the waiter or manager sets `paid (simulated)` (B2). The customer may initiate a simulated payment action in the prototype UX, but the confirming transition is staff-controlled. The platform operator never changes payment status.
7. **Which transitions are prohibited?** Every transition not listed above: no backward state changes (except the documented cancellation/void paths); no skipped states (e.g., `submitted` directly to `served`); the customer cannot accept, reject, prepare, serve, issue bills or change payment status; the kitchen cannot issue or void bills or change payment status; the platform operator performs no order, bill or payment transition at all (D.3). Rejected, cancelled and void records are never silently deleted — they are retained with their reason and audit trail.

---

## E. UX screen inventory

**Status: PROPOSED (planning exercise; no application code).** The inventory follows the master context section 13 (SUPPLIED list of screens). Twenty-three screens across four roles. Wireframes and Portuguese UI copy are Phase 1–2 deliverables owned by Partner B (gap G-02 residual); the route map in Technical Readiness Report v0.2, section 12 is the starting structure for the customer and staff routes.

### E.1 Customer (mobile browser; entry via QR scan; no login) — 7 screens

| # | Screen | Purpose and key elements |
| --- | --- | --- |
| C-1 | QR landing / menu page | Opens from the scanned QR URL `/r/{restaurant-slug}/t/{table-token}`; identifies restaurant and table; lightweight first load |
| C-2 | Menu category navigation | Browse categories; category headers in Portuguese; fast switching; connectivity-tolerant loading states |
| C-3 | Menu item detail | Name, description, price in MZN, availability; optional photo (image strategy is a Phase 0/1 decision — Technical Readiness Report v0.2, section 9) |
| C-4 | Cart | Added items, quantities, optional notes, running total in MZN, submit action |
| C-5 | Order confirmation | Order reference, table identifier, submitted items; reassurance on weak connectivity |
| C-6 | Order status | Live status of the submitted order (submitted → received → accepted → preparing → ready → served, per D.4); polling-based updates |
| C-7 | Bill | Itemized bill for the table/order, totals, VAT display per D-14, simulated payment status clearly labeled |

### E.2 Manager (staff console; authenticated) — 6 screens

| # | Screen | Purpose and key elements |
| --- | --- | --- |
| M-1 | Login | Staff authentication (manager role) |
| M-2 | Overview | Status summary: tables, active orders, menu state |
| M-3 | Menu categories | List, create, edit, archive categories |
| M-4 | Menu items | List, create, edit items: name, description, price (MZN), category, availability |
| M-5 | Tables | Create and manage tables per branch (number/label, active state) |
| M-6 | QR management | Generate per-table QR codes; print sheets; regenerate tokens |

### E.3 Waiter (staff console; authenticated) — 5 screens

| # | Screen | Purpose and key elements |
| --- | --- | --- |
| W-1 | Login | Staff authentication (waiter role) |
| W-2 | Active orders | Queue of orders with table identifier, items, time received |
| W-3 | Order detail | Full order contents, table, notes, progress actions |
| W-4 | Ready-to-serve status | Clear indication of kitchen-ready orders awaiting service |
| W-5 | Table/order management | Manage order progress states across assigned tables |

### E.4 Kitchen (staff console; authenticated; pass-through readability) — 5 screens

| # | Screen | Purpose and key elements |
| --- | --- | --- |
| K-1 | Login | Staff authentication (kitchen role) |
| K-2 | Incoming orders | New orders to accept |
| K-3 | Accepted orders | Accepted and queued for preparation |
| K-4 | Preparing orders | Items in preparation |
| K-5 | Ready orders | Marked ready; visible to waiters |

Notes: staff consoles are responsive for desktop/tablet use in-restaurant; the customer flow is strictly mobile-browser (SUPPLIED mobile-first). Staff target devices are part of gap G-14/G-06 (test device matrix, including a low-end Android device). The kitchen board should use oversized fonts for pass-through readability (Technical Readiness Report v0.2, section 12 conventions).

---

## F. Seven-step prototype acceptance criteria

**Status: PROPOSED.** These criteria give Phase 3's "test the complete workflow / validate role-specific experiences / fix defects / freeze the approved frontend" something concrete to accept against (gap G-03). They are written for the frontend-only prototype (Phases 1–3, mock data) and remain valid for the integrated system in Phase 6. They require partner approval before they become the acceptance baseline; wording refinements are expected at review.

### F.1 Step 1 — Manager configures

- **AC-1.1** The manager can sign in and reach the management console.
- **AC-1.2** The manager can create, edit and archive menu categories.
- **AC-1.3** The manager can create and edit menu items with name, description, price in MZN, category and availability.
- **AC-1.4** The manager can create and manage tables (identifier/label) within a branch.
- **AC-1.5** The manager can generate a per-table QR code encoding the customer URL `/r/{restaurant-slug}/t/{table-token}`; each table's token is unique across the platform and is generated with at least 128 bits of cryptographically secure randomness (CSPRNG) — unguessable and never sequential (design-level; requirements in section I.1). The manager can regenerate (rotate) a table's token, which revokes the previous one (M-6; I.1).
- **AC-1.6** Menu and table changes are reflected in the customer-facing views.

### F.2 Step 2 — Customer scans and orders

- **AC-2.1** Scanning the QR code opens the restaurant menu in a mobile browser without installing anything.
- **AC-2.2** The customer can browse menu categories and items, with prices formatted in MZN.
- **AC-2.3** The customer can view item details.
- **AC-2.4** The customer can add items (with quantity, optional note) to a cart and see a running total.
- **AC-2.5** The customer can submit the order and receives a confirmation with an order reference.
- **AC-2.6** The customer pages respect the connectivity budget (proposed initial targets in section J; confirmed with G-06).

### F.3 Step 3 — Waiter receives and manages

- **AC-3.1** The order appears in the waiter's active-orders queue with table identifier, items, quantities, notes and time received.
- **AC-3.2** The waiter can open the order detail and see its full contents.
- **AC-3.3** The waiter can mark the order received and later served, following the state machine proposed in section D.4.
- **AC-3.4** Staff views expose no data of another restaurant (structural in Phases 1–3; enforced and negatively tested from Phase 4).

### F.4 Step 4 — Kitchen prepares

- **AC-4.1** The kitchen receives the order on its incoming-orders screen.
- **AC-4.2** The kitchen can accept the order.
- **AC-4.3** The kitchen can mark the order as preparing and then as ready.
- **AC-4.4** The ready state becomes visible to the waiter without a manual relay.

### F.5 Step 5 — Waiter serves

- **AC-5.1** The waiter sees a ready-to-serve indication for the order.
- **AC-5.2** The waiter marks the order served, and the served state is recorded.

### F.6 Step 6 — Bill

- **AC-6.1** The bill reflects all ordered items with quantities and unit prices, and correct totals for the table/order.
- **AC-6.2** Totals are computed from the stored menu prices (server-side recalculation once the backend exists; in Phases 1–3 the mock computes from the same single source).
- **AC-6.3** The bill's VAT display follows decision D-14 (proposed default: IVA-inclusive display at the verified 16% standard rate, subject to business and legal verification).
- **AC-6.4** All amounts are formatted as MZN (pt-MZ locale).

### F.7 Step 7 — Payment status (simulated)

- **AC-7.1** The payment status is displayed as simulated, explicitly labeled in the UI (e.g., "Pagamento simulado" / "Simulated payment").
- **AC-7.2** No real financial transaction occurs; no payment provider is contacted.
- **AC-7.3** The simulated status transitions are visible to the customer and staff.
- **AC-7.4** Nothing in the UI, copy or API responses represents a simulated payment as a real payment (payment integrity rule, SUPPLIED).

### F.8 Workflow-level criteria (Phase 3 gate)

- **AC-W.1** The complete seven-step flow passes end-to-end across all four roles, on the target device matrix (G-14), including a low-end Android profile.
- **AC-W.2** Role-specific experiences are validated (each role sees only what its role requires).
- **AC-W.3** All UI text is Portuguese (subject to D-10); currency is MZN throughout.
- **AC-W.4** The order state machine permits no illegal transitions (design-level; tested from Phase 3/5).
- **AC-W.5** Loading, empty and error states are implemented for every data view (conventions; Technical Readiness Report v0.2, section 12).

---

## G. Conceptual entity inventory

**Status: PROPOSED (planning exercise; no application code, no schema).** The fourteen entities named in the master context section 13. The formal data model, keys and migrations are Phase 4 work owned by Partner A (gap G-05). Tenancy column shows the multi-tenant shape required from the first design (SUPPLIED direction).

| Entity | Purpose | Key conceptual attributes / relationships | Tenancy |
| --- | --- | --- | --- |
| Platform operator | Operates the platform; separate permission space | Platform-level account; not restaurant staff; no standing access to restaurant business data (D.2) | Platform |
| Restaurant | Tenant root | name, slug (used in URLs), status | Tenant root |
| Branch | Physical site of a restaurant | name, location, belongs to restaurant | Tenant (restaurant_id) |
| Staff membership | A staff member's membership in a restaurant | role, optional branch assignment, belongs to restaurant | Tenant (restaurant_id) |
| Role | Staff role: manager, waiter, kitchen (platform operator separate) | permissions scoped per restaurant | Tenant-scoped evaluation |
| Table | A dining table in a branch | label/number, active state, belongs to branch (hence restaurant) | Tenant (via branch) |
| Table token | Unguessable per-table identifier in the QR URL | generated with ≥128 bits of cryptographically secure randomness (CSPRNG); non-sequential; restaurant-scoped; revocable and rotatable (I.1) | Tenant (via table) |
| Menu | The restaurant's menu | belongs to restaurant; publishing state | Tenant (restaurant_id) |
| Menu category | Grouping of menu items | name, sort order, belongs to menu/restaurant | Tenant (restaurant_id) |
| Menu item | An orderable item | name (PT), description, price (MZN), availability, category | Tenant (restaurant_id) |
| Order | A customer order from a table | table, branch, items, state: submitted → received → accepted → preparing → ready → served → billed (plus rejected/cancelled, per D.4); payment status reference | Tenant (restaurant_id) |
| Order item | A line of an order | menu-item snapshot (name, unit price), quantity, optional note | Tenant (via order) |
| Bill | The bill for a table's order(s) | order reference, itemization, totals, VAT display per D-14 | Tenant (restaurant_id) |
| Payment status | Simulated payment state attached to the bill | simulated: e.g., pending → paid (simulated); transitions set only by restaurant staff (D.4); explicitly labeled; never real | Tenant (via bill) |

Notes: (1) The order-item snapshot keeps historical bills correct if the menu changes later (price captured at order time) — a PROPOSED design rule for Phase 4. (2) "Payment status" is modeled as a value/state object on the bill in the prototype; whether it becomes a first-class table is a Phase 4 data-model decision. (3) Customer accounts are deliberately absent: the flow needs none, which is also the strongest privacy posture while data-protection law is in flux (Technical Readiness Report v0.2, section 13 / R-07).

---

## H. Proposed frontend and backend architecture

**Status: PROPOSED (consolidated from Technical Readiness Report v0.2, sections 9, 11, 12, 14, 15, and the master context section 5).** All stack choices remain proposals until Phase 0 approval; no dependencies installed, no scaffolding created (SUPPLIED rule).

### H.1 Architecture shape

- **Modular monolith, not microservices** (SUPPLIED). One deployment serves all tenants at pilot scale; separate per-restaurant deployments are explicitly not the model (Technical Readiness Report v0.2, section 5.3).
- **Frontend now, backend later.** Phases 1–3 build the full ordering experience against a typed **mock adapter** behind a stable contract; Phase 4+ builds the real API; Phase 6 swaps the adapter for the real client. This respects "no backend during Phases 1–3" while eliminating throwaway work (Technical Readiness Report v0.2, C-04 resolution).
- **OpenAPI contract first.** The Phase 1 contract artifact is restaurant-scoped from the first draft (`/restaurants/{restaurantId}/...`), implemented by the mock adapter; the future NestJS API implements the same contract (section C.3).

### H.2 Frontend proposal (Phases 1–3)

| Area | Proposal |
| --- | --- |
| Framework | Next.js + React + TypeScript (strict) |
| Styling / UI | Tailwind CSS + shadcn/ui + Lucide icons |
| Forms / validation | React Hook Form + Zod (Zod schemas as the single validation source, later reused server-side) |
| Testing | Vitest + React Testing Library (units/components); Playwright (end-to-end, device emulation for low-end Android profiles) |
| i18n | Internationalization layer from Phase 1; Portuguese default; English only if D-10 approves |
| Currency | MZN formatting via pt-MZ locale; validated in unit tests |
| Order updates | Polling (simple, connectivity-tolerant); SSE/WebSockets only if a demonstrated requirement justifies them |
| Rendering | Customer menu pages as static/pre-rendered as possible; client components for interactivity — resilience for weak connectivity |
| Images | Compression, lazy loading, small placeholders; text-first menus default; whether photos are in pilot scope is an explicit decision |
| Route structure | `/r/:restaurantSlug/t/:tableToken` (customer scan entry; token per I.1); `/r/:restaurantSlug/order/:orderId`; `/r/:restaurantSlug/bill/:billId`; `/staff/login`; `/staff/waiter`; `/staff/kitchen`; `/manage`, `/manage/menu`, `/manage/tables` (route map from Technical Readiness Report v0.2, section 12) |
| State | Minimal: URL state + component state; no global store in Phases 1–3 |
| Quality floors | Loading/empty/error states for every data view; accessibility floors (contrast ≥ 4.5:1, tap targets ≥ 44 px, oversized kitchen-board text); payload budget for the customer menu page (indicative: well under ~150 KB gzipped for JS+CSS, images excluded and lazy-loaded) |

### H.3 Backend proposal (Phase 4+, not before)

Node.js + NestJS + TypeScript; PostgreSQL (relational menu/order/bill data); REST with OpenAPI (same contract the mock implements); authentication (staff) and role-based authorization per restaurant; tenant isolation per section C.5; audit log from Phase 4. Redis, queues, WebSockets only when justified by a demonstrated requirement (SUPPLIED).

### H.4 Payment adapter boundary

A module interface that today returns only clearly-labeled simulated status and later isolates any real provider integration (M-Pesa, e-Mola, mKesh or a gateway) behind the same boundary. Real payment integration is separately approved scope, never the prototype's (SUPPLIED; stop condition honored — no payment provider chosen).

### H.5 Testing strategy (phase-mapped, condensed)

Phase 1: CI bootstrap (GitHub Actions, free on public repositories — still requiring partner approval per the no-paid-services rule), lint + typecheck + unit tests (MZN formatting, i18n key completeness). Phase 2: component tests, form-validation tests, mock-adapter contract tests. Phase 3: Playwright end-to-end for the full seven-step flow across roles, device emulation, accessibility smoke checks, frozen regression baseline, partner UAT script. Phase 4: OpenAPI contract tests, Nest integration tests, authentication/RBAC negative tests, cross-tenant isolation negative tests. Phase 5: order state-machine and bill arithmetic tests. Phase 6: end-to-end against the real API, failure modes. Phase 7: security checklist review (OWASP ASVS level 1 baseline), small load test, pilot dry-run. Test data policy: seeded fixtures only; no real personal data (Technical Readiness Report v0.2, section 14).

### H.6 Review workflow (ChatGPT as independent reviewer; SUPPLIED master context section 14)

1. Z.ai prepares a plan → 2. ChatGPT reviews the plan → 3. Partners approve the scope → 4. Z.ai implements only the approved scope → 5. Z.ai creates a reviewable pull request or supplies a complete diff → 6. ChatGPT reviews the implementation → 7. Z.ai fixes review findings → 8. Partners approve merging and the next phase. No automatic merging or deployment. Z.ai never claims ChatGPT has approved work unless it has actually reviewed it. Decision D-08 formalizes cadence and pass criteria (recommended default in section N); the workflow itself is supplied and this delivery follows it (plan-review before implementation).

---

## I. Security and privacy requirements

**Status: PROPOSED for enforcement design; requirements for later backend implementation are SUPPLIED (master context section 4). Nothing here is implemented now.**

### I.1 Customer-facing surface (unauthenticated by design) — table-token requirements revised in v1.1 (Finding 3)

- **Token randomness:** table tokens are generated with **at least 128 bits of cryptographically secure randomness (CSPRNG)** — never predictable, never sequential. This floor applies throughout this package and **supersedes the earlier 64-bit wording** (v1.0 of this package, and section 5.4 of Technical Readiness Report v0.2, which is preserved unchanged per the tasking and will be aligned at its next revision). Tokens remain enumerate-resistant and scoped per restaurant.
- **Revocation and rotation:** a table token can be revoked (table retired, suspected compromise) and rotated (regenerated for the same table) by the restaurant manager; rotation invalidates the previous token, and affected printed QR codes are re-issued (printed-code constraint R-04; decision window D-05).
- **Secure storage and transmission:** tokens travel over HTTPS only; are stored hashed or encrypted at rest where feasible (from Phase 4); are never logged in plain text; and never appear in analytics, error reports, or any URL other than the customer QR URL itself.
- **Rate limiting and abuse protection:** once the API exists — rate limiting on table-token validation and order submission; exponential backoff/lockout on repeated invalid tokens; monitoring for enumeration attempts against restaurant and menu resources.
- **Token scope:** a table token grants access only to that table's session — the restaurant's published menu, ordering for that table, and the table's bill. It must not encode or expose sensitive restaurant or customer information: no customer personal data and no internal identifiers beyond the opaque token value itself.
- HTTPS only; content-security-policy baseline; no third-party trackers in the pilot.
- No customer personal data collected — the seven-step flow needs none; also the strongest privacy posture while data-protection law is in flux.

### I.2 Staff and management surface

- Authentication with httpOnly secure-cookie sessions; sane expiry; no default/seed credentials in any environment.
- Role-based authorization enforced server-side only (client-side checks are UX, never security).
- Audit log for menu/price changes and authentication events from Phase 4; audit events tagged with restaurant context (SUPPLIED). Every order and bill state transition is audit-logged (section D.4), and every exceptional platform-operator access is audit-logged with its reason and authorization reference (section D.2) — both from Phase 4.

### I.3 Application and data

- Validation on both client (UX) and server (trust boundary) from the same Zod-derived rules; the server never trusts client-computed prices or bill totals — recalculated from stored menu data.
- Secrets only via environment variables/secret management, never in the repository; `.gitignore` and scanning before first code commit; lockfiles pinned; dependency additions reviewed.
- Data minimization and a stated retention window for orders/bills; backups once real data exists; per-tenant export and deletion relevant to the pending data-protection bill.

### I.4 Tenant isolation (enforced from Phase 4; SUPPLIED, section C.5)

Tenant-scoped database records; `restaurant_id` on tenant-scoped entities; repository queries enforce tenant context; RBAC per restaurant; cross-tenant access tests; table tokens generated with at least 128 bits of cryptographically secure randomness (CSPRNG; I.1); anti-enumeration of restaurants and menus; audit events tagged with restaurant context; platform-operator access to tenant data only through the controlled-access procedure (D.2); PostgreSQL row-level security as defense-in-depth.

### I.5 Payment integrity

Simulated payment status labeled "simulated/simulada" in the UI and API responses; the adapter boundary isolates future real integrations; no real financial transaction in the prototype (SUPPLIED).

### I.6 Mozambique legal baseline (reworded in v1.1 — Finding 5: verified publication facts are separated from obligations that require legal interpretation; conclusions belong to counsel — D-09)

- No comprehensive personal-data protection law in force as of 2026-12-03; the draft Personal Data Protection Law was approved by the Council of Ministers on 4 March 2026, announced as submitted to Parliament on 11 March 2026, and awaits the Assembly vote; a National Data Protection Authority is planned by 2030 (VERIFIED as publication/status facts per Technical Readiness Report v0.2, Appendix B.4). What the eventual law will require of ROHI SYSTEM is an open legal question for counsel.
- Cybersecurity Law 13/2026 and Cybercrime Law 14/2026 are published and in force since 29 September 2026 with no transitional period (VERIFIED as publication facts, v0.2 Appendix B.4). Secondary legal commentary describes security duties, incident-reporting duties and corporate criminal liability; however, **the specific obligations — including any incident-reporting deadlines and their form — and the applicability of these laws to a platform like ROHI SYSTEM depend on implementing regulations and legal interpretation and are not asserted here as confirmed requirements.** These are open legal questions for qualified Mozambican counsel (D-09), tracked by the new monitoring item G-16. No compliance or non-compliance claim is made.
- Data-centre and cloud-computing regulations and the INTIC registration/licensing regime for digital platform operators exist (VERIFIED as publication facts, v0.2 Appendix B.4); their applicability to ROHI SYSTEM requires qualified legal confirmation (D-09) and is not asserted here.
- Electronic Transactions Law 03/2017 and related sectoral instruments apply to electronic transactions generally (VERIFIED as publication facts, v0.2 Appendix B.4); their specific requirements for ROHI SYSTEM are for counsel.
- **Regulatory monitoring (new in v1.1 — gap G-16):** monitor implementing regulations, guidance and enforcement practice under Laws 13/2026 and 14/2026, the data-protection bill's passage, and cloud/INTIC developments; route findings to D-09.
- **A formal legal and compliance review by qualified Mozambican counsel remains required before any production deployment** — in particular before the backend stores real operational data or the platform is commercialized (G-10; D-09; master context: assess applicable cybersecurity, cybercrime, data-protection, cloud and electronic-transaction requirements before processing real customer data or launching commercially — SUPPLIED). Privacy-by-design now and minimal customer data remain the posture regardless of how the legal questions resolve.

---

## J. Mozambique connectivity and device requirements

**Status: market facts VERIFIED with dated sources (Technical Readiness Report v0.2, Appendix B, re-opened 2026-12-03); design requirements SUPPLIED; numeric NFR targets PROPOSED pending G-06 partner confirmation.**

### J.1 Verified market context (sources and scopes in v0.2 Appendix B)

| Fact | Status | Source (date) |
| --- | --- | --- |
| 7.57M internet users; 20.5% penetration at end-2026; population 36.9M | Verified fact | DataReportal, Digital 2027: Mozambique (accessed 2026-12-03) |
| 7.12M users; 19.8% penetration (2025 data) | Verified fact | DataReportal, Digital 2026: Mozambique (published 2025-11-08) |
| Only ~15% of Mozambicans can afford mobile internet; ~90% network coverage (questioned by experts); >80% of the population lives on under USD 3/day | Reported claim | 360 Mozambique (2026-10-07), GSMA data presented by the Global Digital Inclusion Partnership — an order-of-magnitude indicator, not an audited statistic |
| M-Pesa (Vodacom), e-Mola (Movitel), mKesh (Tmcel); interoperable through SIMOrede since 1 July 2022; 494,955 mobile-money agents in Q2 2026 | Verified fact / verified single-secondary-source | Omno (updated 2026-10-29); FurtherAfrica citing Banco de Moçambique (2026-10-01) |
| Standard IVA rate 16% (5% reduced rate for certain services; 0% for certain goods) | Verified fact | PwC Worldwide Tax Summaries — Mozambique (accessed 2026-12-03); Omno (2026-10-29) |

### J.2 Design requirements (SUPPLIED, master context section 6)

- Mobile-first customer experience; no customer application installation.
- Design for limited and inconsistent internet connectivity; mobile-data affordability; low-end Android devices.
- Restaurant Wi-Fi as a possible primary pilot connection.
- Portuguese-language UX; MZN currency presentation.
- Local payment provider options exist (M-Pesa, e-Mola, mKesh) — for a later, separately approved real-payment scope; no provider chosen now.

### J.3 Proposed initial non-functional targets (PROPOSED — for partner confirmation via G-06)

| Target | Proposed initial value | Rationale |
| --- | --- | --- |
| Customer menu page payload (JS+CSS, gzipped) | Well under ~150 KB; images excluded and lazy-loaded | Weak-connectivity first load; market context above |
| Customer first meaningful render | Fast on a low-end Android profile over a 3G-class connection — measured, not asserted, from Phase 1 | Device reality in the pilot market |
| Offline/degraded tolerance | Graceful loading/error/retry states on every data view; no lost cart on transient refresh; polling intervals tuned for weak links | Connectivity inconsistency |
| Staff consoles | Responsive desktop/tablet; oversized kitchen text | In-restaurant use |
| Target device matrix | At least one real low-end Android device in the test matrix from Phase 3 (G-14); Playwright device emulation in CI from Phase 1 | The most likely customer and staff device class |

These are planning defaults, not committed NFRs; gap G-06 (target devices, browsers, connectivity, offline tolerance, payload budget, latency) closes when the partners confirm them.

---

## K. Hosting and budget options

**Status: options PROPOSED for decision D-04; prices INDICATIVE ONLY — verified from public pricing pages on 2026-12-03, subject to change, not supplier quotations; no hosting purchased, no subscriptions created (stop conditions honored).** The provisional cash envelope 56,760–123,860 MT is not approved spending (SUPPLIED). Cost ceilings in MZN must account for USD-denominated cloud pricing and exchange-rate movement; the applicable rate is to be confirmed at decision time (no rate is assumed here).

### K.1 Hosting option shapes (decision D-04; region with measured good latency to Maputo preferred — measure in pilot)

| Option | Shape | Indicative entry cost (accessed 2026-12-03) | Trade-offs / assumptions |
| --- | --- | --- | --- |
| 1. Managed frontend PaaS | Next.js app on a managed platform (e.g., Vercel-class) | Hobby tier USD 0 (prototype/dev); Pro USD 20/month platform fee (Vercel pricing page; includes one deploying seat + USD 20 usage credit) | Lowest ops burden; usage-based overages possible; free-tier terms for commercial use must be checked at decision; region availability to be verified |
| 2. Managed VM / small cloud server | Modular monolith on a shared-vCPU cloud server | Hetzner-class entry servers ≈ EUR 5.49–6.49/month excl. VAT (1 vCPU/1 GB class); DigitalOcean-class basic droplets from USD 4/month (effective January 2026) | More control, more ops; EU/US entry regions may add latency to Mozambique — measure before committing; backups add ~20% |
| 3. Option 1 or 2 + managed PostgreSQL | For Phase 4+ | Managed Postgres entry tiers ≈ USD 15–25/month class (DigitalOcean-managed DB from ~USD 15/month per third-party 2026 summaries; Supabase Pro USD 25/month, includes USD 10 compute credit); Supabase/Neon free tiers exist for dev | Database on the free/low tier for pilot scale; scale with evidence |

All figures are public-list prices captured on 2026-12-03 from provider pricing pages (Vercel, Hetzner, DigitalOcean, Supabase) or third-party 2026 summaries as marked; they are indicative anchors for budgeting, not quotations, and must be re-verified at decision time. No recommendation between providers is made here — that is decision D-04 for the partners (recommended default in section N).

### K.2 Budget envelope and cost discipline

- Provisional initial cash envelope: approximately 56,760–123,860 MT (SUPPLIED) — not approved spending, not a supplier quotation; re-estimate with actual scope, review time and partner availability.
- Cost-discipline rules (SUPPLIED): no paid subscriptions without approval; no expensive hosting without justification; no physical server purchases without an approved business case; no unnecessary infrastructure; no premature microservices. Cloud-first for the pilot (SUPPLIED).
- Recurring items to budget at D-04: hosting (option shapes above), domain registration (D-05), and — before any real payments scope — provider/compliance costs. Partner time (approximately 80 hours per week combined, SUPPLIED) is not cash spending in the initial budget; partners' ownership/IP/equity arrangements are documented by the partners, not by the AI developer.
- One-off pre-code items are documentation-only (this package); no CI spend is required for public-repository GitHub Actions free tier at Phase 1 (still subject to partner approval, D-13).

---

## L. Updated gap register

Severity definitions (consistent with Technical Readiness Report v0.2): **Blocker** = must be resolved to close Phase 0; **High** = must be resolved before or during the phase shown; **Medium** = needed, but tolerable if scheduled. Classifications are the AI developer's recommendation; the partners confirm them. Deadlines are gate-relative (no calendar dates are invented here). "This package" column records what changed with the master context v1.0 and this closure package — a proposal does not by itself resolve a gap (per the master context: do not assume a gap is resolved just because a recommendation has been made).

| ID | Gap (updated status) | Severity | Owner | Deadline | Change with this package / master context |
| --- | --- | --- | --- | --- | --- |
| G-01 | AI developer access to the private Notion source documents or an authorized source of project requirements | **Mitigated for Phase 0** (was Blocker) — residual: Medium | Partners (D-01) | Record the durable source at Phase 0 close | Master context v1.0 (2026-12-03) supplies the project context self-contained and instructs the developer to use it plus `AGENTS.md` as the working source of truth; no further Notion access attempts will be made (SUPPLIED). Residual action: commit the master context (or its agreed successor) into the repository as the durable record |
| G-02 | UX artifacts: agreed user flows, screen inventory, wireframes, UI copy | High (Phase 0-level blocker remains: partner approval of the UX agreement) | Partner B + Partners | Phase 0 close (approval); wireframes/UI copy by Phase 1–2 | Screen inventory proposed (section E); user flows follow the supplied seven-step workflow; wireframes and Portuguese UI copy remain open for Partner B |
| G-03 | Acceptance criteria for the seven-step prototype workflow | High | Partners + AI dev | Proposed at Phase 0; enforced at Phase 3 | Proposed in section F — awaiting partner approval to become the acceptance baseline |
| G-04 | Role and permission matrix for manager, waiter, kitchen, customer | High | Partners + AI dev | Phase 1 (informal); Phase 4 (enforced) | Proposed in section D — v1.1 adds the complete order/bill workflow (D.4) and the platform-operator controlled-access model (D.2); awaiting partner approval; enforced model designed at Phase 4 |
| G-05 | Formal entity inventory and data model | Medium | Partner A (AI dev proposes) | Phase 2 (informal); Phase 4 (formal) | Conceptual entity inventory proposed (section G); formal model is Phase 4 work |
| G-06 | Non-functional requirements: target devices, browsers, connectivity, offline tolerance, payload budget, latency | High | Partners + AI dev | Phase 1 | Proposed initial targets in section J — awaiting partner confirmation; device matrix overlaps G-14 |
| G-07 | Hosting provider, region, monthly budget ceiling | High | Partners (D-04) | Before first deployment (Phase 4 latest; optional earlier demo hosting) | Option shapes with indicative costs in section K; decision open |
| G-08 | Domain name and ownership | High | Partners (D-05) | Before any QR codes are printed (Phase 2+) | Unchanged; QR URL scheme proposed (section C) so codes carry restaurant context whenever printed |
| G-09 | Pilot restaurant agreement: Wi-Fi, devices, staff training, testing window | High | Partners (D-06) | Phase 7 latest; earlier is better | Unchanged; informs the operative NFRs (section J) |
| G-10 | Legal and privacy baseline reviewed with local counsel | Medium (time-sensitive: 2026 laws already published and in force) | Partners + counsel (D-09) | Before real customer data is processed or commercial launch (backend go-live at the latest) | Verified publication facts consolidated in section I.6 — v1.1 wording separates facts from obligations requiring legal interpretation; engagement of counsel still open; monitoring added as G-16 |
| G-11 | Formal partner sign-off procedure for phase gates | **Blocker** (upgraded from Medium with rationale: it is the mechanism by which Phase 0 itself is closed auditable) | Partners (D-07) | Phase 0 close | Recommended default proposed (section N, D-07); once adopted it closes itself and gates everything after |
| G-12 | Approved branding assets | Medium | Partners (D-11) | Phase 2 | Neutral interim styling acceptable; per-restaurant theming tokens as placeholders (section C.4) |
| G-13 | Portuguese-only vs Portuguese-and-English decision | Medium | Partners (D-10) | Phase 1 (i18n foundation) | Recommended default proposed (section N) |
| G-14 | Test device matrix, including access to a low-end Android device | Medium | Partner B + Partners | Phase 3 (acquire the device earlier) | Proposed target matrix in section J.3 |
| G-15 | Synchronization of outdated repository references in some Notion documents | Medium | Partners + reviewer | Before Phase 0 close | Unchanged; canonical reference text exists (v0.2 G-15); the developer demonstrably cannot edit those documents, so the partners or reviewer apply the corrections and list them for the record |
| G-16 (new in v1.1) | Monitoring of implementing regulations, guidance and enforcement practice for Cybersecurity Law 13/2026, Cybercrime Law 14/2026, the draft data-protection law, and cloud/INTIC regimes | Medium | Partners + AI dev (monitoring); counsel (interpretation, D-09) | Continuous through Phase 7; formal review before backend go-live | Added by the v1.1 revision (Finding 5): section I.6 separates verified publication facts from obligations requiring legal interpretation; no incident-reporting deadline or applicability is asserted |

**Closure blockers after this package: G-02 (partner approval of the Phase 0-level UX agreement: sections E/F/D), G-11 (define and exercise the sign-off ritual), plus the durable recording actions D-01/D-02/D-03 and the G-15 correction pass.** Everything else is scheduled by phase, not blocking closure.

---

## M. Updated technical risk register

Carried from Technical Readiness Report v0.2, section 8 (IDs stable), with updates from the master context v1.0; one new risk (R-13). Likelihood (L) / impact (I) qualitative. None of these argues against the proposed scope.

| ID | Risk | L | I | Mitigation | First relevant phase | Update |
| --- | --- | --- | --- | --- | --- | --- |
| R-01 | Customer connectivity and data cost (internet penetration 20.5% at end-2026, VERIFIED; ~15% affordability is a reported claim) | High | High | Extremely light customer pages (payload budget, compressed/lazy images, no heavy bundles); restaurant Wi-Fi as the primary pilot channel | 1–3 | Unchanged; proposed targets in J.3 |
| R-02 | Low-end Android devices among customers and staff | High | Medium | Performance budget; Playwright device emulation in CI; real-device checks in the pilot | 3, 7 | Unchanged |
| R-03 | Real-time order updates tempting infrastructure complexity | Medium | Medium | Polling first; SSE/WebSockets only when a demonstrated requirement justifies them | 6 | Unchanged (SUPPLIED rule) |
| R-04 | Printed QR codes encode a URL that must never break | Medium | High | Stable domain bought before printing (D-05); own-domain restaurant-scoped paths; never third-party shorteners | 2+ | Unchanged |
| R-05 | Tenancy drift during the frontend-only phases (singleton shortcuts in routes, contracts, fixtures) | Medium | Medium | Section C structure rules (restaurant-scoped routes, contracts, fixtures from Phase 1); tenant-keyed schema from the first Phase 4 migration | 1–4 | Unchanged |
| R-06 | Payment integration complexity later (provider onboarding, fees; IVA bill correctness) | Medium | High | Payments out of the prototype; payment-adapter boundary; simulation labeled; separately approved scope | 5+ | Unchanged; provider options verified (J.1) but no provider chosen (stop condition) |
| R-07 | Data-protection law pipeline: draft submitted to Parliament March 2026, vote pending; authority planned by 2030 | Medium | Medium | Privacy-by-design: collect no customer PII the flow does not need (the seven-step flow needs none) | All | Unchanged |
| R-08 | Cybersecurity Law 13/2026 and Cybercrime Law 14/2026 in force since 29 September 2026 (publication verified); cloud regulations in force; INTIC regime; implementing regulations and precise obligations still pending interpretation | Medium | Medium | Local counsel review before backend go-live (D-09); monitor implementing regulations and guidance (G-16, new in v1.1); map obligations into Phase 7 hardening | 4+ | **Revised in v1.1 (Finding 5):** obligation wording softened — publication facts verified; specific obligations (including incident-reporting deadlines) and ROHI SYSTEM applicability are open legal questions |
| R-09 | Review latency: one AI developer, one reviewer (ChatGPT), two partners | Medium | Medium | Small increments; CI from Phase 1; agreed review workflow/SLA (D-08) | All | **Improved basis:** the master context supplies the eight-step review workflow and quantifies partner capacity (~80 h/week combined) — cadence and pass criteria still to be confirmed (D-08) |
| R-10 | Scope creep from the long-term capability list | Medium | Medium | Phase gates plus one-page per-phase scope documents | All | Unchanged |
| R-11 | Public repository exposure (business logic visibility later; secrets risk today nil) | Low | Medium | Secrets policy defined; decide visibility before code (D-13) | 1+ | Unchanged |
| R-12 | Single-AI-developer dependency (bus factor) | Low | Medium | Mirror decisions and instructions into the repository (decision log); v0.2 + this package already do this | All | **Improved:** master context v1.0 and this closure package are in-repo records; durable decision log to be formalized at D-01/D-02 |
| R-13 (new) | Dual-source drift between the master context, the Notion documents, and `AGENTS.md` as they evolve | Medium | Medium | Record the canonical document set (D-02); commit the master context to the repository (D-01); correct the outdated Notion references (G-15); re-verify at every phase gate | All | New with this package |

---

## N. Partner decision checklist

All fifteen decisions from Technical Readiness Report v0.2, section 16, restated with the required columns. **Recommended defaults are AI recommendations for partner consideration — they are not decisions and nothing is decided by this package.** "Blocks Phase 0 closure" means the decision must be recorded (or explicitly deferred with rationale) before Phase 0 can close.

| ID | Decision | Recommended default | Reason | Owner | Status (2026-12-03) | Blocks Phase 0 closure |
| --- | --- | --- | --- | --- | --- | --- |
| D-01 | Provide the developer an authorized source of project requirements / export project decisions into the repository | Commit the master context v1.0 (or agreed successor) into the repository (e.g., `docs/phase-0/PROJECT-CONTEXT.md`), keeping Notion as the authoring surface | Durable in-repo source of truth; unblocks verification and survives access changes (G-01 residual, R-12) | Partners | **Substantially supplied** — master context v1.0 provided as the authorized source (2026-12-03); durable in-repo record pending | Yes (record it at close) |
| D-02 | Confirm the canonical project documentation set | Canonical set: `AGENTS.md` + the committed master context + `docs/phase-0/` reports; `AGENTS.md` is the repository-side index | Prevents document-set drift (C-01; R-13) | Partners | Partially resolved (master context now supplies requirements); formal confirmation pending | Yes |
| D-03 | Formally record the multi-tenant platform direction and single-restaurant prototype approach | Adopt the recording text proposed in section C.1 | Direction is supplied in the master context sections 2/4 and relayed from the blueprint; formal recording converts it to a decision | Partners | Direction SUPPLIED and relayed — **formal recording pending** | Yes |
| D-04 | Hosting provider, region, monthly budget ceiling | Low-cost managed cloud in a region with measured good latency to Maputo; ceiling set in MZN with a rate buffer; decide with the option shapes in section K | Cloud-first (SUPPLIED); entry costs are small and verifiable; latency unmeasured | Partner A + Partners | Open — options in K | No (needed before first deployment) |
| D-05 | Domain name and ownership + QR URL scheme | Stable domain owned by the partners + restaurant-scoped paths `/r/{slug}/t/{token}` (or compact codes if QR brevity wins, resolved server-side) | Printed codes are permanent (R-04); scheme carries restaurant context (C.3) | Partners | Open — scheme proposed | No (before QR generation, Phase 2+) |
| D-06 | Confirm the pilot restaurant and operating conditions | Venue with reliable Wi-Fi, engaged manager, 1–2 staff devices, agreed training/testing window | Defines the operative NFRs and Phase 7 acceptance | Partners | Open | No (Phase 7 latest, earlier better) |
| D-07 | Define how both partners formally approve phase gates | Written approval by both partners recorded in-repo (decision-log entry or GitHub issue comment with names/date); applied to Phase 0 close first | Auditable, zero-cost gate mechanism (G-11) | Partners | Open — proposed | **Yes** |
| D-08 | Define ChatGPT's review workflow, cadence, and what constitutes a passed review | Adopt the supplied eight-step workflow; review per deliverable/PR; "passed" = findings addressed and no new blocking findings; cadence agreed (e.g., per-deliverable within days) | Workflow supplied in master context section 14; formalizing it makes this package's review count | ChatGPT + Partners | Workflow SUPPLIED — cadence/pass-criteria confirmation pending | Yes |
| D-09 | Obtain local legal and compliance advice | Engage Mozambican counsel covering Laws 13/2026 and 14/2026, the draft data-protection bill, cloud/data-centre regulations, INTIC, Electronic Transactions Law 03/2017, and VAT display | The laws' publication is verified, but their specific obligations (including any incident-reporting duties) and ROHI SYSTEM's applicability require legal interpretation; implementing regulations pending (G-16); AI developer gives no legal conclusions (SUPPLIED) | Partners | Open — time-sensitive | No (before real customer data / commercial launch) |
| D-10 | Portuguese-only vs Portuguese-and-English UX | Portuguese-only with the i18n layer present from Phase 1 | Cheapest now, reversible later; i18n built in from the start (SUPPLIED consideration) | Partner B + Partners | Open | No (Phase 1) |
| D-11 | Approve branding assets and visual identity | Neutral interim styling; per-restaurant theming tokens as placeholders; assets approved by Phase 2 | Does not block Phase 1; multi-tenant branding is a value change, not a code change (C.4) | Partners | Open | No |
| D-12 | Retain or rename `ROHI-SYSTEM-QR-CODE-` | Rename early if at all (GitHub redirects old URLs); otherwise confirm retention | Cheap now, disruptive after printed materials and links accumulate | Partners | Open | No |
| D-13 | Repository visibility and CI configuration | Consciously confirm public vs private before code lands; CI on GitHub Actions free tier at Phase 1 | Public today (as inspected); trade-off documented in v0.2 F-3; free tier keeps the no-paid-services rule | Partners | Open | No (before Phase 1 code) |
| D-14 | Confirm VAT display in the pilot bill | IVA-inclusive display using the verified 16% standard rate, applied per final business/legal verification; confirm with the pilot restaurant's practice | Rate verified; treatment of restaurant bills is a business/legal question | Partners (+ counsel) | Open — rate VERIFIED, display treatment open | No (Phase 2 bill module) |
| D-15 | Restaurant/branch/menu configuration model + QR URL model | Menus belong to restaurants; branch overrides OFF by default (enable later only by explicit decision); tables belong to branches; QR per table with `/r/{slug}/t/{token}` — tokens generated with at least 128 bits of CSPRNG (I.1) | Matches the supplied model (master context section 4); keeps per-branch complexity out until needed; token floor per Finding 3 | Partner A + Partners | Open — defaults proposed | No (before the OpenAPI draft and QR printing, Phase 1–2) |

**Decisions still requiring the partners: all fifteen remain formally open.** D-01 is substantially supplied (master context); D-03 has supplied and relayed direction; D-08 has a supplied workflow. Six decisions interact directly with Phase 0 closure: D-01, D-02, D-03, D-07, D-08 (record/confirm at close) and G-15's correction pass; the rest are scheduled by phase and re-baselined at each gate.

---

## O. Phase 0 exit checklist and Phase 1 entry checklist (restructured in v1.1 — Finding 1)

### O.1 Phase 0 exit checklist

Phase 0 can be considered complete when **all** of the following are true — and it closes when both partners formally approve the closure in writing per D-07. **Preparing and approving the Phase 1 scope is not a Phase 0 exit criterion; it is Phase 1 entry work, listed in O.2. Phase 0 closure does not automatically start Phase 1.** Statuses are as of 2026-12-03, this delivery.

| # | Exit criterion | Status |
| --- | --- | --- |
| 1 | This closure package (and the Technical Readiness Report v0.2) has passed the independent ChatGPT review round, with findings addressed or explicitly accepted by the partners | In progress — v1.0 was reviewed (six findings, all addressed in v1.1); the follow-up review round found repository-state inconsistencies inside this document (corrected in v1.2); re-review pending |
| 2 | The partners approve the closure package in writing using the sign-off procedure defined at D-07 (the first exercise of that procedure) | Pending |
| 3 | D-01/D-02 recorded: the master context (or agreed successor) committed into the repository and the canonical document set confirmed | Pending — recommended |
| 4 | D-03 recorded: multi-tenant platform direction + single-restaurant prototype formally entered in the Phase 0 decision record (ready-to-adopt text in section C.1) | Pending |
| 5 | The Phase 0-level UX agreement approved by both partners: screen inventory (E), acceptance criteria (F), role and permission matrix (D, including the D.2 controlled-access model and the D.4 order/bill workflow); wireframes/UI copy scheduled as Phase 1 entry work owned by Partner B | Pending — proposed in this package |
| 6 | Outdated repository references in the Notion documents corrected and listed for the record (G-15) — applied by the partners or the reviewer | Pending |
| 7 | D-07/D-08 confirmed: sign-off ritual and review workflow (cadence and pass criteria) formally adopted | Pending |
| 8 | All closure blockers in the gap register (G-02 approval, G-11 ritual, plus items 3, 4 and 6 above) are resolved — or explicitly deferred by the partners with recorded rationale | Pending |
| 9 | Verification holds: no application code, no dependencies, no scaffolding, no backend, no purchases, no repository settings changes through Phase 0 | Holds through this delivery (see Appendix C) |

### O.2 Phase 1 entry checklist (new in v1.1 — performed only after Phase 0 closure is approved)

The sequence below is strict and one-directional. **No Phase 1 work of any kind starts automatically when Phase 0 closes.**

1. **Complete Phase 0** — all exit criteria in O.1 satisfied.
2. **Both partners review and approve Phase 0 closure** — in writing, per the sign-off ritual (D-07). This approval is the moment Phase 0 closes.
3. **Prepare and approve the Phase 1 scope** — the AI developer drafts the one-page Phase 1 scope document (module order, NFRs including the payload budget and device matrix, mock-contract approach, restaurant-scoped routes); both partners approve it in writing.
4. **Authorize Phase 1 to begin** — explicit written authorization by both partners. Only then may any Phase 1 work start (SUPPLIED: no phase moves without explicit written approval from both partners).

Until step 4 exists in writing, Phase 1 remains blocked — including after Phase 0 has closed.

---

## P. One-page summary for the two partners

**What ROHI SYSTEM is.** An independent restaurant technology platform for Mozambique: QR-code mobile-browser ordering with menu management, waiter and kitchen order management, digital bills and (in the prototype) a clearly-labeled simulated payment status — built as a multi-restaurant platform from day one, demonstrated with one restaurant first.

**Where Phase 0 stands.** Governance, the prototype workflow, the integrity rules and the technical direction are well defined and consistent across `AGENTS.md` and the master context. The Technical Readiness Report v0.2 verified the market and legal facts with dated sources. This closure package — revised to v1.2 after two independent review rounds (six findings addressed in v1.1; repository-state references corrected to the verified current state in v1.2; revision history at the top of the document) — consolidates everything Phase 0 needs and supplies the missing artifacts as proposals: role and permission matrix with the order/bill workflow (D), 23-screen UX inventory (E), acceptance criteria for the seven-step workflow (F), 14-entity conceptual inventory (G), architecture (H), security and privacy requirements (I), Mozambique NFRs (J), and hosting/budget options (K).

**What only you can decide (the six items that interact with closing Phase 0):**
1. **D-01/D-02** — commit the project context into the repository and confirm the canonical document set.
2. **D-03** — formally record the multi-tenant platform direction (text ready to adopt in section C.1).
3. **D-07** — define the sign-off ritual (proposed: written approval by both partners, recorded in-repo). Phase 0 cannot close auditable without it.
4. **D-08** — confirm the reviewer workflow, cadence and pass criteria (workflow already supplied).
5. **G-02 approval** — approve the UX screen inventory, acceptance criteria and role matrix in this package.
6. **G-15** — correct the outdated repository references in the Notion documents (the developer cannot edit them).

Everything else (D-04 to D-06, D-09 to D-15) is scheduled by phase and does not block closure; recommended defaults and reasons for each are in section N.

**What was deliberately not done.** No application code, no Next.js scaffolding, no dependencies, no backend, no payment-provider choice, no domain or hosting purchases, no repository visibility or name changes, no partner ownership or financial decisions, and no Phase 1 start. Phase 0 is not marked approved anywhere in this package — that approval belongs to you alone.

**Suggested path from here (sequence fixed in v1.1 — section O).** (1) ChatGPT re-reviews this package (the six findings of the v1.0 review are addressed in v1.1; the repository-state findings of the follow-up round are corrected in v1.2). (2) You resolve the six closure items above — a single partner session covers them. (3) You approve Phase 0 closure in writing per D-07; Phase 0 then closes and **nothing starts automatically**. (4) The AI developer drafts the one-page Phase 1 scope, and you approve it in writing. (5) You authorize Phase 1 to begin in writing — only then does any Phase 1 work start. Indicative effort for Phases 1–7 remains ~15–25 calendar weeks (estimate, not a commitment), re-baselined at every gate with your ~80 hours per week combined capacity in mind.

---

## Appendix A — Assumptions register

Every assumption made in preparing this package. Change any of these and the affected content changes.

1. The Master Project Context & Phase 0 Development Instructions v1.0 (supplied 2026-12-03) is an authorized, current statement of project requirements and known decisions, per its own claim to be self-contained; it and `AGENTS.md` are treated as the working source of truth (SUPPLIED basis).
2. The repository `contactrohisystem-rgb/ROHI-SYSTEM-QR-CODE-` (branch `main`) is the only repository for this platform; no application code exists in it as of commit `2ee47cf` (verified by direct inspection on 2026-12-03; re-verified at the v1.2 revision).
3. `AGENTS.md` content is current as read on 2026-12-03 (unchanged since commit `b923e11`); the Notion links inside it cannot be re-verified by the developer (login wall, demonstrated 2026-12-03 per v0.2) and are superseded for working purposes by the master context (per its instructions).
4. The two partners (Partner A: technical/platform lead; Partner B: experience/frontend lead) have approximately 80 hours per week combined development capacity and final decision authority (SUPPLIED).
5. The provisional cash envelope (56,760–123,860 MT) and the 15–25-week Phases 1–7 estimate are earlier planning figures, not commitments, and are not supplier quotations (SUPPLIED).
6. Hosting prices in section K are public list prices or third-party summaries captured on 2026-12-03; they are indicative only, will change, and include no committed discounts; no exchange rate is assumed between MT and USD.
7. Latin-alphabet, left-to-right UI; Portuguese-first language; MZN currency; pt-MZ locale formatting conventions (PROPOSED for validation in Phase 1 tests).
8. The seven-step workflow is the complete prototype scope; long-term capabilities are out of scope until separately approved (SUPPLIED).
9. The supplied URL structure `/r/{restaurant-slug}/t/{table-token}` remains the working proposal until D-05/D-15 decide the final scheme; no QR codes will be printed before that approval.
10. The proposed role/permission matrix (D), screen inventory (E), acceptance criteria (F), entity inventory (G), NFR targets (J.3) and recommended defaults (N) are AI-developer proposals requiring partner approval; they are not decisions.
11. Verified market and legal facts are carried unchanged from Technical Readiness Report v0.2 Appendix B (sources re-opened 2026-12-03); legal conclusions are out of scope for the developer and routed to D-09.
12. The independent reviewer (ChatGPT) has not reviewed this closure package yet; nothing here claims its approval.
13. Gap severities, deadlines (gate-relative), risk ratings, and the "blocks closure" flags in L/M/N are the AI developer's recommended classifications, to be confirmed by the partners.
14. The prototype's payment status is simulated only; no real payment provider is contacted, chosen, or integrated at any point in Phases 0–3 (SUPPLIED).
15. No calendar deadlines are proposed for partner actions, because none were supplied; all deadlines are gate-relative.
16. (v1.1) The six findings of the independent technical review of closure package v1.0, as restated in the revision instructions received 2026-12-03, are addressed by this revision as summarized in the revision history; the re-review by ChatGPT remains pending, and nothing in this package claims it.
17. (v1.2) The repository-state findings of the follow-up independent review round (2026-12-03) — principally that section A.8 still reported `main` at commit `d22d633` although v1.1 had been delivered as commit `2ee47cf` — are corrected in this revision using verified GitHub data (branch `main`, HEAD `2ee47cf`, four commits, three files, no application code); the re-review by ChatGPT remains pending, and nothing in this package claims it.

## Appendix B — Reconciliation: master context v1.0 vs Technical Readiness Report v0.2

Findings of the reconciliation required by the tasking (master context section 15, items 4–6). **Overall: no material contradictions found; the master context confirms v0.2's corrected findings and adds new context that updates five statuses.**

**Confirmed consistent (checked item by item):**
- Phase structure (0–7), phase-gate rules, "Phase 1 blocked until Phase 0 approved", "no backend in Phases 1–3" — identical in all three sources.
- Seven-step prototype workflow and simulated-payment integrity rule — identical.
- Technology stack proposals (frontend, forms, testing, backend, modular monolith, cloud-first, polling-first, Redis/queues/WebSockets only when justified) — identical.
- Multi-tenant platform direction with single-restaurant prototype — supplied in the master context (sections 2 and 4), matching the reviewer relay recorded in v0.2 section 5.
- Repository facts: owner, repository name, default branch, separation from the marketing project, `AGENTS.md` installed and verified (commit `b923e11`), no application code at initial inspection, Phase 0 report delivered as documentation only — all consistent with v0.2 sections 2–4; current inspection re-confirms (4 commits, 3 files at the v1.2 revision — documentation only).
- Budget envelope (56,760–123,860 MT, provisional) and 15–25-week estimate (excl. real payments) — consistent with v0.2 section 15.
- Market-research claims cited by the master context (DataReportal Digital 2027, GSMA-based affordability estimate reported October 2026, mobile-money providers and interoperability, VAT 16%) — all present in v0.2 Appendix B with verified statuses and dated sources; carried into section J with the same statuses.
- The AGENTS.md "installed" status — the master context confirms it explicitly ("Do not claim the file is missing or needs installation"), matching the v0.1→v0.2 correction (v0.2 F-1). No action needed.

**Updates arising from the master context (status changes only; no v0.2 content is contradicted):**
1. **G-01/D-01** — mitigated for Phase 0: the master context supplies the project context self-contained and instructs the developer not to re-attempt Notion access. Residual: durable in-repo recording.
2. **G-02 (UX artifacts)** — the master context supplies the initial screen inventory requirements (section 13), which this package elaborates into the full proposal (E); wireframes and UI copy remain open.
3. **D-08** — the master context supplies the eight-step review workflow (section 14), partially resolving v0.2's C-03; cadence and pass criteria still open.
4. **Partner capacity** — the master context quantifies ~80 h/week combined capacity and partner role split (A: technical lead; B: experience lead); v0.2's estimate assumptions are updated accordingly (R-09), ranges unchanged.
5. **G-11** — upgraded to closure blocker: the master context defines the deliverables for closure but the sign-off ritual (D-07) remains the mechanism Phase 0 needs to close auditable; recommended default proposed.

**Unsupported or stale claims found in v0.2: none.** The one previously unsupported claim set (v0.1's "not accessible" wording and pending-AGENTS.md implication) was already corrected in v0.2, and the master context confirms those corrections. The Notion documents themselves remain unverifiable by the developer (login wall, demonstrated); where the master context and relayed Notion content coincide (multi-tenant direction), both are recorded; where the Notion documents are cited (G-15 outdated references), the corrections remain with the partners/reviewer.

## Appendix C — Delivery record and verification

- **Files changed in this revision (v1.2):** one file revised — `docs/phase-0/PHASE-0-CLOSURE-PACKAGE.md` (this document, v1.1 → v1.2, documentation only — repository-reference corrections). No other repository file is touched; the Technical Readiness Report v0.2 is preserved unchanged (no essential correction required in this round) and its blob `f1c3285` was re-verified before this delivery. v1.1 remains preserved in repository history (commit `2ee47cf`), as does v1.0 (commit `d22d633`). The v1.1 token recommendation still supersedes the report's section 5.4 wording and is recorded in section I.1 of this package.
- **Issue update:** GitHub Issue #1 is updated again with this delivery — the main body reflects the current project state (Closure Package v1.2 and its delivery commit, deliverables that exist, open decisions, Phase 0 not approved, Phase 1 blocked) and the title now names the current document set; its comments and history are preserved untouched, and a new comment records this delivery.
- **Phase gate compliance statement:** no application code created; no dependencies installed; no scaffolding created; no backend created; no payment provider chosen; no domain, hosting, or subscriptions purchased; no repository visibility/name/settings changed; no partner ownership, financial, legal or equity decisions made; Phase 0 not marked approved; Phase 1 not started. Phase 1 remains blocked pending explicit written approval by both partners.
- **Verification performed for this revision:** the full check-list re-run on v1.2 (section completeness A–P; presence of all gaps — 16 including G-16 — 15 decisions, 14 entities, 23 screens, 7 workflow steps; placeholder scan; secrets scan; scope-discipline scan for approval claims) plus the six-finding validation list (O/P circularity removed; least privilege in D; ≥128-bit token wording consistent; order/bill workflow complete with the seven clarifications; legal facts separated from open questions; Phase 1 still blocked pending authorization) plus this round's repository-state consistency audit (A.8, source basis, Appendix A/B/C references all match the verified GitHub state: branch `main`, HEAD `2ee47cf`, four commits, three files, no application code); byte-identity of the committed file against this local draft verified via git blob SHA comparison. Results recorded in the Issue #1 delivery comment.
- **Still requiring the partners:** the decisions in section N (all fifteen remain formally open; six interact directly with closure).

---

*Prepared by the AI developer (Z.ai) for review by the two project partners and the independent technical reviewer (ChatGPT). v1.2, 2026-12-03 — revised after the second independent review round (repository-state references corrected to the verified current state; see revision history). The only repository change made for this revision is the documentation file containing this package; no application code, dependencies, or scaffolding were created. All Phase 0 product decisions remain with the partners; this package is not an approval of Phase 0 and does not begin Phase 1.*
