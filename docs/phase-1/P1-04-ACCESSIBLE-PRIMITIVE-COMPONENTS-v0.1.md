# P1-04 — Accessible Primitive Components: Inventory & Acceptance Standards

| Field | Value |
|---|---|
| Version | v0.1 — PROPOSAL FOR BOTH PARTNERS' REVIEW |
| Prepared | 2026-12-03 |
| Phase | Phase 1 — Frontend Foundation |
| Depends on | P1-01, P1-02 and P1-03 approved planning decisions |
| Status | Planning proposal only; no implementation authorized |

## 1. Purpose

Define the small set of accessible, reusable UI primitives needed by the Phase 1 frontend foundation. This is a component inventory and acceptance standard, not permission to write code or install packages.

Components must use the approved ROHI design tokens and Manrope / JetBrains Mono typography from P1-03. Avoid creating a large bespoke design system or adding dependencies without a documented need and partner approval.

## 2. Component design principles

- Semantic HTML and native browser behavior first.
- Keyboard operation and visible focus for every interactive component.
- Labels and accessible names must not rely on placeholder text or icons alone.
- Text, icons or shape must communicate status in addition to colour.
- Touch controls should aim for at least 44×44 CSS pixels where feasible.
- Every component must support responsive layouts, zoom/reflow and reduced-motion preferences.
- Use explicit, typed variants and predictable disabled, loading and error behavior.
- Keep presentation separate from business rules, data access and permissions.
- Do not imply production authentication, authorization or security enforcement through visual UI states.
- All example content and interactions must be synthetic and clearly identified as prototype behavior.

## 3. Proposed primitive inventory

### 3.1 Actions

**Button**
- Variants: primary, secondary, tertiary/ghost, destructive.
- Sizes: compact, default, touch-friendly.
- States: default, hover, focus-visible, pressed, disabled, loading.
- Requirements: accessible name, keyboard activation, no ambiguous duplicate primary action, loading state prevents accidental repeat submission.

**Icon button**
- Requirements: explicit accessible label, visible focus, adequate target size; decorative icons hidden from assistive technology when appropriate.

**Text link**
- Requirements: meaningful destination text, visible focus, distinguishable from surrounding text without colour alone.

### 3.2 Form controls

**Text input and textarea**
- Support label, optional hint, required indicator, validation error and disabled/read-only states.
- Associate help and error text programmatically.
- Preserve entered content after validation errors.

**Select**
- Use native select where it meets the interaction need.
- Ensure keyboard selection, label association and clear selected value.

**Checkbox and radio**
- Group related options with a meaningful group label.
- Ensure the full control/label target is usable on touch devices.

**Switch**
- Use only for immediate on/off settings; use checkbox for ordinary form submission choices.
- Expose its checked state and accessible name.

**Search field**
- Include a persistent label or accessible name, clear action where needed and empty/no-results behavior.

### 3.3 Structure and navigation

**Card / panel**
- Semantic grouping only; do not make a non-interactive card appear clickable.

**Page container**
- Establish consistent responsive width, spacing and safe-area behavior.

**Navigation item**
- Communicate current location programmatically and visually.
- Keyboard navigation and focus order must remain logical.

**Tabs**
- Use only for closely related views where tab semantics are appropriate.
- Implement expected keyboard interaction and selected state.

**Breadcrumb**
- Provide a labelled navigation landmark and identify the current page.

### 3.4 Feedback and status

**Badge / status indicator**
- Pair status colour with text or icon; support long labels and sufficient contrast.

**Inline alert**
- Distinguish informational, success, warning and error messages by more than colour.

**Form field wrapper**
- Standardize label, hint, required marker and error placement.

**Skeleton / loading indicator**
- Avoid announcing decorative loading details repeatedly to screen readers; provide an appropriate status announcement when the wait is meaningful.

**Empty state**
- Explain what is absent and provide a useful next action only when one is valid.

### 3.5 Overlays and data display

**Dialog / confirmation dialog**
- Accessible title and description, focus management, keyboard dismissal where safe, and focus return to the trigger.
- Destructive actions require explicit, descriptive confirmation.

**Table**
- Use real table semantics for tabular data; provide captions or accessible names and responsive alternatives when necessary.

**Pagination**
- Communicate current page and available navigation actions; disable unavailable actions correctly.

## 4. Shared component contract

Every component specification must record:
- Purpose and intended use.
- Supported variants and sizes.
- Required and optional props.
- Default, hover, focus-visible, pressed, disabled and loading states where applicable.
- Keyboard behavior.
- Accessible name, role, state and relationships.
- Responsive and touch behavior.
- Error and validation behavior where applicable.
- Example usage with ROHI semantic tokens.
- Unit/component test expectations.

Do not add every state to every component mechanically; document only states that make sense for that component.

## 5. Accessibility and interaction acceptance

The review baseline is WCAG 2.2 AA practices, with later formal audit still required. At minimum:
- All essential interactions work by keyboard.
- Focus is visible and follows a logical order.
- Inputs have persistent labels and associated instructions/errors.
- Controls expose correct names, roles and states.
- Status and validation are not communicated by colour alone.
- Text and non-text contrast meet the agreed target.
- Zoom and narrow reflow do not hide essential actions or content.
- Reduced-motion preference is respected.
- Touch targets aim for 44×44 CSS pixels where feasible.
- Dialog focus is trapped appropriately while open and restored on close.
- Screen-reader announcements are meaningful and not excessively noisy.

## 6. Test expectations

For each interactive primitive, plan tests for:
- Rendering with required and optional content.
- Keyboard operation and focus visibility.
- Accessible name, role and state.
- Disabled and loading behavior.
- Validation/error association where relevant.
- Responsive layout and touch target review.
- Reduced-motion behavior for animated components.
- Regression of supported variants.

A later browser-level smoke test should verify representative flows across the documented device/browser matrix. Testing must not be described as a formal accessibility certification.

## 7. Scope boundaries

Included in P1-04:
- Primitive component inventory and behavior contracts.
- Accessibility and test acceptance standards.
- Small reusable foundation components only.

Excluded:
- Manager, waiter, kitchen or customer business screens.
- Menu, table/QR, ordering, billing or analytics modules.
- Production authentication, authorization or tenant enforcement.
- Backend, database, APIs, real payments, POS or delivery integrations.
- Installing component libraries or other dependencies before implementation authorization.
- Creating custom components where semantic native HTML already meets the need.

## 8. Partner review checklist

Both partners should confirm:
1. The proposed inventory is sufficient for the Phase 1 foundation without expanding into Phase 2 screens.
2. Component variants and states are appropriate.
3. Keyboard, screen-reader, contrast, touch and responsive standards are acceptable.
4. Native browser controls are preferred where practical.
5. Test expectations are realistic for the strict-budget prototype.
6. No new dependency is implicitly approved by this document.
7. ROHI design tokens and brand rules from P1-03 remain authoritative.

## 9. Gate

P1-04 requires its own explicit partner review and approval. Approval of P1-04 would approve this planning standard only; it would not authorize coding or package installation.

Phase 0 closure criteria remain outstanding. The complete Phase 1 scope remains a draft and must be approved by both partners. Both partners must separately provide explicit written implementation authorization before any Phase 1 implementation begins.

**Current status: proposal for both partners' review.**
