# P1-06 — Role-Specific Layouts & Navigation Specification

| Field | Value |
|---|---|
| Version | v0.1 — APPROVED FOR PLANNING |
| Prepared | 2026-12-03 |
| Phase | Phase 1 — Frontend Foundation |
| Depends on | Approved P1-01, P1-02, P1-03, P1-04 and P1-05 planning decisions |
| Status | Approved planning decision; no implementation authorized |

## 1. Purpose

Define the role-oriented staff layout variants and navigation configurations for the Phase 1 frontend foundation: **Manager**, **Waiter** and **Kitchen**. The objective is to show how the same ROHI staff application shell supports different operational tasks without creating separate applications or implying production access control.

P1-05 remains authoritative for the shared staff shell, responsive behavior, navigation disclosure pattern, context placeholder and page container. P1-03 remains authoritative for visual tokens and typography. P1-04 remains authoritative for primitive component behavior and accessibility.

## 2. Scope and principles

Included:
- Three role-oriented layout configurations using the shared P1-05 staff shell.
- A proposed navigation inventory and grouping for each role.
- Role-specific landing-page framing and synthetic page placeholders.
- Responsive behavior and keyboard/accessibility requirements.
- Tests proving the correct configuration is rendered in the prototype.

Not included:
- Real authentication, authorization, role assignment or permission enforcement.
- Functional business modules, operational data, backend services or database work.
- Menu editing, order processing, kitchen operations, billing, delivery dispatch, analytics or settings functionality.
- Group manager, platform operator or customer layouts; these are outside this work item.
- New navigation libraries, icon packages or dependencies without separate approval.

The prototype must use synthetic data and clearly label non-functional destinations as examples or placeholders. A role selector, if used for demonstration, must be labelled as a prototype-only preview control and must not resemble a real account/security setting.

## 3. Shared layout contract

All three variants reuse the P1-05 staff shell:
- The same header, skip link, main landmark and page container.
- The same static, non-interactive restaurant/branch context placeholder.
- The same non-modal inline navigation disclosure on mobile and narrow tablet.
- The same wide-desktop sidebar behavior.
- The same ROHI tokens, Manrope typography and P1-04 primitives.
- The same loading, empty, error, poor-connection and confirmation presentation patterns.

Role variants may change navigation contents, landing-page title, introductory text, task emphasis and content density. They must not fork the shell, create independent design systems or change shared interaction contracts.

## 4. Proposed role navigation inventory

The following labels are **proposed navigation placeholders**, not approved feature commitments. Final wording should be reviewed in Portuguese (default) and English. Navigation must not expose a route as functional when its screen or module has not been built.

### 4.1 Manager

| Group | Proposed item | Phase 1 presentation |
|---|---|---|
| Overview | Overview | Synthetic landing-page placeholder |
| Operations | Orders | Placeholder only |
| Operations | Tables & QR | Placeholder only |
| Catalogue | Menu | Placeholder only |
| Service | Takeaway & Delivery | Placeholder only |
| Insights | Reports | Placeholder only |
| Administration | Team & Settings | Placeholder only |

Manager framing prioritizes a concise overview and clear access to operational areas. It may use a denser content layout on wide screens, but must remain readable on tablets and mobile. Do not add billing/subscription management to the restaurant manager navigation unless a later approved product decision assigns that responsibility.

### 4.2 Waiter

| Group | Proposed item | Phase 1 presentation |
|---|---|---|
| Service | Active Orders | Placeholder only |
| Service | Tables | Placeholder only |
| Service | Service Requests | Placeholder only |
| Service | Bills | Placeholder only |

Waiter framing prioritizes high-frequency service tasks, legible status, clear primary actions and minimal navigation depth. It must not imply that waiter actions have been implemented or that the prototype can accept or modify real orders.

### 4.3 Kitchen

| Group | Proposed item | Phase 1 presentation |
|---|---|---|
| Kitchen | Kitchen Queue | Placeholder only |
| Kitchen | In Preparation | Placeholder only |
| Kitchen | Ready | Placeholder only |
| Reference | Order History | Placeholder only |

Kitchen framing prioritizes large, quickly scannable order/status areas and low interaction complexity. Avoid manager analytics, subscription controls or unrelated administrative navigation in this workspace.

## 5. Role-to-navigation matrix

| Capability area | Manager | Waiter | Kitchen |
|---|---|---|---|
| Overview / landing | Yes | Task-focused | Queue-focused |
| Orders | Placeholder link | Placeholder link | Placeholder link |
| Tables | Placeholder link | Placeholder link | Not in proposed nav |
| Menu | Placeholder link | Not in proposed nav | Not in proposed nav |
| Takeaway / delivery | Placeholder link | Not in proposed nav | Not in proposed nav |
| Bills | Not in initial nav | Placeholder link | Not in proposed nav |
| Reports | Placeholder link | Not in proposed nav | Not in proposed nav |
| Team / settings | Placeholder link | Not in proposed nav | Not in proposed nav |
| Kitchen queue / status | Not in initial nav | Not in initial nav | Placeholder link |

This is a **presentation matrix only**. It is not a permission matrix and must never be used as evidence of security, authorization or data isolation. Actual capabilities and access rules require a separate approved authorization model and backend enforcement.

## 6. Responsive behavior

- Wide desktop: manager may use grouped navigation; waiter and kitchen should use compact, task-oriented navigation without unnecessary nesting.
- Tablet: retain the P1-05 responsive shell and inline disclosure; long labels must wrap or use approved responsive treatment without clipping.
- Mobile: use the same P1-05 non-modal inline disclosure. Do not introduce role-specific drawers, overlays or off-canvas navigation.
- Keep the current page identifiable and preserve focus when navigation expands/collapses or a prototype destination changes.
- Do not rely on hover, color alone or icons without accessible names.
- Validate at 360×800, 390×844, 768×1024 and 1366×768, plus intermediate widths.
- Portuguese and English labels must fit without truncation that hides meaning.

## 7. Landing-page framing

Each role landing page should have:
- A clear page heading and short role-relevant description.
- A restrained set of synthetic summary placeholders only where useful.
- A primary content region appropriate to the role.
- Explicit “Prototype example — no live data” labeling wherever data could be mistaken for real operational information.
- Standard loading, empty, error and poor-connection examples only as static presentation states.

Do not invent live metrics, customer information, real orders, payment states or claims of successful operations. Synthetic examples must be visibly distinguishable from real production information.

## 8. Navigation and accessibility requirements

- Use the P1-05 navigation landmark and disclosure behavior; do not create nested navigation landmarks without a clear need.
- Each navigation group must have a meaningful accessible label where necessary.
- Current destination must be programmatically identified (for example, aria-current="page").
- All navigation items must be keyboard operable with visible focus and logical order.
- If a navigation item is a placeholder, it must not falsely appear to perform a real business action. Either render it as a clearly labelled disabled item with an accessible explanation, or route to a clearly marked prototype placeholder page; choose one consistent pattern and document it before implementation.
- Ensure focus remains predictable after route changes and disclosure toggles.
- Support long Portuguese/English labels, zoom, reflow and reduced motion.
- Use P1-04 primitives and meet its minimum test gate for any interactive component.

## 9. Minimum acceptance checklist

P1-06 is ready for implementation planning when both partners confirm:
1. Manager, waiter and kitchen are the correct Phase 1 role variants.
2. The proposed navigation labels and groupings are suitable as placeholders.
3. Each role has a clear and distinct task emphasis without separate shell implementations.
4. All variants reuse the P1-05 shell and its mobile navigation pattern.
5. The role-to-navigation matrix is explicitly a presentation guide, not a security permission model.
6. Placeholder destinations cannot be mistaken for functioning business modules.
7. Portuguese-first and English support, ROHI branding and the target device matrix are preserved.
8. Accessibility, keyboard, focus and responsive requirements are testable.
9. No backend, business module, production authentication or authorization is implied.
10. The next work item P1-07 remains responsible for route conventions and synthetic context fixtures.

## 10. Dependencies and authorization gate

P1-06 depends on the approved planning decisions P1-01 through P1-05. If any of those decisions is materially revised or withdrawn, the affected parts of this specification must be rechecked.

P1-06 approval closes this role-layout and navigation specification as a planning decision only. It does not authorize coding, scaffolding, dependency installation, CI setup, purchases or repository configuration changes.

Phase 0 closure criteria remain outstanding, and the complete Phase 1 scope remains a draft. Before any implementation, both partners must approve the complete Phase 1 scope and separately provide explicit written authorization to implement Phase 1.

## 11. Review instructions

Both partners should review this v0.1 proposal and reply **APPROVE**, **AMEND** or **DEFER**. Record requested changes before approval. Joint approval will be documented as reported by the project owner unless both partners independently provide their own written attestations.

P1-06 v0.1 was jointly approved for planning as reported by the project owner on 2026-12-03. See [P1-06 Partner Approval Record](P1-06-PARTNER-APPROVAL-RECORD-2026-12-03.md).

**Current status: P1-06 v0.1 approved for planning; no implementation authorized.**
