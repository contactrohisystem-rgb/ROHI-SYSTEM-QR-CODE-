# ROHI SYSTEM — Phase 1 / P1-01 Decision Sheet

| Field | Value |
|---|---|
| Version | v0.1 — PROPOSAL FOR BOTH PARTNERS |
| Date | 2026-12-03 |
| Work item | P1-01 — Confirm stack, package manager, supported browsers and initial device matrix |
| Status | NOT APPROVED — no implementation authorization |
| Governing documents | Phase 0 Closure Package v1.2; Phase 1 Scope Draft v0.1; UX & Functional Specification v0.3 |

## Purpose

Resolve the first Phase 1 planning item before any application code or dependency installation. This sheet presents a low-complexity baseline for the two partners to approve or amend. It is not an implementation instruction.

## A. Proposed frontend stack

| Area | Proposal | Reason / constraint |
|---|---|---|
| Framework | Next.js + React + TypeScript | Matches the existing project plan; structured routing and typed UI |
| Styling | Tailwind CSS | Shared responsive design tokens and consistent layouts |
| Accessible UI primitives | shadcn/ui built on Radix primitives, selectively | Use only components needed; avoid unnecessary bundle weight |
| Icons | Lucide | Consistent lightweight icon set |
| Forms | React Hook Form + Zod, only when forms are introduced | Shared validation approach |
| Component tests | Vitest + React Testing Library | Fast local feedback |
| Browser tests | Playwright | Smoke tests for responsive navigation and core shell |
| Package manager | pnpm (proposal) | Workspace-friendly and efficient; partners may choose npm instead |
| Runtime | Current supported Node.js LTS at implementation start | Pin exact version in repository after approval |

No package should be installed until the partners approve this baseline and explicitly authorize Phase 1 implementation.

## B. Proposed repository boundaries

- Frontend only in Phase 1.
- Keep the prototype single-restaurant in populated demo data, while routes and mock context remain restaurant-scoped to preserve the multi-tenant platform direction.
- No backend, database, authentication, production authorization, real payment, POS connection or deployment work.
- Use synthetic fixtures and typed mock-service boundaries only.
- Do not create Phase 2 business modules during this foundation phase.

## C. Brand and design-system baseline

All ROHI-owned software must use the official ROHI SYSTEM website identity. These are the verified website design tokens to carry into the software design system:

| Token | Value | Intended use |
|---|---|---|
| Deep Navy | #0B1220 | Primary dark surfaces, hero/footer, key navigation |
| Navy Soft | #111A2E | Layered dark surfaces |
| Electric Teal | #20C7C9 | Signature accent and primary highlights |
| Teal Soft | #1AA9AB | Hover/pressed accent |
| Ink | #111827 | Primary text |
| Ink Soft | #667085 | Secondary text |
| Cloud | #F5F7FA | Light page surface |
| White | #FFFFFF | Cards and clean backgrounds |
| Border | #E6E8EC | Dividers and component borders |
| Dark background | #070B14 | Dark theme background |
| Dark card | #101828 | Dark theme cards |
| Typography | Manrope; JetBrains Mono for technical/data contexts | Match the website identity |

Rules:
1. Use shared named design tokens; do not invent a second ROHI palette.
2. Light and dark themes may arrange surfaces differently but retain the same brand identity.
3. Customer-owned software may use that customer's approved branding; ROHI-owned platform software retains ROHI identity.
4. Status must not be communicated by colour alone.
5. Confirm exact font asset/licensing and implementation method before bundling fonts.

## D. Proposed initial device and browser matrix

| Priority | Target | Validation viewport / notes |
|---|---|---|
| P0 | Android Chrome, low-end device class | 360×800 CSS px; constrained memory and mobile data |
| P0 | Android Chrome, common mid-range device | 390×844 CSS px |
| P0 | Desktop Chrome / Edge | 1366×768 |
| P1 | Tablet browser | 768×1024 |
| P1 | Safari on iOS, where a test device is available | 390×844 |
| P2 | Other browsers based on pilot-user evidence | Add only when justified |

The matrix is a proposed minimum, not a claim that every physical device is available for testing. Record actual device/browser versions used during acceptance.

## E. Proposed frontend quality targets

- Core shell usable from 360 CSS px width without horizontal overflow.
- Portuguese default; English supported through a localization pattern.
- MZN/MT display conventions consistent throughout.
- Keyboard navigation, visible focus, semantic labels and accessible contrast.
- Reusable loading, empty, error, success/confirmation and poor-connectivity states.
- Never imply that an unconfirmed order was received or that an offline action succeeded.
- Measure bundle and transfer budgets against a documented baseline; treat numeric budgets in the Phase 1 scope as provisional until partner approval.

## F. Decisions required from both partners

For each item, record APPROVE, AMEND or DEFER, plus the rationale for any amendment or deferral.

1. Frontend stack: Next.js, React, TypeScript and Tailwind.
2. UI primitives: selective shadcn/ui / Radix use.
3. Package manager: pnpm or npm.
4. Test baseline: Vitest, React Testing Library and Playwright.
5. Browser/device matrix in section D.
6. Official ROHI brand tokens and typography in section C.
7. Portuguese default and English support.
8. P1-01 lead and independent reviewer.
9. Whether any item is explicitly deferred, with reason and impact.

## G. Gate and next action

P1-01 is complete only after both partners record their decisions. The decisions must be copied into the canonical GitHub decision record and Notion plan.

**This document does not authorize implementation.** Phase 1 remains blocked until:
- Phase 0 closure criteria are satisfied or explicitly deferred with partner rationale;
- both partners approve the complete Phase 1 scope;
- both partners explicitly authorize Phase 1 implementation in writing.

Until then: no code, dependency installation, scaffolding, purchases or repository setting changes.
