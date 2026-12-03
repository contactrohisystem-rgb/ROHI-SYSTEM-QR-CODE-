# ROHI SYSTEM — Phase 1 Scope Draft

| Field | Value |
|---|---|
| Version | v0.1 — DRAFT FOR BOTH PARTNERS' REVIEW |
| Prepared | 2026-12-03 |
| Phase | 1 — Frontend Foundation |
| Related project | ROHI SYSTEM restaurant platform |
| Source of truth | Phase 0 Closure Package v1.2; UX Functional & Architecture Specification v0.3; Visual Design System & Prototype Wireframes v0.1; Prototype & Phase-Gated Development Plan |
| Current authorization | Planning document only. No code, dependencies, scaffolding or implementation authorized by this draft. |

## 1. Objective

Establish a small, maintainable, responsive frontend foundation for the ROHI SYSTEM prototype. The result is a running frontend shell, shared design tokens and reusable UI primitives, role-aware layout patterns, route conventions, quality tooling and a documented way to use typed mock contracts in later frontend module work.

The first prototype remains a **single-restaurant demonstration with multi-tenant-shaped structure**. The work in this phase is frontend-only. There is no backend.

## 2. Phase 1 deliverables

1. **Frontend application foundation** — Next.js, React and TypeScript baseline, subject to partner confirmation of the proposed stack; documented local setup and scripts.
2. **Design-system foundation** — approved tokens for color, typography, spacing, radii, elevation, focus, breakpoints and status presentation; accessible base components for buttons, inputs, labels, cards, navigation, dialogs, tables and status indicators.
3. **Responsive application shell** — header, navigation/sidebar, page container, restaurant/branch context placeholder and consistent page structure.
4. **Role-oriented layout patterns** — separate layout/navigation configurations for manager, waiter and kitchen workspaces; customer-facing shell kept lightweight and mobile-first. No production authentication or authorization.
5. **Route conventions** — restaurant-scoped route design from the beginning. Proposed customer route pattern: `/r/[restaurantSlug]/...`; proposed staff workspace pattern: `/app/[restaurantSlug]/...`. Final route names are subject to partner approval before implementation.
6. **Shared frontend conventions** — TypeScript strictness, component naming, folder boundaries, error handling conventions, form patterns and mock-service boundary notes.
7. **Quality tooling** — formatting, linting, type-checking, component-test setup and a minimal browser smoke-test setup, subject to the approved dependency list.
8. **Foundation documentation** — README setup guide, design-token/component reference, route map, test commands and recorded decisions.

## 3. Work breakdown and order

| ID | Work item | Output / acceptance evidence |
|---|---|---|
| P1-01 | Confirm stack, package manager, supported browsers and initial device matrix | Written decision record; no unapproved dependency |
| P1-02 | Establish frontend app structure and TypeScript conventions | App starts locally; strict type-check passes |
| P1-03 | Define design tokens and typography | Tokens documented and consistently applied |
| P1-04 | Build accessible primitive components | Keyboard/focus/labels/disabled states demonstrated; component tests pass |
| P1-05 | Build responsive global shell and navigation | Header/sidebar/content layouts work at target widths |
| P1-06 | Add manager, waiter and kitchen layout variants | Correct role-specific navigation and page framing; no access-control claims |
| P1-07 | Establish restaurant-scoped route conventions and synthetic context fixtures | Route examples and mock context work without a backend |
| P1-08 | Add loading, empty, error, offline/poor-connection and confirmation patterns | Reusable states documented and demonstrated |
| P1-09 | Configure lint, format, type-check and component/browser smoke tests | Commands documented; required checks pass |
| P1-10 | Documentation, partner demo and review | Setup docs complete; review findings resolved; written sign-off |

Work is sequential where dependencies exist. Do not start Phase 2 screens/modules until Phase 1 is accepted.

## 4. Non-functional requirements and provisional budgets

These are **proposed targets for partner approval**, not measured facts or guarantees:

- Mobile-first, usable at 360 CSS px width; no horizontal scrolling for core shell content.
- Responsive validation at 360×800, 390×844, 768×1024 and 1366×768.
- Android test coverage: low-end device class (approximately 2 GB RAM), mid-range Android, current Chrome Android; also current desktop Chrome/Edge and Safari iOS where available.
- Initial-route JavaScript target: at or below 250 KB compressed (gzip/Brotli), excluding separately loaded route chunks; investigate any justified exception.
- Initial page transfer target: at or below 1.5 MB excluding user-triggered media; optimize fonts and images and measure on a throttled mobile connection.
- Avoid heavy animation and large dependencies; lazy-load noncritical content.
- Target WCAG 2.2 AA practices for contrast, keyboard access, visible focus, semantic structure and form labels. A formal audit is later hardening work.
- Portuguese is the default interface language; English must be supported by the established localization pattern. Exact translations are reviewed by the partners.
- Currency display examples use MZN/MT consistently; no real transactions.
- Poor-connectivity and offline states must be understandable. Phase 1 does **not** implement offline order submission or claim that an unconfirmed order was received.

Budgets must be measured against a documented baseline during implementation and may be adjusted only with a recorded reason and partner approval.

## 5. Mock-contract and data boundaries

- No network calls, backend endpoints, database schema or server deployment in Phase 1.
- Use synthetic data only.
- Establish a clear frontend boundary for typed mock services; later screens should consume services rather than embed fixture data in components.
- Keep canonical names aligned with the product specification: Restaurant, Branch, User, Role, DiningTable, MenuCategory, MenuItem, ModifierGroup, ModifierOption, Order, OrderItem, OrderStatus, Bill, PaymentRecord and PaymentStatus.
- Restaurant context is explicit in routes and mock fixtures even though only one restaurant is populated.
- The approved order lifecycle and role transition rules remain governed by the canonical specification; do not silently invent or change business rules in the UI foundation.
- Simulated payment only throughout Phases 1–3. No provider SDKs, payment credentials or live transaction flows.

## 6. Explicit exclusions

- Backend, database, API server, authentication, production authorization and production tenant-isolation enforcement.
- Menu, tables/QR, customer ordering, waiter queue, kitchen board and billing feature modules; these are Phase 2, built one module at a time.
- Real POS integration, real payments, payment provider selection, reservations, delivery engine, inventory, loyalty, promotions and advanced analytics.
- Full offline ordering or local queueing that could imply an order was accepted.
- Production hosting, domain purchase, physical server purchase or other spending.
- Microservices, Redis, queues or WebSockets without a separately approved evidence-based requirement.

## 7. Phase 1 exit / acceptance gate

Phase 1 is complete only when:

- The frontend foundation runs from a clean documented setup.
- Design tokens and base components are documented and consistently used.
- Responsive shell and role-oriented layouts pass the agreed device/browser matrix.
- Keyboard navigation, focus visibility, semantic labels and contrast checks pass the agreed baseline.
- Restaurant-scoped route conventions and typed mock-service boundaries are demonstrated.
- Loading, empty, error, confirmation and poor-connectivity patterns are reusable and tested.
- Lint, formatting, type-check and component/smoke tests pass.
- No backend or Phase 2 business modules have been introduced.
- No critical/high-severity defects remain open.
- Documentation and GitHub pull request are reviewed by the other partner.
- Both partners provide written Phase 1 completion sign-off before Phase 2 begins.

## 8. Partner decisions required before Phase 1 implementation

- Approve or revise the proposed frontend stack and package manager.
- Approve the route patterns and folder structure.
- Approve the provisional performance budgets and device/browser matrix.
- Approve the Phase 1 deliverables, exclusions and exit gate.
- Confirm the Phase 1 lead/reviewer assignment and how written approvals will be recorded.
- Confirm that Phase 0 closure requirements have been satisfied or explicitly deferred with rationale.
- Provide explicit written authorization from both partners to begin Phase 1 implementation.

## 9. Gate status

**Phase 1 scope: DRAFT — not yet approved.**

**Implementation authorization: NOT RECORDED.**

Both partners' Phase 0 approval has been reported by the project owner in the ChatGPT conversation. That report is recorded as an approval statement, not as independently submitted signatures. The Phase 0 Closure Package v1.2 still contains closure criteria whose completion/deferment must be reconciled and recorded. This draft does not override those requirements.

No application code, dependency installation, scaffolding, purchases or repository setting changes are authorized by this document.
