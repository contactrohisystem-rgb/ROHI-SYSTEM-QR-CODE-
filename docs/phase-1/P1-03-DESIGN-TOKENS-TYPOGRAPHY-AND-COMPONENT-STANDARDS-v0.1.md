# P1-03 — Design Tokens, Typography & Component Design Standards

| Field | Value |
|---|---|
| Version | v0.1 — APPROVED PLANNING DECISION |
| Prepared | 2026-12-03 |
| Status | Approved by both partners as reported by the project owner; planning only |
| Phase | Phase 1 — Frontend Foundation |
| Depends on | Approved P1-01 and P1-02 decisions |

## Approval record

Both partners' careful review and approval were confirmed by the project owner on 2026-12-03. See [P1-03 Partner Approval Record](./P1-03-PARTNER-APPROVAL-RECORD-2026-12-03.md). This is recorded as owner-reported joint approval, not as two separately collected electronic signatures.

## 1. Purpose

Define the shared visual foundations and reusable component standards for ROHI SYSTEM frontend applications. The goal is a consistent, accessible, responsive interface across customer, waiter, kitchen, manager, group-manager and platform-operator experiences.

This document extends the already agreed ROHI brand system; it does not invent a new identity or authorize implementation.

## 2. Brand source of truth

All ROHI-owned software must use the official ROHI website identity. Customer-specific software may use a customer's approved branding where explicitly configured, while the underlying ROHI platform identity remains distinct.

Use the verified website tokens:

| Token | Value | Intended use |
|---|---|---|
| Deep Navy | #0B1220 | Primary dark surfaces, hero/footer |
| Navy Soft | #111A2E | Layered dark surfaces |
| Electric Teal | #20C7C9 | Signature accent, key indicators |
| Teal Soft | #1AA9AB | Hover/pressed accent |
| Ink | #111827 | Primary light-theme text |
| Ink Soft | #667085 | Secondary text |
| Cloud | #F5F7FA | Light surface |
| White | #FFFFFF | Cards and backgrounds |
| Border | #E6E8EC | Dividers and component borders |
| Dark background | #070B14 | Dark theme background |
| Dark card | #101828 | Dark theme cards |
| Dark muted | #131C2E | Dark theme secondary surfaces |

Typography:
- Manrope — primary interface and product typography.
- JetBrains Mono — technical values, identifiers and tabular/monospaced data where appropriate.

The canonical source should remain the ROHI website repository's existing design tokens. During implementation, extract/reuse these values rather than maintaining divergent copies. Any future token change must be reviewed and documented.

## 3. Token architecture

Organize tokens by purpose, not by individual page. Proposed categories:

- Color: brand, surface, text, border, status and focus.
- Typography: family, size, weight, line-height and letter-spacing.
- Spacing: consistent scale for padding, gaps and layout rhythm.
- Radius: control, card, panel and modal corner treatments.
- Elevation: restrained shadow levels for overlays and layered surfaces.
- Layout: content widths, breakpoints, navigation widths and safe-area behavior.
- Motion: short, purposeful transitions with reduced-motion support.
- Focus: visible keyboard focus indicators and interaction states.

Use semantic tokens in components (for example, surface-primary, text-muted, border-subtle, action-primary) rather than hard-coded hex values scattered throughout the application.

## 4. Themes and customer branding

- Support light and dark themes while preserving the ROHI palette and identity.
- Theme selection must maintain readable contrast and consistent semantic meaning.
- Customer brand customization, if approved, is limited to explicitly supported theme tokens such as logo, selected brand accent and approved typography options.
- Customer customization must not override security, accessibility or status semantics.
- Never let tenant-supplied styling inject arbitrary CSS or executable content.
- Validate tenant branding inputs and provide safe fallbacks.

## 5. Component design standards

Build reusable, composable components with clear variants and documented behavior. Proposed foundations:

**Actions and navigation**
- Button, icon button, link, navigation item, tabs, breadcrumb and menu.
- Define primary, secondary, tertiary, destructive and disabled states.
- Prevent ambiguous or duplicate primary actions.

**Inputs**
- Text input, textarea, select, checkbox, radio, switch, search and form field.
- Every input has an associated label, instructions/error message where needed, keyboard support and clear validation state.
- Do not rely on placeholder text as the only label.

**Feedback and status**
- Alert, inline validation, toast, badge, progress indicator, skeleton, empty state and error state.
- Status must be communicated by text/icon/shape as well as color.
- Distinguish transient notifications from persistent important warnings.

**Data and operations**
- Card, table, list row, filter, pagination, metric display and status timeline.
- Tables must have responsive alternatives on narrow screens where necessary.
- High-frequency waiter and kitchen actions should minimize unnecessary steps and accidental taps.

**Overlays**
- Dialog, confirmation dialog, drawer, popover and tooltip.
- Destructive or irreversible actions require clear confirmation and meaningful descriptions.
- Keyboard focus must be managed and returned appropriately.

## 6. Interaction and accessibility requirements

Target WCAG 2.2 AA as the design and test baseline, subject to practical validation.

- Adequate text and non-text contrast.
- Keyboard operation for all essential interactions.
- Visible focus states.
- Semantic labels and accessible names.
- Screen-reader-friendly errors and status announcements.
- Touch targets sized for mobile use; aim for at least 44×44 CSS pixels for primary touch controls where feasible.
- Do not convey meaning by color alone.
- Support browser zoom and responsive reflow.
- Respect reduced-motion preferences.
- Use clear Portuguese-first wording with English support; Portuguese is the default language.
- Format prices and amounts for MZN consistently; confirm final locale/formatting rules in the relevant implementation task.

## 7. Responsive and device standards

Design mobile-first and test the previously proposed device/browser matrix:

- Low-end Android Chrome at approximately 360×800.
- Mid-range Android Chrome at approximately 390×844.
- Desktop Chrome/Edge at approximately 1366×768.
- Tablet at approximately 768×1024.
- Safari on iOS where available.

Ensure customer QR flows remain usable on low-end devices and constrained networks. Staff workspaces must adapt to the operational context: waiter/kitchen screens prioritize legibility, clear status and fast actions; manager screens may use denser information layouts.

## 8. UX state standards

Every data-driven component or screen must define:
- Initial/loading state.
- Empty state.
- Success state.
- Validation/error state.
- Unavailable/disabled state.
- Poor-connection or stale-data state where relevant.

Never show a successful order, payment, POS transfer or synchronization state unless the responsible service has confirmed it. For Phase 1 mock interfaces, label synthetic data and simulated behavior clearly.

## 9. Component API and implementation conventions

To be applied only after implementation is authorized:

- Prefer semantic HTML and native browser behavior.
- Use typed props and explicit component variants; avoid loosely typed escape hatches.
- Keep components focused and composable.
- Separate visual presentation from business rules and data access.
- Centralize shared tokens and avoid per-page duplicated styling.
- Document non-obvious variants, accessibility behavior and examples.
- Avoid premature abstraction; promote a component to the shared library when reuse and stable behavior are demonstrated.
- Include component tests for interaction, keyboard behavior, states and important responsive behavior.

## 10. Review and acceptance checklist

P1-03 should be accepted only when both partners agree that:

1. Official ROHI palette and typography are accurately represented.
2. Semantic token categories are sufficient for Phase 1.
3. Light/dark theme rules preserve brand identity.
4. Customer branding boundaries are clear.
5. Component families cover the Phase 1 foundation without prematurely implementing Phase 2 modules.
6. Accessibility target and touch guidance are accepted.
7. Device/browser matrix remains suitable.
8. Loading, empty, error and poor-connection state standards are clear.
9. Token/component ownership and change control are documented.

## 11. Scope and gate

P1-03 is a design-system planning proposal only. It does not authorize coding, package installation, scaffolding or changes to the repository's application source. Any implementation must wait for the complete Phase 1 approval and explicit written implementation authorization from both partners, after Phase 0 closure requirements are reconciled.

**Current status: approved planning decision. No implementation is authorized.**


## Official ROHI typography decision — 2026-12-04

The project owners confirm that all ROHI-owned software must match the typography used by the official ROHI SYSTEM website (`ROHI-SYSTEM` repository, `src/app/layout.tsx` and `src/app/globals.css`):

- **Manrope** — primary interface, headings and body typography.
- **JetBrains Mono** — technical, code-like and data-oriented typography.

The restaurant platform now loads the same Google Fonts families and weights as the official website (Manrope 400/500/600/700/800; JetBrains Mono 400/500/600). Do not substitute generic system fonts as the intended brand typography. If the external font service is unavailable, the CSS fallback stack preserves readable rendering. This is an owner-approved brand-consistency decision; client-branded software may use the client's approved typeface instead.
