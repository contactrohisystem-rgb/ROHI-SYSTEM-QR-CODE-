# ROHI SYSTEM — Phase 0 Technical Readiness Report

| Field | Value |
| --- | --- |
| Document | Phase 0 Technical Readiness Report |
| Version / status | v0.2 — Revised after the first independent technical review round |
| Date | 2026-12-03 |
| Supersedes | v0.1 (2026-12-03) — preserved, not replaced; the complete change log is Appendix D |
| Prepared by | AI Developer (primary developer role, per the AI Developer Master Prompt) |
| Intended reviewers | The two project partners (owners); ChatGPT (independent technical reviewer) |
| Repository state at writing | `contactrohisystem-rgb/ROHI-SYSTEM-QR-CODE-`, branch `main`. `AGENTS.md` is installed at the repository root and verified (5,105 bytes; commit `b923e11`, 2026-12-03). Before this revision the repository contained only that file; this revision adds this report as `docs/phase-0/TECHNICAL-READINESS-REPORT.md` — documentation only. |
| Phase gate compliance | No application code written, no dependencies installed, no scaffolding created. The only repository change made for this revision is the addition of this documentation file. |

> **Verification status — read first.** The Notion documents named as the project's source of truth live in the workspace "Rohi-System's Space" and are accessible to authorized workspace members — the independent reviewer (ChatGPT) read all four through its connected Notion integration and issued corrections on that basis. They are not publicly accessible: on 2026-12-03 this AI developer re-attempted all four URLs by two methods — a plain HTTP fetch and a JavaScript-rendered headless browser — and every attempt received the workspace sign-in wall ("Sign in to see this page in Rohi-System's Space"). The v0.1 wording "not accessible" is therefore corrected in this v0.2 to the precise finding: the documents are accessible with authorization and are inaccessible to this developer's unauthenticated toolchain (no Notion integration is connected in the developer environment). Statements relayed by the reviewer from those documents are incorporated below and marked as **relayed**; they remain to be verified directly once access is granted or the documents are exported (D-01). Everything else in this report is based on: (1) the full text of `AGENTS.md` in the repository; (2) the AI Developer Master Prompt as supplied in the tasking message; (3) direct inspection of the GitHub repository; and (4) market and regulatory research re-verified with dated sources (Appendix B).

---

## 1. Executive summary

**Overall verdict: the project is unusually well governed for its stage, the prototype scope is realistic, but Phase 0 is not yet ready to close.**

- **What is strong:** the phase-gate discipline, the explicit block on Phase 1 until both partners approve Phase 0, the honest "never represent a simulated payment as a real payment" rule, the secrets/validation/authorization rules, and the "add infrastructure only when a demonstrated requirement justifies it" instinct are all correct and better than what most projects at this stage have. The proposed technology stack is coherent and appropriate for the scope.
- **Is the prototype realistic?** Yes. The 7-step workflow (manager configures menu and tables, customer scans QR, browses, orders, waiter manages, kitchen prepares, waiter serves, bill with simulated payment status) is a well-understood pattern. With simulated payments, a single pilot restaurant, and no customer accounts, it is achievable on the proposed stack. The real workload is concentrated in the four-role user experience and order-state handling, not in any exotic technology.
- **What this v0.2 revision changes:** the Notion-access finding is corrected and evidenced; the multi-tenant platform direction relayed from the product blueprint is reconciled into the architecture (new section 5); every market and legal claim is re-verified with dated sources (Appendix B); the gap, contradiction, and risk registers, the partner decision checklist, the effort estimate, and the Phase 0 exit criteria are updated. The full change log is Appendix D.
- **Why Phase 0 cannot close yet (three blockers):**
  1. The Notion source-of-truth documents are accessible to authorized workspace members and to the reviewer's connected Notion integration, but not to the AI developer's unauthenticated toolchain (login wall demonstrated by two methods on 2026-12-03) — so recorded Phase 0 decisions still cannot be verified directly by the developer (gap G-01, decision D-01).
  2. No UX agreement artifacts (user flows, screen inventory, wireframes) are visible in the repository or accessible documentation, yet Phase 0 is defined to include "product, UX, technical and partner agreement" (gap G-02).
  3. A set of decisions only the partners can make is still open — most importantly the formal recording of the multi-tenant platform direction (relayed from the product blueprint; section 5), hosting and budget, the domain name and QR URL scheme that printed codes will permanently encode, the pilot restaurant agreement, and the sign-off ritual for phase gates (section 16).
- **Indicative effort:** phases 1–7 together are estimated at **15–25 calendar weeks** under the assumptions in section 15, excluding any real payment integration (a later, separately approved scope).

**Recommendation to the partners:** resolve decisions D-01 through D-08 and D-15, export the Notion decisions into the repository or grant the developer authorized access, and re-review this revised report with the independent reviewer (the 2026-12-03 correction round is addressed in Appendix D), then approve Phase 1 in writing. The AI developer should then produce a one-page Phase 1 scope document for approval before any code exists.

---

## 2. Inputs reviewed and method

| Input | Result |
| --- | --- |
| GitHub repository contents (`ROHI-SYSTEM-QR-CODE-`) | Read in full. Exactly one file: `AGENTS.md` (5,105 bytes). |
| Repository metadata | Inspected. Created 2026-12-02; public; default branch `main`; one branch; one commit `b923e11` dated 2026-12-03. |
| GitHub account (`contactrohisystem-rgb`) | Inspected. This is the only repository under the account. The marketing/website repository referenced in `AGENTS.md` is not hosted under this account. |
| `AGENTS.md` | Read in full; treated as the operative repository instruction set. |
| Notion: Product Blueprint | **Login wall demonstrated** (HTTP fetch and JS-rendered browser, 2026-12-03). Reviewer-relayed content: multiple restaurants and branches are a foundational platform capability (section 5). |
| Notion: Phase 0 Decision Record | **Login wall demonstrated** (both methods, 2026-12-03); contents not yet verified by the developer. |
| Notion: Prototype & phase-gated Development Plan | **Login wall demonstrated** (both methods, 2026-12-03); contents not yet verified by the developer. |
| Notion: AI Developer Master Prompt (canonical) | **Login wall demonstrated** (both methods, 2026-12-03); the master prompt text supplied in the tasking message was used as a secondary source. |
| Notion: Full AGENTS source notes (fifth link in `AGENTS.md`) | **Login wall demonstrated** (JS-rendered browser, 2026-12-03); contents not yet verified by the developer. |
| Independent reviewer's correction round (2026-12-03) | Received and incorporated as **relayed** input: reviewer accessed all four Notion documents via its integration; multi-tenant direction relayed; outdated repository references in some Notion documents reported; v0.1's "inaccessible" finding corrected. |
| Market & regulatory research | Web research **re-verified with dated sources**, Appendix B (internet penetration, mobile data affordability, mobile-money landscape, tax rate, data-protection and cybersecurity law status). |

**Method:** the requirements embedded in `AGENTS.md`, the master prompt, and the reviewer-relayed Notion content were compared against what a defensible Phase 0 gate must contain (agreed product scope, UX artifacts, technical direction, operational and partner agreements, decision records), and differences were recorded as gaps (section 6), contradictions/ambiguities (section 7), and risks (section 8). Research claims were re-verified against dated sources (Appendix B). No application code was written; the only repository change in this revision is this report file.

---

## 3. What is already correctly defined

The following are already defined, are internally consistent between `AGENTS.md` and the master prompt, and require no rework:

1. **Phase-gate governance.** Eight phases (0–7) with an explicit current rule: "Phase 1 is blocked until Phase 0 is explicitly approved by both partners," and "Do not create backend implementation during Phases 1–3." The phase lists in the master prompt and `AGENTS.md` match.
2. **Prototype scope.** The 7-step workflow is written down precisely, with the correct boundary that longer-term capabilities (payments, reservations, POS integration, inventory, reporting, loyalty, waiter management) are explicitly out of early scope.
3. **Simulated-payment integrity.** "Never represent a simulated payment as a real payment" is an unusually valuable rule — it protects the pilot from confusion and preserves trust with the pilot restaurant's staff.
4. **Technology direction (as proposals, correctly not yet approved):** modular monolith (not microservices); frontend Next.js/React/TypeScript/Tailwind CSS/shadcn/ui/Lucide; React Hook Form + Zod; Vitest + React Testing Library + Playwright; later backend Node.js/NestJS/TypeScript/PostgreSQL/REST + OpenAPI; Redis/queues/WebSockets only when a demonstrated requirement justifies them; cloud-first for the pilot; Portuguese-first UX and MZN currency formatting to validate.
5. **Engineering rules.** Secrets out of source control; server-side validation of untrusted input; authentication and role-based authorization for staff/management functions; data protection; no claiming unimplemented features work; tests for meaningful behavior with instructions; focused changes; no paid services or irreversible production changes without approval.
6. **AI workflow.** A seven-step per-task workflow ending in "stop at the phase boundary and request human approval," plus the explicit rule that AI must not make product, commercial, legal, partner-equity, or payment-provider decisions.
7. **Git safety.** No force-push, history rewrite, merges, or deploys without explicit approval; descriptive branches and commits.
8. **Conflict-handling rule.** "If repository instructions conflict with an approved Notion decision, stop and flag the conflict. Do not silently choose." This report follows that rule by flagging the access problem rather than guessing at Notion content.
9. **Repository separation.** The platform repository is explicitly separate from the existing marketing/website project, protecting both codebases.
10. **Multi-tenant platform direction (relayed).** The independent reviewer, reading the product blueprint through its connected Notion integration, relayed that support for multiple restaurants and branches is a foundational platform capability, with the first prototype demonstrating one restaurant. This v0.2 preserves that direction without change and reconciles the prototype into it (section 5). Per `AGENTS.md`, the formal recording of this direction in the Phase 0 decision record still belongs to the partners (D-03).

---

## 4. Repository state and hygiene findings

| Aspect | Finding |
| --- | --- |
| Files | `AGENTS.md` (5,105 bytes) at the repository root — installed and verified; plus this report at `docs/phase-0/TECHNICAL-READINESS-REPORT.md`, added by this revision |
| Branches | `main` only (not protected) |
| Commits | One at the time of v0.1: `b923e11` "Add ROHI SYSTEM AI developer instructions" (2026-12-03); this v0.2 revision adds one documentation commit |
| Visibility | Public |
| Missing standard files | `README.md`, `LICENSE`, `.gitignore`, CI configuration, contributing/decision-log conventions |
| Code | None — consistent with the phase gate ("do not install dependencies or scaffold an application before the phase gate is approved") |

Findings and recommendations:

- **F-1 (informational, restated explicitly).** The root `AGENTS.md` is **installed and verified** — confirmed during v0.1 preparation and re-confirmed for this revision (commit `b923e11`, 2026-12-03, 5,105 bytes at the repository root). Nothing about its installation is pending. The repository was instructions-only at v0.1; this revision adds documentation only.
- **F-2 (low, flag).** `AGENTS.md` refers to "the existing ROHI SYSTEM marketing/website repository," but no second repository exists under this account. Presumably it lives elsewhere (another account or provider). Its location should be documented in the Phase 0 decision record so the boundary stays clear.
- **F-3 (medium).** The repository is public. That is fine while it contains only instructions; before application code lands, the partners should consciously decide public vs private (D-13). A public repo suits transparent development; a private repo better protects business logic and any future integrations. Either way, the secrets rule already in `AGENTS.md` is mandatory.
- **F-4 (recommended at Phase 1 kickoff, not now).** Add a `README.md` (project identity, phase status, how to run nothing-yet), a decision log directory (`docs/decisions/` with lightweight architecture-decision records) mirroring approved Notion decisions into the repository, `.gitignore` and environment-variable conventions before the first code, and branch protection on `main` before the first pull request. These are listed as Phase 1 entry criteria in section 17. The `docs/phase-0/` directory created by this report is the first step of that structure.
- **F-5 (cosmetic, decide early or never).** The repository name `ROHI-SYSTEM-QR-CODE-` has a trailing hyphen and names only the QR-code aspect of a full ordering platform. Renaming is cheap today and disruptive after printed materials and links accumulate — decide at Phase 0 (D-12).
- **F-6 (flag, relayed).** Some Notion documents reportedly still contain outdated repository information (e.g., references predating the repository's creation or to `AGENTS.md` as not yet installed). The repository itself is correct: `https://github.com/contactrohisystem-rgb/ROHI-SYSTEM-QR-CODE-` with `AGENTS.md` installed at the root and verified. The corrections belong in the Notion documents. Because this developer demonstrably cannot read them (login wall, section 2), the reviewer or the partners should enumerate and apply the specific corrections; the canonical reference text is provided with G-15.

---

## 5. Multi-tenant architecture reconciliation (single-restaurant prototype on a multi-tenant platform)

**Origin of this section.** The independent reviewer read the product blueprint in the Notion workspace through its connected integration and relayed that multiple restaurants and branches are a foundational platform capability, while the first prototype demonstrates one restaurant. v0.1 had flagged the relationship as the largest open architecture fork (C-02/D-03) because the master prompt's inputs did not state it. The direction is now treated as **relayed and authoritative pending the partners' formal recording**. Nothing in the approved product direction is changed by this report — this section reconciles the prototype into that direction.

### 5.1 Single-restaurant prototype versus multi-tenant production platform

- The prototype (frontend Phases 1–3; backend and pilot Phases 4–7) demonstrates the 7-step workflow for **one** restaurant. That is a staging decision, not a product statement: it is the fastest honest validation of the platform's core loop.
- The production platform is multi-tenant from its data model outward: multiple independent restaurants, each possibly operating multiple branches.
- The real cost risk is not the single-restaurant demo; it is **single-tenant assumptions** baked into URLs, API contracts, data shapes, and UI structure while only one restaurant exists — because those are exactly the artifacts that later become permanent (printed QR codes, published API paths, schema migrations).
- Reconciliation rule for the whole plan: **prototype content is single-restaurant; prototype structure is multi-tenant.**

### 5.2 How restaurant and branch context will be represented

| Layer | Representation (from Phase 1 / first draft) | Notes |
| --- | --- | --- |
| URL / QR | The QR code encodes an own-domain URL that carries restaurant (and branch) context, e.g. `/r/{restaurant-slug}/t/{table-token}`; a compact-code alternative (`/m/{code}` resolved server-side to restaurant + branch + table) is acceptable if QR brevity wins | The final scheme is decided with the domain (D-05) and the restaurant/branch model (D-15) **before anything is printed**; printed codes are permanent (R-04) |
| API contract | Every resource scoped under `/restaurants/{restaurantId}/...` in the first OpenAPI draft; no singleton endpoints (no `GET /menu`) | The Phases 1–3 mock adapter serves one restaurant out of an array-shaped collection, so the swap to the real API is shape-compatible |
| Data model | A tenant key `restaurant_id` on every tenant-scoped entity from the first Phase 4 schema; `branch` as a first-class entity (one restaurant, many branches); tables belong to a branch; menus belong to the restaurant, with any per-branch overrides an explicit model decision (D-15) | Mock fixtures in Phases 1–3 already use the multi-tenant shape with one populated tenant |
| Staff auth | Staff accounts are memberships scoped to a restaurant (with branch assignment); tokens carry restaurant scope; a platform-operator role is separate from restaurant staff roles | RBAC is per-restaurant, never global |
| UI routing | `/r/{restaurant-slug}/...` route segments reserved in the customer app from Phase 1; staff consoles take restaurant context from authentication, not from the URL | Prevents a later restructure; costs almost nothing now |

### 5.3 Architectural decisions that must be made now (Phase 0/1 boundary)

1. **URL/QR scheme carrying restaurant context** — decided together with the domain (D-05) and the restaurant/branch/menu model (D-15), before any code is printed.
2. **OpenAPI paths scoped per restaurant from the first draft** — the Phase 1 contract artifact.
3. **Route segments reserved** in the frontend structure from Phase 1 (section 12).
4. **Multi-tenant-shaped mock fixtures** — the Phase 2 mock layer models restaurants/branches/tables even though exactly one restaurant is populated.
5. **Per-restaurant theming tokens** (logo, colors) as placeholder values in the design system from Phase 2, so per-restaurant branding later is a value change, not a code change.
6. **Domain strategy** — a single platform domain with restaurant path segments (recommended: shorter QRs, one certificate, no cross-origin fan-out) versus per-restaurant subdomains; recorded with D-05.
7. **Deployment topology note** — one deployment serving all tenants (SaaS) at pilot scale; separate per-restaurant deployments are explicitly not the model.

### 5.4 Security and data-isolation requirements to enforce later (designed now, enforced from Phase 4)

- **Tenant isolation in the schema:** `restaurant_id` on every tenant table with composite keys and indexes; the repository layer always filters by tenant; PostgreSQL row-level security as defense-in-depth once the backend exists.
- **Cross-tenant negative tests** in the Phase 4/5 test plan: staff of restaurant A cannot read or mutate restaurant B's data (section 14).
- **RBAC scoping:** roles evaluated per restaurant; the platform-operator role is distinct; audit log entries are tagged with `restaurant_id`.
- **Public-surface hardening:** table tokens unguessable **and scoped per restaurant**; rate limits; no unauthenticated enumeration of restaurants or menus.
- **Per-tenant data lifecycle:** export and deletion per restaurant (relevant to the pending data-protection bill, R-07).
- **Compliance mapping:** whether the platform requires INTIC registration/licensing or duties under Law 13/2026 (in force since 29 September 2026) is a question for local counsel (D-09), not an assumption for the developer to make.

---

## 6. What is missing — gap register

Severity: **Blocker** = must be resolved to close Phase 0; **High** = must be resolved before or during the phase shown; **Medium** = needed, but tolerable if scheduled.

| ID | Gap | Why it matters | Severity | Needed by | Owner |
| --- | --- | --- | --- | --- | --- |
| G-01 | Notion source-of-truth documents are not accessible to the AI developer's toolchain (workspace sign-in wall demonstrated 2026-12-03; the reviewer's authorized integration can read them) | Approved decisions cannot be verified by the developer; the conflict rule cannot operate; decision drift risk | Blocker | Phase 0 close | Partners (D-01) |
| G-02 | No UX artifacts (user flows, screen inventory, wireframes, UI copy decisions) in accessible form | Phase 0 is defined to include UX agreement; Phase 1–2 need an agreed screen list | Blocker | Phase 0 close | Partners + AI dev |
| G-03 | No acceptance criteria for the 7-step prototype flow | Phase 3's "end-to-end acceptance and freeze" has nothing to accept against | High | Phase 3, drafted at Phase 0/1 | Partners + AI dev |
| G-04 | No roles/permission matrix (manager, waiter, kitchen, customer) | Drives both Phase 1 UI structure and Phase 4/5 authorization | High | Phase 1 (informal), Phase 4 (enforced) | Partners + AI dev |
| G-05 | No data model / entity inventory (menu item, category, table, order, order item, bill, staff user) | Needed to design the Phase 2 mock layer and the Phase 4 schema | Medium | Phase 2 (informal), Phase 4 (formal) | AI dev |
| G-06 | No non-functional requirements (target devices/browsers, offline tolerance, payload budget, latency) | Mozambique connectivity constraints make these product-level requirements, not engineering details | High | Phase 1 | Partners + AI dev |
| G-07 | No hosting provider, region, or budget ceiling decision | Cloud-first is proposed but unconcretized; affects Phase 1 demo hosting and Phase 4 | High | Before first deployment | Partners (D-04) |
| G-08 | No domain name decision | QR codes encode URLs that get printed and must keep working for years; the domain must exist before any code is printed | High | Before QR generation (Phase 2) | Partners (D-05) |
| G-09 | No pilot restaurant / operational agreement visible (Wi-Fi availability, staff devices, training, opening-hours test window) | The pilot's operating conditions define the realistic NFRs; also a Phase 0 "partner agreement" item | High | Phase 7 latest; earlier is better | Partners (D-06) |
| G-10 | No legal/privacy baseline (see section 13: no comprehensive data protection law in force; the draft bill was submitted to Parliament in March 2026 and awaits a vote; Cybersecurity Law 13/2026 and Cybercrime Law 14/2026 in force since 29 Sep 2026; data-centre/cloud regulations in force; INTIC licensing regime) | Data handling and hosting obligations must be checked with local counsel before real customer data is stored | Medium | Before backend goes live (Phase 4+) | Partners + counsel (D-09) |
| G-11 | No defined partner sign-off ritual for phase gates (who records approvals, where, in what format) | "Explicit approval by both partners" needs a concrete, auditable form | Medium | Phase 0 close | Partners (D-07) |
| G-12 | No branding assets (logo, colors, typography) approved for the product UI | Blocks polished Phase 2 UI; interim neutral styling is acceptable | Medium | Phase 2 | Partners (D-11) |
| G-13 | i18n scope undecided (Portuguese-only vs Portuguese + English) | Affects Phase 1 setup; i18n layer is cheap if built in from the start | Medium | Phase 1 | Partners (D-10) |
| G-14 | No test device matrix / access to a low-end Android device | The most likely real-world customer and staff device class in the pilot market | Medium | Phase 3 | Partners + AI dev |
| G-15 | Some Notion documents contain outdated repository information (reviewer-relayed) | Stale references can send future collaborators looking for a repository to create or an `AGENTS.md` installation to perform; the canonical state: repository `https://github.com/contactrohisystem-rgb/ROHI-SYSTEM-QR-CODE-` with `AGENTS.md` installed at the root and verified (commit `b923e11`) | Medium | Before Phase 0 close | Partners + reviewer (F-6) |

---

## 7. Contradictions and ambiguities needing clarification

1. **C-01 — Document-set mismatch.** The master prompt lists four Notion documents; `AGENTS.md` lists those four plus a fifth ("Full AGENTS source notes"). Both cannot be the canonical set. Propose: treat `AGENTS.md`'s five-link list as canonical and update the master prompt (D-02). Not blocking, but resolve before it causes drift.
2. **C-02 — Single-tenant pilot vs multi-restaurant ambition: resolved as relayed, pending formal recording.** The reviewer confirmed from the product blueprint that multiple restaurants and branches are a foundational platform capability, with the first prototype demonstrating one restaurant. Section 5 reconciles the two levels (single-restaurant prototype content on multi-tenant platform structure). What remains is procedural: the partners must record this direction in the Phase 0 decision record (D-03) — a reviewer relay is authoritative input, not partner sign-off, and per `AGENTS.md` the developer does not make product decisions.
3. **C-03 — Reviewer workflow: partially demonstrated, still not defined.** The reviewer has now demonstrated a working access model (it read Issue #1 and the Notion documents through its connected integration and returned written corrections). Still not defined: the review cadence, the artifact flow for code reviews (in-repo PRs vs pasted diffs), and what formally counts as "review passed" (D-08).
4. **C-04 — Mock-data strategy for the frontend-only phases is implied but not specified.** Phases 1–3 build a full ordering UI with no backend permitted, so menu/order/bill data must come from somewhere. Recommended resolution (for Phase 1 approval, not now): write the OpenAPI contract first, build the frontend against a typed mock adapter that implements that contract, and swap in the real client at Phase 6. This preserves the AGENTS.md boundary and avoids rework.
5. **C-05 — Checked and consistent (recorded to show the check was done):** the phase numbering and content match between the master prompt and `AGENTS.md`; the payment-integrity rules match; the stack proposals match; "no scaffolding before approval" is consistent with "implementation when authorized"; and this report itself contains no implementation, honoring that rule. Re-checked in v0.2: `AGENTS.md` is installed and verified at the repository root (section 4).
6. **C-06 — Minor naming ambiguity.** "ROHI SYSTEM" vs repository name `ROHI-SYSTEM-QR-CODE-` (trailing hyphen, QR-only scope in name). Cosmetic; decide at D-12.

---

## 8. Technical risk register

Likelihood/impact: qualitative (High/Medium/Low). All items are manageable; none argues against the proposed scope.

| ID | Risk | L | I | Mitigation | First relevant phase |
| --- | --- | --- | --- | --- | --- |
| R-01 | Customer connectivity and data cost: internet penetration 20.5% (7.57M users at end-2026, DataReportal Digital 2027: Mozambique — verified, Appendix B); a GSMA-based study reported in October 2026 estimates only ~15% of the population can afford mobile internet, with >80% living on under USD 3/day | High | High | Make customer pages extremely light (small payloads, compressed/lazy images, no heavy client bundles); treat restaurant Wi-Fi as the primary pilot channel; set a payload budget from Phase 1 | 1–3 |
| R-02 | Low-end Android devices among customers and staff | High | Medium | Performance budget; Playwright device emulation in CI; real-device checks in the pilot | 3, 7 |
| R-03 | Real-time order updates (waiter/kitchen) tempt infrastructure complexity | Medium | Medium | Polling first; SSE/WebSockets only when a demonstrated requirement justifies them (per `AGENTS.md` infra rule) | 6 |
| R-04 | Printed QR codes encode a URL that must never break | Medium | High | Buy a stable domain before printing (D-05); QR codes point to own-domain paths with table tokens, never third-party shorteners | 2+ |
| R-05 | Tenancy drift during the frontend-only phases (singleton shortcuts in routes, contracts, fixtures) now that the multi-tenant direction is confirmed | Medium | Medium | Section 5 structure rules (restaurant-scoped routes, contracts, and fixtures from Phase 1); tenant-keyed schema from the first Phase 4 migration | 1–4 |
| R-06 | Payment integration complexity later (M-Pesa/e-Mola/mKesh provider onboarding, fees; IVA 16% bill correctness) | Medium | High | Keep payments out of the prototype; design a payment-adapter boundary; label simulation clearly; treat integration as separately approved scope | 5+ |
| R-07 | Data-protection law pipeline: the draft Personal Data Protection Law was submitted to Parliament in March 2026 and still awaits a vote; a National Data Protection Authority is planned only by 2030 | Medium | Medium | Privacy-by-design now: collect no customer PII the flow does not need (the 7-step flow needs none beyond an order reference) | All |
| R-08 | Cybersecurity Law (Law 13/2026) and Cybercrime Law (Law 14/2026) have been in force since 29 September 2026 with no transitional period; data-centre/cloud regulations are in force; INTIC operates registration/licensing for digital operators | Medium | Medium | Local counsel review before backend go-live (D-09); map obligations (incident reporting, audits) into Phase 7 hardening | 4+ |
| R-09 | Review latency: one AI developer, one reviewer (ChatGPT), two partners | Medium | Medium | Small increments, CI from Phase 1, an agreed review SLA (D-08) | All |
| R-10 | Scope creep from the long-term capability list | Medium | Medium | Phase gates plus one-page per-phase scope documents (already mitigated; keep discipline) | All |
| R-11 | Public repository exposure (business logic visibility later; secrets risk today is nil) | Low | Medium | Secrets policy already defined; decide visibility before code (D-13) | 1+ |
| R-12 | Single-AI-developer dependency (bus factor) | Low | Medium | Mirror decisions and instructions into the repository (README, decision log) so knowledge is not chat-only | All |

---

## 9. Review of the proposed technology stack

**Verdict: the proposed stack is appropriate for the scope and I recommend confirming it as-is at Phase 0 approval, with the adjustments listed at the end.** No dependencies have been installed — per `AGENTS.md`, choices remain proposals until approval.

| Proposal | Assessment | Notes |
| --- | --- | --- |
| Modular monolith (not microservices) | Agree | Correct for team size and scope; NestJS modules give internal boundaries without operational overhead |
| Next.js + React + TypeScript | Agree | One framework serves customer and staff UIs; strict TypeScript from day one |
| Tailwind CSS + shadcn/ui + Lucide | Agree | Consistent, accessible primitives; shadcn/ui code is copied in, avoiding lock-in; small bundles |
| React Hook Form + Zod | Agree | Zod schemas become the single source of validation truth, reused later by NestJS — same-language, same-rules validation on client and server |
| Vitest + React Testing Library + Playwright | Agree | The right trio; see testing strategy (section 14) |
| Node.js + NestJS + TypeScript + PostgreSQL + REST/OpenAPI (Phase 4+) | Agree | Cohesive typed stack; PostgreSQL is the right store for relational menu/order/bill data; OpenAPI-first contract also solves the frontend-only mock problem (C-04) |
| Redis, queues, WebSockets only when justified | Agree | Polling first; upgrade on evidence (R-03) |
| Cloud-first pilot | Agree | Pending provider/budget/region decision (D-04) and the regulatory check (R-08) |
| Portuguese-first UX, MZN formatting | Agree | Implement through an i18n layer and `pt-MZ` locale formatting from Phase 1, even if Portuguese-only (D-10) |

**Recommended adjustments (for approval, not yet applied):**

1. **Rendering strategy for low connectivity:** customer menu pages should be as static as possible (pre-rendered/cached, client components for interactivity) rather than depending on server round trips per request; revisit if hosting region latency to Mozambique is poor (test in pilot).
2. **Image strategy:** menu photos are the dominant payload risk — compression, lazy loading, small placeholder sizes, and text-first menus are the default; decide whether photos are even in the pilot scope.
3. **QR generation:** choose a small, typed QR-generation library at Phase 2 and generate codes only after the domain decision (D-05) and the URL-scheme decision (D-15) so printed codes never change; the scheme carries restaurant context by design (section 5.2).
4. **PWA/offline menu caching:** worth a decision — cheap resilience for weak connectivity (R-01); propose as a Phase 2+ enhancement, not Phase 1 scope.
5. **No additional frameworks, state libraries, or ORMs beyond the proposal at Phase 1**; a server-state library (e.g., TanStack Query) may be reconsidered when the real API exists — decide then, with evidence.

---

## 10. Is the initial prototype scope realistic?

**Yes — realistic as defined.** Reasons:

- The 7-step workflow is a well-trodden product pattern (QR-menu ordering with a kitchen display); nothing in it is technically novel.
- Simulated payment status removes the single hardest integration (mobile-money providers, of which Mozambique has three interoperable ones — see Appendix B) and the honest-labeling rule keeps the simulation trustworthy.
- Single restaurant, no customer accounts, no real payments, Portuguese-first only: each of these removes an entire class of complexity. Confirming the multi-tenant platform direction (section 5) does **not** add prototype scope — the demo still exercises one restaurant; only the structure of routes, contracts, and fixtures is tenant-shaped.

Where the real effort lives (so expectations are calibrated):

1. **Four distinct user experiences** — customer menu/cart, manager CRUD consoles, waiter order queue, kitchen board — each with its own UX demands. This, not any backend concern, is the bulk of Phases 2–3.
2. **Order state machine correctness** (submitted → accepted → preparing → ready → served; with bill steps) across multiple roles.
3. **Connectivity constraints** (R-01/R-02) demanding light pages — a design constraint from day one, not a later optimization.

**Recommendation: keep the pilot scope exactly as written; resist adding anything (photos optional, English toggle optional — both are explicit decisions, not defaults).** With that discipline, the prototype is comfortably achievable within the section 15 estimate.

---

## 11. Recommended technical architecture (target state, phase-mapped)

```text
                              CLOUD (provider, region, budget — D-04, pending)
  ┌────────────────────────────────────────────────────────────────────────────┐
  │                                                                             │
  │  Customer web app (public)              Staff web app (authenticated)      │
  │  scan QR → /r/{slug}/t/{token}          manager · waiter · kitchen views  │
  │  menu → order → bill; no login;           restaurant scope comes from     │
  │  restaurant context in the URL            auth (RBAC enforced server-side) │
  │      │                                        │                           │
  │      └──── REST over HTTPS (OpenAPI: /restaurants/{id}/... ) ─────┘       │
  │                                  │                                        │
  │                   NestJS API — modular monolith (multi-tenant)             │
  │                   modules: restaurants · menu · tables/QR · orders ·       │
  │                   bills · auth · payment adapter (simulated now,           │
  │                   real later)                                              │
  │                                  │                                        │
  │                   PostgreSQL — tenant-keyed data                            │
  │                   restaurants → branches → tables                          │
  │                   menu, orders, bills, staff memberships                     │
  │                   [Redis / queues / WebSockets — only when justified]       │
  └────────────────────────────────────────────────────────────────────────────┘
      QR codes: printed per table → own-domain URL carrying restaurant context
      + table token; scheme fixed before printing (D-05/D-15)
```

Key architectural decisions recommended for Phase 0 approval:

1. **OpenAPI contract first, mock adapter for Phases 1–3.** The frontend is built against a typed mock that implements the same contract the future NestJS API will expose. Phase 6 swaps the adapter, not the design. This respects "no backend in Phases 1–3" while eliminating throwaway work.
2. **Customer flow is unauthenticated by design** — an unguessable, restaurant-scoped table token in the QR URL identifies the table; no customer PII is collected. This is simultaneously the simplest, cheapest, and most privacy-protective option (R-07).
3. **Staff roles are the authorization perimeter:** manager (configuration, menu, tables/QR), waiter (order management), kitchen (order states). Exact permissions to be fixed in G-04 before Phase 4.
4. **Payment adapter boundary from the start:** a module interface that today only returns clearly-labeled simulated status, and later isolates any real provider integration behind the same boundary.
5. **Multi-tenancy by construction (per section 5):** `restaurant_id` on every tenant-scoped record from the first Phase 4 schema; branches as first-class entities; restaurant-scoped API paths and QR URLs from Phase 1; per-tenant RBAC at Phase 4. The pilot populates exactly one restaurant; the structure never assumes there is only one.
6. **Real-time order updates via polling until proven insufficient** (R-03); upgrade path documented, not built.

---

## 12. Recommended frontend structure (Phases 1–3)

**Route map (Next.js App Router):**

| Area | Route | Who | Purpose |
| --- | --- | --- | --- |
| Scan entry | `/r/:restaurantSlug/t/:tableCode` | Customer | Menu for the scanned table (QR target; restaurant context in the URL by design — R-04, section 5) |
| Order | `/r/:restaurantSlug/order/:orderId` | Customer | Order status and itemized view |
| Bill | `/r/:restaurantSlug/bill/:billId` | Customer | Bill + simulated payment status (clearly labeled) |
| Staff login | `/staff/login` | Staff | Authenticated entry |
| Waiter | `/staff/waiter` | Waiter | Order queue: accept/manage/serve |
| Kitchen | `/staff/kitchen` | Kitchen | Board: accept → preparing → ready |
| Manager console | `/manage` | Manager | Dashboard |
| — menu | `/manage/menu` | Manager | Categories, items, prices (RHF + Zod forms) |
| — tables & QR | `/manage/tables` | Manager | Tables, QR generation and print sheets |
| Root | `/` | — | Redirect to scan guidance or staff login |

**Multi-tenant note (section 5):** the restaurant path segment is reserved from Phase 1 even though the pilot populates exactly one restaurant; a compact-code alternative for QR brevity (server resolves the code to restaurant + branch + table) is acceptable if approved at D-15 — the underlying model is unchanged. Staff consoles take their restaurant context from authenticated membership, not from the URL.

**Folder layout (proposed at Phase 1 kickoff, for approval — not created now):**

```text
src/
  app/                      # route segments per the map above
  components/ui/            # shadcn/ui primitives
  components/domain/        # menu-item-card, order-card, kitchen-ticket, bill-view ...
  lib/api/                  # typed API client + mock adapter (Phases 1–3; restaurant-scoped calls)
  lib/validation/          # Zod schemas (shared source of truth)
  lib/i18n/                 # pt (default), en (if approved, D-10)
  lib/format/               # MZN currency + dates via pt-MZ locale
  hooks/
  types/
tests colocated as *.test.ts(x); e2e/ (Playwright) at root
```

**Conventions recommended:** strict TypeScript; every string through i18n keys (Portuguese default); every data view implements loading/empty/error states; forms exclusively React Hook Form + Zod; state kept minimal (URL state + component state; no global store in Phases 1–3); a payload budget for the customer menu page set at Phase 1 (indicative: well under ~150 KB gzipped for JS+CSS, images excluded and lazy-loaded); accessibility floors (contrast ≥ 4.5:1, tap targets ≥ 44 px, oversized fonts on the kitchen board for pass-through readability).

---

## 13. Security considerations

**Customer-facing surface (unauthenticated by design):**

- Table tokens in QR URLs must be unguessable (random, ≥64-bit entropy), never sequential codes; enumerate-resistant and scoped per restaurant (section 5.4).
- HTTPS only; content-security-policy baseline; no third-party trackers in the pilot.
- No customer personal data collected — the 7-step flow needs none. This is also the strongest privacy posture while data-protection law is in flux (R-07).
- Once the API exists: rate limiting on order submission and table-token validation.

**Staff/management surface:**

- Authentication with httpOnly secure-cookie sessions, sane expiry, no default/seed credentials in any environment.
- Role-based authorization enforced server-side only (client-side checks are UX, never security — the AGENTS.md rule).
- Audit log for menu/price changes and authentication events from Phase 4.

**Application and data:**

- Validation on both client (UX) and server (trust boundary) from the same Zod-derived rules; the server never trusts client-computed prices or bill totals — recalculate from stored menu data.
- Secrets only via environment variables/secret management; never in the public repository; `.gitignore` and scanning before first commit; lockfiles pinned; dependency additions reviewed (supply-chain hygiene).
- Data minimization and a stated retention window for orders/bills; backups once real data exists.

**Mozambique legal context (verified against the sources in Appendix B, all re-opened 2026-12-03; to be confirmed with local counsel — D-09; the AI developer does not give legal advice):**

- No comprehensive personal-data protection law is in force as of this report; the draft Personal Data Protection Law was approved by the Council of Ministers on 4 March 2026, announced as submitted to Parliament on 11 March 2026, and still awaits the Assembly vote; a National Data Protection Authority is planned only by 2030.
- The Cybersecurity Law (Law 13/2026) and the Cybercrime Law (Law 14/2026) entered into force on 29 September 2026 with no transitional period; they impose security duties and immediate incident-reporting obligations on operators, with corporate criminal liability.
- Data-centre and cloud-computing regulations have entered into force; INTIC operates a registration/licensing regime for digital platform operators and has begun granting licenses.
- Existing relevant instruments include the Constitution (Article 71), the Electronic Transactions Law (Law 03/2017 of 9 January 2017), Law 34/2014 (confidentiality of public-entity personal data), the Penal Code (Law 24/2019, as amended, Article 252), and the ratified African Union (Malabo) Cybersecurity and Personal Data Protection Convention.
- Practical implication: privacy-by-design now, minimal customer data, and a counsel review before the backend stores real operational data or the platform is commercialized — now more time-sensitive because the 2026 laws are already in force without a transition period.

**Payment integrity:** simulated payment status must be labeled "simulated/simulada" in the UI and in API responses; the adapter boundary (section 11) keeps future real integrations isolated.

---

## 14. Testing strategy (phase-mapped)

Per `AGENTS.md`: tests for meaningful behavior, documented how to run them, honest reporting of what was and was not run, and no feature claimed working until implemented and tested.

| Phase | Tests to introduce |
| --- | --- |
| 1 — Foundation | CI bootstrap (GitHub Actions; free on public repositories — still requires partner approval per the no-paid-services rule, D-13); lint + typecheck + Vitest units for helpers, formatting (MZN), and i18n key completeness |
| 2 — Modules | React Testing Library component tests per module; RHF+Zod form validation tests; mock-adapter contract tests (mock honors the OpenAPI contract) |
| 3 — Acceptance/freeze | Playwright end-to-end for the full 7-step flow across all four roles; device emulation for low-end Android profiles; accessibility smoke checks; freeze the suite as the regression baseline; draft the partner UAT script |
| 4 — Backend foundation | Contract tests generated from the OpenAPI spec; Nest integration tests against a test database; authentication/RBAC negative tests; cross-tenant isolation negative tests (staff of restaurant A cannot access restaurant B — section 5.4); migration tests |
| 5 — Business modules | Order state-machine tests (legal/illegal transitions); concurrency tests (two waiters acting on one order); bill arithmetic tests (totals, IVA display per partner decision D-14) |
| 6 — Integration | E2E against the real API; polling/refresh behavior; failure modes (API down, weak network, menu fallback) |
| 7 — Hardening/pilot | Security checklist review (OWASP ASVS level 1 as the baseline); a small load test (tooling/cloud spend requires approval); pilot dry-run with real staff in the restaurant; fixes tracked to closure |

Test data policy: seeded fixtures only; no real personal data in any environment; test instructions documented in the repository alongside the code they test.

---

## 15. Estimated development effort

**Assumptions (change any and the estimate changes):** one AI developer with the described review workflow; partner review cadence of roughly 2–3 rounds per week (partner decision latency is **excluded** from the ranges below); scope exactly the approved 7-step flow, no real payment integration, Portuguese-first only; restaurant-scoped routes, contracts, and fixtures adopted at Phase 1 per section 5; UX artifacts supplied by the partners before the end of Phase 1; hosting available from Phase 1.

| Phase | Scope | Calendar estimate |
| --- | --- | --- |
| 1 | Frontend foundation: conventions, layout, i18n, mock layer, CI | 1–2 weeks |
| 2 | Frontend modules, one at a time: customer menu/order/bill; manager menu/tables/QR; waiter; kitchen | 3–5 weeks |
| 3 | End-to-end acceptance and freeze | 1–2 weeks |
| 4 | Backend foundation: NestJS, PostgreSQL, auth/RBAC, OpenAPI | 2–3 weeks |
| 5 | Backend business modules: menu, orders, bills, tables/QR | 4–6 weeks |
| 6 | Frontend/backend integration (adapter swap, polling) | 2–3 weeks |
| 7 | Hardening, security review, pilot readiness | 2–4 weeks |
| **Total (Phases 1–7)** | | **≈ 15–25 calendar weeks** |

- **v0.2 note on multi-tenancy:** the ranges are unchanged from v0.1. The tenant-shaped structure from section 5 (restaurant-scoped routes, contracts, and fixtures) adds roughly half a week to one week, absorbed within the Phase 1–2 ranges, which already carried that headroom; the demo itself still exercises exactly one restaurant.
- A real payment integration (M-Pesa/e-Mola/mKesh or a gateway), if later approved, is a **separate scope** — indicative **3–6 additional weeks** plus provider onboarding and commercial decisions that belong to the partners, not the developer.
- These are estimates for planning, **not commitments**; re-baseline at every phase gate. Calendar time is dominated by review throughput (R-09), not by writing code.

---

## 16. Questions requiring decisions from the two partners

The AI developer does not make these decisions; they are recorded here for the partners to resolve. "Both" = both partners jointly. The **Status** column records the position as of 2026-12-03, after the first independent review round.

| ID | Decision needed | Why | Needed by | Suggested default (for consideration only) | Status (2026-12-03) |
| --- | --- | --- | --- | --- | --- |
| D-01 | Grant the AI developer authorized access to the Notion documents, or export them into the repository | Unblocks verification of every recorded decision (G-01) | Phase 0 close | Export as markdown into `docs/` and keep Notion as the authoring surface | **Open (blocker)** — login wall re-demonstrated on 2026-12-03 |
| D-02 | Which document set is canonical (4 links in the master prompt vs 5 in `AGENTS.md`)? | Prevents drift (C-01) | Phase 0 | Treat `AGENTS.md` as the index of record | Open |
| D-03 | Record the multi-tenant platform direction and the single-restaurant prototype stage in the Phase 0 decision record | Direction relayed from the product blueprint by the reviewer (section 5); the partners must record it formally — a relay is not partner sign-off | Phase 0 record | Confirm as relayed: multi-tenant platform, single-restaurant prototype with tenant-shaped structure | **Direction relayed — formal recording pending** |
| D-04 | Hosting provider, region, and monthly budget ceiling | Frontend demo from Phase 1; backend Phase 4 | Before first deployment | Low-cost managed platform; region with good latency to Mozambique (measure in pilot) | Open |
| D-05 | Domain name and its ownership, plus the QR URL scheme (restaurant-scoped paths vs compact codes) | Printed QR codes encode it permanently (R-04); the scheme carries restaurant context (section 5.2) | Before QR generation (Phase 2) | Register a stable domain early, owned by the partners; restaurant-scoped paths | Open |
| D-06 | Pilot restaurant agreement: which restaurant, Wi-Fi availability, staff devices, training, test window | Defines real NFRs and Phase 7 acceptance | Before Phase 7 (earlier preferred) | Confirm a venue with reliable Wi-Fi and 1–2 staff phones/tablets | Open |
| D-07 | The sign-off ritual for phase gates (who approves, recorded where) | "Explicit approval by both partners" needs an auditable form | Phase 0 close | Written approval as a repository decision record, signed off by both | Open |
| D-08 | ChatGPT reviewer access model and cadence; what counts as "review passed" | Review workflow partially demonstrated in this round (C-03) but cadence and pass criteria are still not defined | Phase 0 close | Reviewer reads draft PRs in-repo; findings resolved before merge | Open (partially demonstrated) |
| D-09 | Local counsel review of obligations (draft data-protection bill, Cybersecurity Law 13/2026, Cybercrime Law 14/2026, cloud regulations, INTIC registration, Electronic Transactions Law 03/2017) | Compliance before real data/commercialization; the 2026 laws are already in force | Before backend go-live | Engage Mozambique counsel at Phase 4 start | Open — more time-sensitive now |
| D-10 | i18n scope: Portuguese-only vs Portuguese + English | Phase 1 setup | Phase 1 | Portuguese-only, i18n layer present regardless | Open |
| D-11 | Branding assets (name styling, logo, colors, typography) — per-restaurant theming model | Phase 2 UI polish; multi-tenant branding tokens (section 5.3) | Phase 2 | Neutral interim styling is acceptable; per-restaurant tokens as placeholders | Open |
| D-12 | Keep or rename the repository `ROHI-SYSTEM-QR-CODE-` | Cheap now, disruptive later (F-5) | Phase 0 | Rename early if at all; GitHub redirects old URLs | Open |
| D-13 | Repository visibility (public vs private) and CI approval (GitHub Actions) | Security posture + no-paid-services rule | Before Phase 1 code | Public with strict secrets policy, or private for comfort; Actions free tier on public repos | Open |
| D-14 | Bill display: is 16% IVA to be shown as a line item in the pilot bill? (Rate verified at 16% standard — Appendix B; treatment of restaurant bills is a business/legal question) | Bill UI correctness (R-06); tax display rules are a business decision | Phase 2 | Confirm with the pilot restaurant's practice; not tax advice | Open |
| D-15 | Restaurant/branch/menu configuration model: menus per restaurant with per-branch overrides or not; QR URL scheme approval | The blueprint's branch capability reaches the data model, the API paths, and the printed codes (section 5) | Before the OpenAPI draft and any QR printing (Phase 1–2) | Menus belong to the restaurant; per-branch overrides deferred unless the blueprint requires them; restaurant-scoped URL paths | Open (new in v0.2) |

**Decisions that genuinely remain open (2026-12-03):** all of D-01 through D-15 remain formally open. D-03 is the only one with relayed content, and per `AGENTS.md` a reviewer relay is not partner sign-off. No Phase 0 decision has yet been recorded in the repository; the partners' written decisions are the gate.

---

## 17. Proposed Phase 0 exit criteria

Phase 0 can be considered complete when **all** of the following are true:

1. D-01 is resolved — the Notion decisions are accessible to the AI developer (authorized integration access) or exported into the repository — and this report's assumptions, including every reviewer-relayed statement, are verified against them, with any deltas flagged.
2. The outdated repository references in the Notion documents are corrected (G-15), with the corrected instances listed for the record by whoever applies them.
3. UX artifacts exist and are approved by both partners: user flows for the 7-step workflow across the four roles, a screen inventory, and wireframes (low fidelity acceptable).
4. The multi-tenant platform direction and the single-restaurant prototype stage are formally recorded by the partners in the Phase 0 decision record (D-03), and decisions D-01 through D-08 plus D-15 are recorded with owners and outcomes in the repository decision log.
5. This report (v0.2) has passed the independent ChatGPT review round, with findings addressed or explicitly accepted by the partners.
6. A one-page Phase 1 scope document (module order, NFRs including payload budget and device matrix, mock-contract approach, restaurant-scoped routes) is approved by both partners.
7. Repository entry criteria for Phase 1 are agreed: README, decision-log directory, `.gitignore`/env conventions, branch protection on `main`, CI approval. The `docs/phase-0/` directory created by this report begins that structure.
8. Phase 1 is authorized **in writing by both partners** — the gate defined in `AGENTS.md`.

Until then, per the standing rule, the AI developer writes no application code, installs no dependencies, and creates no scaffolding.

---

## 18. Recommended next steps (no implementation)

1. **Partners:** resolve D-01 (export the Notion decisions into the repository, or grant the developer authorized access) first — it unblocks verification of everything else — then work through the decision list (section 16).
2. **Partners + reviewer:** correct the outdated repository references in the Notion documents (G-15/F-6) and list the corrected instances for the record.
3. **Partners + AI developer:** produce the UX artifacts for the 7-step flow (screen inventory can start from the route map in section 12).
4. **AI developer, upon Phase 0 approval:** draft the one-page Phase 1 scope document for review and approval — still no code until written authorization.

---

## Appendix A — Source inventory

| Source | Link | Status |
| --- | --- | --- |
| `AGENTS.md` (repository) | https://github.com/contactrohisystem-rgb/ROHI-SYSTEM-QR-CODE-/blob/main/AGENTS.md | Read in full (5,105 bytes; commit `b923e11`) — installed at root and verified |
| Product Blueprint (Notion) | https://app.notion.com/p/42aedba2f33881afa598cd7a95c2386d | Login wall demonstrated (HTTP fetch + JS-rendered browser, 2026-12-03); multi-tenant direction relayed by the reviewer |
| Phase 0 Decision Record (Notion) | https://app.notion.com/p/42aedba2f338814a936ad72dbd25f519 | Login wall demonstrated (both methods, 2026-12-03); contents not yet verified by the developer |
| Development Plan (Notion) | https://app.notion.com/p/42aedba2f33881b792c2dad3b4e7d5ef | Login wall demonstrated (both methods, 2026-12-03); contents not yet verified by the developer |
| AI Developer Master Prompt (Notion) | https://app.notion.com/p/42aedba2f3388133a708fdec56d661b9 | Login wall demonstrated (both methods, 2026-12-03); tasking-message text used as a secondary source |
| Full AGENTS source notes (Notion) | https://app.notion.com/p/42aedba2f33881ed8feefde6660732e3 | Login wall demonstrated (JS-rendered browser, 2026-12-03); listed in `AGENTS.md` |
| Independent reviewer's correction round | Relay received via the tasking message, 2026-12-03 | Reviewer accessed all four Notion documents through its connected integration; corrections incorporated as relayed input |
| Repository/account metadata | GitHub API | Inspected (branches, commits, files, account repositories) |
| Market/legal research | See Appendix B | Re-opened and re-verified, 2026-12-03 |

## Appendix B — External references: verified facts, reported claims, and open legal questions

All sources below were re-opened on 2026-12-03 for this revision. Status meanings: **Verified fact** — the cited source states the figure or status, and the claim in this report matches it as scoped; **Reported claim** — a study or press report whose methodology this developer did not audit; **Open legal question** — for Mozambican counsel, not a developer conclusion (D-09).

### B.1 Internet access and mobile-data affordability

| Claim | Status | Source (date) | Scope of the claim |
| --- | --- | --- | --- |
| 7.57M internet users; 20.5% online penetration at end-2026 | Verified fact | DataReportal, *Digital 2027: Mozambique* — report for 2027 with data through October 2026 (accessed 2026-12-03): https://datareportal.com/reports/digital-2027-mozambique | Population 36.9M (UN, Oct 2026); 18.4M cellular mobile connections (49.9%); 4.39M social media identities (11.9%). DataReportal notes the figures may under-represent actual adoption and are not directly comparable across report years |
| 7.12M users; 19.8% penetration (2025) | Verified fact | DataReportal, *Digital 2026: Mozambique* (published 8 November 2025): https://datareportal.com/reports/digital-2026-mozambique | Data through October 2025; population 35.9M |
| 6.96M users; 19.8% penetration (start-2025) | Verified fact | DataReportal, *Digital 2025: Mozambique* (published 3 March 2025): https://datareportal.com/reports/digital-2025-mozambique | Data through January 2025 |
| Only ~15% of Mozambicans can afford mobile internet; network coverage around 90% (questioned by experts) | Reported claim | 360 Mozambique, "Only 15% of Mozambicans Can Afford Mobile Internet, Study Finds" (7 October 2026): https://360mozambique.com/innovation/telecom/only-15-of-mozambicans-can-afford-mobile-internet-study-finds | GSMA data presented by the Global Digital Inclusion Partnership; more than 80% of the population lives on less than USD 3 per day. An order-of-magnitude indicator for planning, not an audited statistic |

### B.2 Mobile money

| Claim | Status | Source (date) | Scope of the claim |
| --- | --- | --- | --- |
| M-Pesa (Vodacom), e-Mola (Movitel), mKesh (Tmcel); interoperable through SIMOrede since 1 July 2022 | Verified fact (single secondary source) | Omno, payments in Mozambique (page updated 29 October 2026): https://omno.com/coverage/mozambique | A commercial market-entry guide, not the regulator; corroborate with Banco de Moçambique when real payment integration is scoped |
| 494,955 mobile-money agents in Q2 2026 (up from 467,622 in Q1) | Verified fact | FurtherAfrica (1 October 2026), reporting Banco de Moçambique data: https://furtherafrica.com/2026/10/01/mozambique-mobile-money-agents-near-half-a-million | Central-bank figures relayed by the press |
| 24.6M e-money accounts (Nov 2025); 6.4M M-Pesa customers (Vodacom, Mar 2026); national instant payment system launched 2 March 2026; platform licensing under Decree 59/2023 | Verified facts | Omno (page updated 29 October 2026) | Market snapshot; whether ROHI requires a platform license is a counsel question (D-09) |

### B.3 VAT and tax treatment

| Claim | Status | Source (date) | Scope of the claim |
| --- | --- | --- | --- |
| Standard IVA rate 16% | Verified fact | PwC Worldwide Tax Summaries — Mozambique (accessed 2026-12-03): https://taxsummaries.pwc.com/mozambique and PwC VAT in Africa — Mozambique: https://www.pwc.co.za/en/publications/vat-in-africa/mozambique-overview.html; also Omno (updated 29 October 2026) | Standard rate; a 5% reduced rate applies to certain private health and education services, 0% to certain goods, and the standard regime applies above roughly MZN 2.5M turnover (Omno); VAT scope extended to specific electronic services (PwC) |
| IVA treatment and display on restaurant bills | Open legal question | — | Business/legal decision for the partners and counsel (D-14); the developer does not give tax advice |

### B.4 Data protection, cybersecurity, and platform regulation

| Claim | Status | Source (date) | Scope of the claim |
| --- | --- | --- | --- |
| No comprehensive data protection law in force; no general data protection authority (as of 2026-12-03) | Verified fact | OneTrust DataGuidance Mozambique jurisdiction tracker (news through 26 October 2026): https://www.dataguidance.com/jurisdictions/mozambique; DLA Piper, Data Protection Laws of the World — Mozambique (page last modified 17 February 2026): https://www.dlapiperdataprotection.com/index.html?t=law&c=MZ | Sectoral instruments still apply (last row of this table) |
| Draft Personal Data Protection Law: approved by the Council of Ministers 4 March 2026; announced as submitted to Parliament 11 March 2026; awaiting the Assembly vote | Verified fact | DataGuidance news (11 March 2026) and jurisdiction tracker; lawlab research hub: https://research.lawlab.africa/mozambique; PLMJ informative note (5 November 2025, on the earlier draft): https://www.plmj.com/en/knowledge/informative-notes/Mozambique-Personal-Data-Protection-Bill/34166 | Status can change quickly; re-check at counsel review (D-09) |
| Cybersecurity Law (Law 13/2026) and Cybercrime Law (Law 14/2026) in force since 29 September 2026, no transitional period; duties include technical and organizational measures, periodic vulnerability audits, immediate incident reporting to the National Cybersecurity Centre, and corporate criminal liability | Verified fact | LM Advogados legal alert: https://lmadvogados.co.mz/en/legal-alerts/leis-13-14-2026-ciberseguranca; DataGuidance news (Official Gazette publication announced 7 July 2026; effective 29 September 2026) | Law-firm summary; whether ROHI falls under any operator duties is a counsel question (D-09) |
| Data-centre and cloud-computing regulations in force; INTIC registration/licensing of digital operators strengthened; first licenses granted to platform operators and data centres (23 June 2026) | Verified fact | DataGuidance news items (13 October 2026; 26 October 2026; 23 June 2026) | Applicability to ROHI is a counsel question (D-09) |
| Sectoral instruments: Constitution Article 71; Electronic Transactions Law (Law 03/2017 of 9 January 2017); Law 34/2014; Penal Code (Law 24/2019, as amended by Law 17/2020) Article 252; AU Malabo Convention signed 26 June 2018, ratified 21 January 2020 | Verified facts | DataGuidance jurisdiction summary; official statute text (cedsif.gov.mz): https://www.cedsif.gov.mz/cedsifportal/wp-content/uploads/2022/04/Lei-de-Transac%C3%A7%C3%B5es-Electr%C3%B3nicas.pdf | As described by the cited trackers |
| A National Data Protection Authority and a National AI Commission are planned by 2030 | Reported plan | 360 Mozambique (November 2026), reporting the Five-Year Plan for Public Administration Reform 2026–2030, per Lusa/Diário Económico: https://360mozambique.com/economy/mozambique-plans-data-protection-and-ai-authorities-by-2030 | Government plan, not law; the authority would supervise 360 public and private institutions on data protection and digital security |

Market figures vary by source and should be treated as indicative; the pilot restaurant's own conditions (D-06) are the operative constraint.

## Appendix C — Glossary

- **ADR** — architecture decision record; a short document capturing one decision, its context, and its outcome.
- **IVA / VAT** — imposto sobre o valor acrescentado, Mozambique's value-added tax; standard rate 16%, verified against PwC tax guides and dated market sources (Appendix B.3).
- **MZN** — Mozambican metical, the currency the bill UI must format (pt-MZ locale).
- **Modular monolith** — a single deployable application organized into well-bounded internal modules.
- **Multi-tenancy** — one deployment of the platform serving multiple independent restaurants (tenants), with their data isolated from each other.
- **OpenAPI** — a machine-readable specification of a REST API's contract; here, written before implementation so the frontend can be built against a mock.
- **RBAC** — role-based access control; permissions derived from staff roles (manager, waiter, kitchen), scoped per restaurant.
- **SIMOrede** — Mozambique's mobile-money interoperability network through which M-Pesa, e-Mola, and mKesh interoperate (since July 2022).
- **Mock adapter** — a development-time implementation of the API contract that returns controlled fake data; swapped for the real client at integration.
- **PWA** — progressive web app; browser features (caching, installability) that improve resilience on weak connections.
- **Tenant-safe schema** — database design that already carries a tenant identifier (`restaurant_id`), so serving additional restaurants is a data change, not a rebuild.
- **Phase gate** — the rule that no phase begins without explicit written approval from both partners.

---

## Appendix D — Revision history (v0.1 to v0.2, 2026-12-03)

v0.1 is preserved as delivered (the file delivered to the partners; its summary is the original body of Issue #1). This v0.2 was revised after the first independent review round. Every change:

1. **Notion-access finding corrected and evidenced.** v0.1 said the documents were "not accessible." All four URLs (and the fifth link listed in `AGENTS.md`) were re-attempted on 2026-12-03 by two methods — a plain HTTP fetch and a JavaScript-rendered headless browser — and every attempt received the workspace sign-in wall. Corrected finding: the documents are accessible with workspace authorization (the reviewer's connected integration read them) and are inaccessible to this developer's unauthenticated toolchain. G-01 and D-01 are reframed from "grant access / export" to "grant authorized integration access / export into the repository."
2. **Multi-tenant direction reconciled.** The reviewer relayed from the product blueprint that multiple restaurants and branches are a foundational platform capability, with the first prototype demonstrating one restaurant. New section 5 answers the reviewer's four questions: prototype versus platform, representation of restaurant and branch context, decisions needed now, and security/data-isolation requirements for later. C-02 moves from open fork to relayed-resolution pending formal partner recording (D-03); R-05 is reframed from "tenancy retrofit cost" to "tenancy drift during the frontend-only phases"; the architecture diagram, route map, API scoping, security, and testing sections were updated accordingly; D-15 (restaurant/branch/menu model and QR URL scheme) was added.
3. **Repository information stated explicitly.** `AGENTS.md` is installed at the repository root and verified (commit `b923e11`, 2026-12-03); nothing about its installation is described as pending. The outdated repository references reportedly present in some Notion documents are recorded as G-15/F-6 with the canonical reference text; because the developer demonstrably cannot read those documents, the reviewer or partners should enumerate the specific instances (requested in the Issue #1 update).
4. **Research claims re-verified with dated sources (Appendix B, restructured).** Every claim now carries a status (verified fact / reported claim / open legal question), a source with its publication or update date, and the scope of the claim. The v0.1 citation "Digital 2027: Mozambique" was confirmed to exist — an initial fetch failure was a rendering artifact; browser verification confirmed 7.57M users / 20.5% penetration / end-2026. The "only 15% can afford mobile internet" figure is retained as a reported claim with its source, date, and basis (GSMA data via the Global Digital Inclusion Partnership). IVA 16% is confirmed by two PwC tax guides plus the Omno page. The cybersecurity/cybercrime laws are cited by number (Law 13/2026, Law 14/2026) with the 29 September 2026 in-force date (LM Advogados; DataGuidance). The draft data-protection bill status is verified as submitted-to-Parliament-and-awaiting-vote (Council of Ministers approval 4 March 2026). Legal conclusions are separated from facts and routed to local counsel (D-09). The v0.1 supplementary Club of Mozambique citation was consolidated into the re-verified DataReportal trend series.
5. **Registers and lists updated.** G-01 reframed; G-15 added; C-02 resolved-pending-recording; C-03 partially demonstrated; C-05 re-checked; R-01, R-05, R-07, R-08 updated; D-03 reframed; D-05 broadened; D-11 broadened; D-14 annotated; D-15 added; per-decision status column added with a genuinely-open summary; exit criteria updated to eight items (adding verification of relayed statements and the Notion correction pass).
6. **Effort estimate.** Ranges unchanged (15–25 calendar weeks for Phases 1–7; real payments separately 3–6 additional weeks); the multi-tenant preservation overhead (~0.5–1 week) is stated as absorbed within the existing ranges; one assumption added (restaurant-scoped routes, contracts, and fixtures at Phase 1).
7. **Delivery.** v0.2 is committed to the repository at `docs/phase-0/TECHNICAL-READINESS-REPORT.md` (documentation only — no application code, dependencies, or scaffolding) and Issue #1 is updated with the corrected findings and the link to the report. Phase 1 remains blocked; no Phase 0 approval is granted or implied by this revision — that approval belongs to the partners alone.

---

*Prepared by the AI developer for review by the project partners and the independent technical reviewer. v0.2, 2026-12-03. The only repository change made for this revision is the documentation file containing this report; no application code, dependencies, or scaffolding were created. All Phase 0 product decisions remain with the partners.*
