# ROHI SYSTEM — AI Developer Instructions

## Project identity
- Product: ROHI SYSTEM, an independent restaurant technology platform.
- Repository: https://github.com/contactrohisystem-rgb/ROHI-SYSTEM-QR-CODE-
- Default branch: `main`.
- Market and initial operating context: Mozambique.
- This repository is separate from the existing ROHI SYSTEM marketing/website repository. Do not modify or copy that project unless explicitly instructed.

## Source of truth
Read and follow the project decisions and specifications in these Notion documents before implementation:
- Product blueprint: https://app.notion.com/p/42aedba2f33881afa598cd7a95c2386d
- Phase 0 decision record: https://app.notion.com/p/42aedba2f338814a936ad72dbd25f519
- Prototype and phase-gated development plan: https://app.notion.com/p/42aedba2f33881b792c2dad3b4e7d5ef
- Canonical AI Developer Master Prompt: https://app.notion.com/p/42aedba2f3388133a708fdec56d661b9
- Full AGENTS source notes: https://app.notion.com/p/42aedba2f33881ed8feefde6660732e3

If repository instructions conflict with an approved Notion decision, stop and flag the conflict. Do not silently choose.

## Non-negotiable phase gates
The project is phase-gated. Never start work in a later phase without explicit approval from the human project owners.
1. Phase 0 — product, UX, technical, operational, and partner agreements.
2. Phase 1 — frontend foundation only.
3. Phase 2 — frontend modules, one at a time.
4. Phase 3 — frontend end-to-end acceptance and freeze.
5. Phase 4 — backend foundation.
6. Phase 5 — backend business modules.
7. Phase 6 — frontend/backend integration.
8. Phase 7 — hardening and pilot readiness.

**Current rule:** Phase 1 is blocked until Phase 0 is explicitly approved by both partners. Do not create backend implementation during Phases 1–3.

## Product scope
The initial prototype is intended to demonstrate this workflow:
1. Manager configures restaurant menu and tables.
2. Customer scans a table QR code and browses the menu.
3. Customer submits an order.
4. Waiter manages the order.
5. Kitchen accepts, prepares, and marks the order ready.
6. Waiter serves the order.
7. Bill and simulated payment status are displayed.

Longer-term capabilities may include digital payments, reservations, POS integration, inventory, reporting, loyalty/promotions, and waiter management. Do not implement these early capabilities unless the relevant phase and scope are approved.

## Technical direction (proposed, not final approval)
The current proposed direction is a modular monolith, not microservices:
- Frontend proposal: Next.js, React, TypeScript, Tailwind CSS, shadcn/ui, Lucide.
- Forms and validation proposal: React Hook Form and Zod.
- Frontend testing proposal: Vitest, React Testing Library, and Playwright.
- Backend proposal for a later approved phase: Node.js, NestJS, TypeScript, PostgreSQL, REST/OpenAPI.
- Add Redis, queues, WebSockets, or other infrastructure only when a demonstrated requirement justifies them.
- Cloud-first for the pilot; do not introduce a physical server without an approved evidence-based decision.
- Portuguese-first customer/staff UX and MZN currency formatting are proposed requirements to validate.

Treat all stack choices as proposals until Phase 0 approval. Do not install dependencies or scaffold an application before the phase gate is approved.

## Engineering rules
- Prefer simple, maintainable, secure solutions over premature complexity.
- Keep secrets, API keys, passwords, and private credentials out of source control.
- Validate all untrusted input on the server when a backend exists.
- Enforce authentication and role-based authorization for staff and management functions.
- Protect customer, restaurant, order, and payment data.
- Never represent a simulated payment as a real payment.
- Do not claim a feature works unless it has been implemented and tested.
- Add tests for meaningful behavior and document how to run them.
- Keep changes focused; avoid unrelated refactors.
- Do not add paid services or infrastructure without approval.
- Do not make irreversible production changes without explicit approval.

## AI development workflow
For each task:
1. Confirm the approved phase and relevant Notion requirements.
2. State the intended scope and acceptance criteria.
3. Inspect the existing repository before editing.
4. Make the smallest coherent change.
5. Run relevant checks and tests; report anything not run.
6. Summarize files changed, decisions made, test results, and remaining risks.
7. Stop at the phase boundary and request human approval.

AI-generated work must be reviewed and approved by the human project owners. Do not make product, commercial, legal, partner-equity, or payment-provider decisions on their behalf.

## Git workflow
- Work in this repository only for the restaurant platform.
- Use descriptive branches and commit messages when asked to implement.
- Do not force-push, delete branches, rewrite history, or change repository settings without explicit approval.
- Do not merge or deploy without explicit approval.
