# P1-05 — Responsive Global Application Shell & Navigation Specification

| Field | Value |
|---|---|
| Version | v0.2 — REVISED AFTER REVIEW; AWAITING BOTH PARTNERS' FINAL APPROVAL |
| Prepared | 2026-12-03 |
| Phase | Phase 1 — Frontend Foundation |
| Depends on | P1-01, P1-02, P1-03 and P1-04 approved planning decisions |
| Status | Planning proposal only; no implementation authorized |

## 1. Purpose

Define the responsive global shell that gives ROHI SYSTEM a consistent frame across supported screens: page structure, header, navigation region, main content container, responsive behavior, restaurant/branch context placeholder and shared interaction states.

This is a shell specification, not a collection of business screens. Manager, waiter and kitchen navigation differences are specified separately in P1-06. Customer-facing experience remains a lightweight mobile-first shell and must not be forced into the staff dashboard layout.

All ROHI-owned interfaces must use the approved P1-03 semantic design tokens, ROHI palette and Manrope / JetBrains Mono typography. P1-04 governs accessible primitive behavior. This document creates no competing design-token or component contract.

## 2. Shells and boundaries

The foundation should support two broad shell families:

1. **Staff application shell** — a responsive application frame with a header, a navigation region, a main content region and a reserved context area for restaurant/branch identity. P1-06 will define manager, waiter and kitchen navigation configurations.
2. **Customer shell** — a minimal, mobile-first frame for restaurant-branded menu and ordering journeys. It must not inherit staff sidebar assumptions or require a customer account.

The Phase 1 foundation may demonstrate these frames with clearly synthetic content. It must not imply real authentication, permissions, tenant isolation or live restaurant data.

## 3. Staff shell structure

Proposed semantic structure:

- Skip-to-main-content link as the first keyboard-accessible navigation aid.
- Header containing ROHI identity, current workspace/page context and a clearly bounded area for future account or utility actions.
- Navigation landmark for the current staff workspace; its exact items are supplied by P1-06.
- Main landmark with one clear page heading and a responsive content container.
- Optional page-level action region, only when a screen requires it.
- Optional context indicator showing synthetic restaurant/branch identity; it must not imply the user can switch context unless a later approved behavior exists.

Avoid adding a second navigation system, decorative dashboard widgets or account controls without a demonstrated Phase 1 requirement.

## 4. Responsive behavior

The mobile and narrow-tablet staff navigation pattern is a **non-modal disclosure that expands inline in the shell layout**. It is not a modal drawer, overlay, or off-canvas panel. Expanding it must not trap focus or cover page content. The same disclosure contract applies consistently at mobile and narrow-tablet widths.

The shell must be usable at the Phase 1 target widths: 360×800, 390×844, 768×1024 and 1366×768. Validate intermediate widths as well.

### Wide desktop

- Persistent staff navigation may appear as a sidebar.
- Main content uses available width without becoming excessively wide.
- Header and navigation must not compete for vertical space.
- Sidebar width and content spacing use P1-03 semantic spacing/layout tokens.\n- Shell chrome (header and navigation) remains in normal layout flow by default. If a later approved requirement introduces sticky positioning, define explicit tokenized stacking layers and ensure shell chrome never overlaps page content, skip-link targets, focused controls or system/browser safe areas. No arbitrary z-index values are permitted.

### Tablet and narrow desktop

- Navigation may collapse to a compact or toggleable region where necessary.
- The navigation trigger must have an accessible name, state and predictable keyboard behavior.
- Opening/closing navigation must not cause focus loss or obscure the active page heading.
- Main content must remain usable in portrait and landscape orientations.

### Mobile

- Staff shell prioritizes the main task content; navigation may become a drawer or another simple accessible pattern selected during implementation.
- Do not rely on hover.
- Navigation must be operable by touch and keyboard, with adequate touch targets.
- Avoid horizontal scrolling for core shell content at 360 CSS px.
- Customer shell uses a compact header and full-width content, with no staff sidebar.
- Fixed/sticky elements must not obscure focused controls, headings or browser safe areas. The shell header and navigation are non-sticky by default; any later sticky behavior requires an explicit design decision and acceptance test.

The exact breakpoint values are governed by P1-03 tokens and must be verified against real layouts rather than selected solely from convention.

## 5. Navigation behavior and accessibility

- Use semantic navigation landmarks with distinct accessible labels if more than one navigation landmark exists.
- Provide a visible-on-focus skip link to the main content.
- Identify the current page programmatically (for example, aria-current="page" where appropriate).
- Preserve a logical tab order and visible focus.
- Do not use color alone to identify the active item.
- A collapsed navigation control must expose its expanded/collapsed state and the controlled region.
- If navigation opens as a modal drawer, it must satisfy the P1-04 dialog focus contract; prefer a non-modal disclosure pattern if that is sufficient.
- Escape and outside-click behavior must be consistent and must not unexpectedly discard user input.
- On route/page changes, focus and document title behavior must keep users oriented; exact route-level implementation is subject to P1-07 and the app framework.
- Respect reduced-motion preferences; no essential behavior may depend on animation.

## 6. Page container and content layout

- Use a consistent page container and responsive gutters based on P1-03 semantic tokens.
- Support a clear page title, optional description, optional action region and content body.
- Allow content to expand or constrain based on the task; avoid a single fixed width for all future modules.
- Ensure long Portuguese and English labels wrap without clipping.
- Keep important content and actions available at browser zoom and narrow reflow.
- Use semantic headings in order; do not use heading levels only for visual sizing.
- Do not hard-code colors, typography, spacing or breakpoints outside the approved token system.

## 7. Restaurant and branch context

- The shell may display synthetic restaurant and branch labels to demonstrate context placement.
- The initial prototype is a single-restaurant demonstration with multi-tenant-shaped structure, as defined by the Phase 1 scope.
- Context labels are informational placeholders only; no production tenant selection, access control or data isolation is implemented in Phase 1.
- Do not place real customer data or credentials in fixtures.
- Route and fixture conventions are specified by P1-07.

## 8. Required shell states

The shell must provide reusable placement and visual treatment for:

- Normal content.
- Loading/skeleton state without noisy repeated announcements.
- Empty state with a meaningful explanation.
- Error state with a safe retry or recovery action only when valid.
- Poor-connection/offline informational state.
- Success/confirmation feedback.
- Navigation collapsed/expanded state where applicable.

These are presentation patterns only. Phase 1 must not claim that an offline order has been received or that a server-side operation succeeded.

## 9. Language, branding and device requirements

- Portuguese is the default language; English must be supported by the established localization approach.
- Test long labels and navigation text in both languages.
- Use MZN/MT only in synthetic examples where currency display is needed.
- ROHI-owned software uses the approved ROHI design tokens and typography. Customer-facing restaurant content may display the restaurant's identity within the agreed branding boundaries, without replacing ROHI platform identity.
- Validate low-end Android-class performance and current mobile browsers as defined in P1-03 and the Phase 1 scope.
- Keep the shell lightweight; avoid unnecessary animation, heavy visual effects and dependencies.

## 10. Minimum acceptance checklist

The shell proposal is accepted for implementation planning only when both partners confirm:

1. Staff and customer shell families are clearly separated.
2. Staff shell regions and semantic landmarks are sufficient and not overbuilt.
3. Responsive desktop, tablet and mobile behaviors are understandable.
4. Navigation accessibility requirements are testable and align with P1-04.
5. Page container and content-width behavior support future modules.
6. Restaurant/branch context is clearly synthetic and does not imply production security.
7. Loading, empty, error, poor-connection and confirmation placements are covered.
8. Portuguese-first and English support, ROHI branding and target device requirements are preserved.
9. P1-06 remains responsible for manager, waiter and kitchen navigation differences.
10. No new dependency, implementation, authentication or business-module scope is implicitly approved.
11. **Negative test:** the restaurant/branch context label is not focusable, clickable, keyboard-activatable or exposed as a control; automated and manual checks must confirm there is no interactive affordance or event behavior.
12. At supported viewport widths, shell chrome does not overlap or obscure the main content, skip-link destination or focused elements; the default non-sticky layout produces no stacking collision.

## 11. Explicit exclusions

- Manager, waiter or kitchen-specific navigation item inventories and role workflows (P1-06).
- Final restaurant-scoped route definitions and fixtures (P1-07).
- Business screens or modules such as menu management, orders, kitchen board, billing, analytics or delivery.
- Production authentication, authorization, tenant/branch enforcement or account management.
- Backend, database, API calls, live notifications or real-time events.
- Real payments, POS integrations, offline order submission or production hosting.
- A custom navigation framework or dependency unless a demonstrated requirement and separate approval justify it.

## 12. Review and authorization gate

Both partners should review this v0.1 proposal and reply APPROVE, AMEND or DEFER. Amendments must be recorded before approval. Joint approval will be recorded as reported by the project owner unless both partners independently provide their own written attestations.

Approval of P1-05 v0.2 would close this shell specification as a planning decision only. It would not authorize coding, scaffolding, dependency installation, CI setup, purchases or repository configuration changes.

The P1-03 and P1-04 prerequisite approvals are recorded. Phase 0 closure criteria remain outstanding, and the complete Phase 1 scope remains a draft. Before any implementation, the project must reconcile Phase 0 closure, obtain both partners' approval of the complete Phase 1 scope, and obtain both partners' separate explicit written authorization to implement.
