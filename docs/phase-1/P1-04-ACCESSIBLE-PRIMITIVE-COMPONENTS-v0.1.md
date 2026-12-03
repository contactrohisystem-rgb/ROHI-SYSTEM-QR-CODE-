# P1-04 — Accessible Primitive Components: Inventory & Acceptance Standards

| Field | Value |
|---|---|
| Version | v0.2 — APPROVED |
| Prepared | 2026-12-03 |
| Reviewed revision | v0.1 |
| Revision basis | Approve with minor revisions; companion review-record verdict: approved as written |
| Phase | Phase 1 — Frontend Foundation |
| Depends on | P1-01, P1-02 and P1-03 approved planning decisions |
| Status | Approved planning standard; implementation not authorized |

## 1. Purpose

Define the small set of accessible, reusable UI primitives needed by the Phase 1 frontend foundation. This is a component inventory and acceptance standard, not permission to write code or install packages.

Components must use the approved ROHI design tokens and Manrope / JetBrains Mono typography from P1-03. Token names, semantic roles, theme mapping and consumption conventions are governed by P1-03; P1-04 does not create a competing token API. During implementation, components must consume the approved semantic-token interface defined by P1-03 rather than introduce ad hoc colours, typography or spacing values. Avoid creating a large bespoke design system or adding dependencies without a documented need and partner approval.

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

## 3. Priority tiers and proposed primitive inventory

Priorities keep Phase 1 deliberately small. They are sequencing guidance, not authorization to implement.

### Tier 1 — Foundation essentials

These are the minimum reusable primitives needed to establish the Phase 1 frontend foundation.

#### 3.1 Actions

**Button**
- Variants: primary, secondary, tertiary/ghost, destructive.
- Sizes: compact, default, touch-friendly.
- States: default, hover, focus-visible, pressed, disabled, loading.
- Requirements: accessible name, keyboard activation, no ambiguous duplicate primary action, loading state prevents accidental repeat submission.

**Text link**
- Requirements: meaningful destination text, visible focus, distinguishable from surrounding text without colour alone.

#### 3.2 Form controls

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

#### 3.3 Structure and feedback

**Page container**
- Establish consistent responsive width, spacing and safe-area behavior using P1-03 semantic tokens.

**Navigation item**
- Communicate current location programmatically and visually.
- Keyboard navigation and focus order must remain logical.

**Card / panel**
- Semantic grouping only; do not make a non-interactive card appear clickable.

**Form field wrapper**
- Standardize label, hint, required marker and error placement.

**Inline alert and status indicator**
- Distinguish informational, success, warning and error messages by more than colour.
- Pair status colour with text or icon; support long labels and sufficient contrast.

### Tier 2 — Needed where the foundation demonstrates the relevant pattern

Implement only when a Phase 1 shell or foundation example needs the pattern; do not build unused components speculatively.

**Icon button**
- Explicit accessible label, visible focus and adequate target size; decorative icons hidden from assistive technology when appropriate.

**Switch**
- Use only for immediate on/off settings; use checkbox for ordinary form submission choices.
- Expose its checked state and accessible name.

**Search field**
- Include a persistent label or accessible name, clear action where needed and empty/no-results behavior.

**Tabs**
- Use only for closely related views where tab semantics are appropriate.
- Implement expected keyboard interaction and selected state.

**Breadcrumb**
- Provide a labelled navigation landmark and identify the current page.

**Skeleton / loading indicator and empty state**
- Avoid repeatedly announcing decorative loading details to screen readers; provide an appropriate status announcement when the wait is meaningful.
- Explain what is absent and provide a useful next action only when one is valid.

### Tier 3 — Defer unless a demonstrated Phase 1 requirement needs them

These are not default Phase 1 build commitments. Reassess at the relevant phase/module gate.

**Dialog / confirmation dialog**
- Accessible title and description.
- When opened, move focus into the dialog to a deliberate initial target.
- Keep keyboard focus within the modal dialog while it is open; background content must not remain interactable or exposed as active modal content.
- Escape closes a non-destructive dialog unless doing so would discard an in-progress critical action; if dismissal is prevented, explain why and provide a clear exit action.
- On close, restore focus to the invoking control; if that control no longer exists, move focus to a logical successor.
- Provide a visible close/cancel action unless the dialog is intentionally non-dismissible for a documented reason.
- Destructive actions require explicit, descriptive confirmation; do not make the destructive action the initial focus target.
- Prefer native dialog where suitable, but verify browser behavior and accessibility rather than assuming native use alone guarantees conformance.

**Table**
- Use real table semantics for tabular data; provide captions or accessible names and responsive alternatives when necessary.

**Pagination**
- Communicate current page and available navigation actions; disable unavailable actions correctly.

## 4. Shared component contract

Every component specification must record:
- Priority tier and reason it is needed.
- Purpose and intended use.
- Supported variants and sizes.
- Required and optional props.
- Default, hover, focus-visible, pressed, disabled and loading states where applicable.
- Keyboard behavior.
- Accessible name, role, state and relationships.
- Responsive and touch behavior.
- Error and validation behavior where applicable.
- Example usage with P1-03 semantic tokens.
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
- Any modal dialog meets the focus-entry, focus-containment, background-inertness, dismissal and focus-restoration contract in Tier 3.
- Screen-reader announcements are meaningful and not excessively noisy.

## 6. Minimum-test gate and accessibility tooling

A component is not accepted into the Phase 1 foundation merely because it renders. Each Tier 1 interactive primitive must meet the minimum test gate below. Tier 2/3 components must meet the relevant tests before they are accepted or reused.

### 6.1 Minimum test gate

For each Tier 1 interactive primitive, evidence must cover:
1. Rendering with required and optional content.
2. Keyboard operation and visible focus.
3. Accessible name, role and state.
4. Disabled behavior and loading behavior where applicable.
5. Validation/error association where relevant.
6. Responsive layout and touch-target review.
7. Reduced-motion behavior for animated components.
8. Regression of supported variants.

Additional component-specific tests:
- **Dialog:** focus enters on open, focus cannot escape while modal, background is inert, Escape behavior matches the contract, focus returns to the trigger or documented fallback.
- **Tabs:** expected keyboard navigation, selected state and panel association.
- **Form controls:** label, hint and error programmatic associations.

### 6.2 Tooling expectation (not an installation approval)

The implementation plan should include:
- Automated component/unit tests using the test framework approved for Phase 1.
- Automated accessibility checks with an axe-based tool (for example, axe-core or an equivalent supported integration) in component or browser tests.
- Browser-level keyboard and representative assistive-technology spot checks; automated checks do not replace manual testing.
- A documented device/browser smoke-test matrix from P1-03 and the approved Phase 1 scope.

No specific accessibility package, browser tool, test framework or dependency is approved for installation by this document. Selection must be documented, version-pinned under the P1-01 engineering baseline and separately authorized with Phase 1 implementation.

Testing must not be described as a formal accessibility certification. Any automated findings must be reviewed; passing an automated scan alone is not proof of WCAG conformance.

## 7. Explicit do-not-build list

Unless a later approved requirement demonstrates a genuine need, do not build:
- A custom button, input, select, checkbox or radio when a semantic native HTML control meets the requirement.
- A custom switch, combobox, date picker, rich-text editor, drag-and-drop control or command palette for the Phase 1 foundation.
- A general-purpose component framework, theme editor or visual page builder.
- A bespoke modal/focus-management system when a suitable native dialog pattern can meet the requirement.
- Decorative animation, complex charting, virtualized data grids or advanced table systems.
- Components tied to backend data, real-time events, production permissions or tenant security.
- A second token system, hard-coded brand palette or one-off component styling that bypasses P1-03.

Any exception requires a written use case, a native/simple alternative assessment, dependency and maintenance impact, accessibility test plan, and partner approval at the relevant gate.

## 8. Scope boundaries

Included in P1-04:
- Prioritized primitive component inventory and behavior contracts.
- Accessibility and minimum-test acceptance standards.
- Small reusable foundation components only.

Excluded:
- Manager, waiter, kitchen or customer business screens.
- Menu, table/QR, ordering, billing or analytics modules.
- Production authentication, authorization or tenant enforcement.
- Backend, database, APIs, real payments, POS or delivery integrations.
- Installing component libraries or other dependencies before implementation authorization.
- Creating custom components where semantic native HTML already meets the need.

## 9. Engineering baseline verification

P1-01 requires the exact Node.js runtime and dependency versions to be pinned, with a committed package-manager lockfile and reproducible setup/verification commands. During authorized implementation, verify this baseline using:
- A committed .nvmrc (or the explicitly approved equivalent) for the exact Node.js version.
- The engines field in package.json matching that runtime.
- Exact dependency versions in the package manifest and a committed lockfile.
- Documented install, lint, format, type-check and test commands in the repository README.
- CI configuration that runs the documented checks using the pinned runtime.

The exact runtime, package manager and versions remain governed by the approved P1-01 decision. This section defines future verification evidence; it does not authorize creating files, installing dependencies or configuring CI now.

## 10. Partner review checklist

Both partners should confirm:
1. Tier 1/2/3 priorities and the do-not-build list keep the foundation appropriately small.
2. Component variants and states are appropriate.
3. Keyboard, screen-reader, contrast, touch and responsive standards are acceptable.
4. Native browser controls are preferred where practical.
5. The minimum-test gate and axe-based tooling expectation are realistic for the strict-budget prototype.
6. No new dependency is implicitly approved by this document.
7. P1-03 remains authoritative for design tokens and token consumption.
8. The engineering baseline verification evidence is clear and consistent with P1-01.

## 11. Approval and revision record

P1-04 v0.2 incorporates the review of v0.1: priority tiers and an explicit do-not-build list were added; token consumption was tied back to P1-03; the dialog focus contract was tightened; §6 was converted into a minimum-test gate with an axe-based tooling expectation but no installation approval; and the engineering-baseline verification evidence was named.

**Reviewed revision:** v0.1.  
**Approved revision:** v0.2 — jointly approved as reported by the project owner on 2026-12-03.

**Partner approval record:** [P1-04 Partner Approval Record](P1-04-PARTNER-APPROVAL-RECORD-2026-12-03.md).

This approval closes P1-04 as a planning decision only. It does not authorize coding, package installation, scaffolding, CI setup or purchases.

Phase 0 closure criteria remain outstanding. The complete Phase 1 scope remains a draft and must be approved by both partners. Both partners must separately provide explicit written implementation authorization before any Phase 1 implementation begins.

**Current status: P1-04 v0.2 approved for planning; implementation remains unauthorized.**
