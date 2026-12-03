# ROHI SYSTEM — Phase 1 Scope & Authorization

**Version:** 0.1  
**Date:** 2026-12-03  
**Status:** DRAFT FOR BOTH-PARTNER REVIEW — NOT AUTHORIZED FOR IMPLEMENTATION  
**Repository:** https://github.com/contactrohisystem-rgb/ROHI-SYSTEM-QR-CODE-

> This document prepares Phase 1 in response to the project owner's request to proceed. It does not close Phase 0, approve the proposed technology stack, or authorize coding. Both partners must approve this exact scope and explicitly authorize Phase 1 in writing before implementation begins.

## 1. Phase objective

Establish a reliable, responsive frontend foundation for the ROHI SYSTEM prototype. Deliver a running frontend shell, reusable visual primitives, role-specific layout shells, and basic quality tooling. Do not build the operational product modules in this phase.

## 2. Scope — included

1. Inspect and document the current repository state before changes.
2. Create the frontend application using the approved framework and language **only after the stack decision is formally approved**. Current proposal: Next.js, React and TypeScript.
3. Configure the approved styling/component approach. Current proposal: Tailwind CSS, shadcn/ui and Lucide.
4. Establish design tokens and foundations: typography, spacing, color, borders, radii, focus states, responsive breakpoints and accessible status treatments, aligned with the Phase 0 UX design system.
5. Build the responsive application shell: header, navigation/sidebar, content region and mobile navigation behavior.
6. Establish layout shells for the four prototype roles: manager, customer, waiter and kitchen. These are layout/navigation foundations only; no complete role modules.
7. Create reusable foundational components only: buttons, inputs, labels, cards, tables, dialogs, navigation items and status badges, as justified by the approved design system.
8. Establish shared patterns for loading, empty, error, validation, confirmation and success feedback.
9. Configure linting, formatting, type checking and frontend test commands using approved tools.
10. Add minimal tests for shared components, layout behavior, navigation and responsive/accessibility basics.
11. Update setup instructions and a Phase 1 acceptance checklist.

## 3. Explicit exclusions

- No backend, API server, database, migrations or authentication service.
- No real business modules: menu management, customer ordering, waiter queue, kitchen workflow, billing, payments, tables/QR administration or reports. These belong to later approved frontend module work.
- No real payment processing. Payment remains simulated in the prototype and is outside Phase 1.
- No POS connectors, reservations, inventory, loyalty, delivery dispatch or subscription billing.
- No production deployment, domain purchase, paid service, hosting purchase or physical server purchase.
- No real customer, restaurant or payment data; use synthetic data only.
- No unapproved dependency, architecture, contract or repository-settings changes.

## 4. Proposed technical baseline — requires partner approval

- Next.js + React + TypeScript.
- Tailwind CSS + shadcn/ui + Lucide.
- React Hook Form + Zod only if a real Phase 1 form need justifies inclusion.
- Vitest + React Testing Library; Playwright for browser-level checks if approved and practical.
- Frontend-only; no backend implementation in Phases 1–3.

The above is a proposal, not an approved stack. Before implementation, both partners must explicitly approve the framework, styling/component approach and test tooling. Any dependency not listed must be justified and approved before installation.

## 5. UX and quality requirements

- Portuguese-first interface foundations with English-ready internationalization structure; do not hardcode user-facing strings in ways that prevent translation.
- Responsive behavior for small mobile screens, tablets and desktop.
- Mobile-first customer layout; operationally clear staff layouts.
- Accessible semantic structure, keyboard navigation, visible focus, adequate contrast and status communication that does not rely on color alone.
- Low-end Android and mobile-browser performance considered.
- Reusable loading, empty, error, validation and confirmation states.
- No dead buttons or controls that appear functional but do nothing.
- No fabricated success states or claims that server-side actions occurred.

## 6. Deliverables

- Running frontend application in the repository.
- Documented, approved design tokens and foundational component set.
- Responsive application shell and navigation.
- Manager, customer, waiter and kitchen layout shells.
- Reusable feedback/state patterns.
- Lint, formatting, type-check and test commands.
- Tests for the foundation.
- Updated README/setup documentation.
- Completed Phase 1 acceptance checklist and demo evidence.

## 7. Acceptance criteria

Phase 1 is complete only when:

- The application starts locally using documented commands.
- The agreed layouts render at agreed mobile, tablet and desktop viewport sizes.
- Navigation works and has no dead destinations or misleading controls.
- Shared components have documented variants and basic tests.
- Loading, empty, error, validation and confirmation patterns are demonstrated.
- Portuguese/English-ready structure is present for user-facing copy.
- Keyboard access, visible focus and basic contrast checks pass.
- Lint, type checking and tests run; actual results are recorded.
- No backend, database, production payment or Phase 2 business module has been introduced.
- Both partners review the deliverables and provide written Phase 1 completion sign-off.

## 8. Work sequence

1. Confirm Phase 0 closure requirements are complete or explicitly deferred by both partners.
2. Obtain both partners' written approval of this Phase 1 scope and technical baseline.
3. Obtain both partners' explicit written authorization to start Phase 1.
4. Inspect repository and prepare a short implementation plan and file map.
5. Implement the frontend foundation in small reviewable changes.
6. Run and record checks; demonstrate responsive layouts.
7. Obtain partner review and Phase 1 completion sign-off.
8. Stop. Phase 2 requires a separate approval.

## 9. Current approval record

- Project owner has requested that Phase 1 proceed.
- The owner previously reported that the second partner approved Phase 0.
- The second partner's explicit approval of this Phase 1 scope and authorization to begin Phase 1 have **not yet been recorded**.
- Phase 0 closure package v1.2 remains marked DRAFT FOR REVIEW. GitHub Issue #1 lists outstanding Phase 0 closure requirements, including D-01/D-02, D-03, G-02, G-15, D-07/D-08 and written partner sign-off.

**Current gate: BLOCKED — preparation and review only; no application code, dependency installation or scaffolding.**
