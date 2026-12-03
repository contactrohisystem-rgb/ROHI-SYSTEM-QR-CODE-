# ROHI SYSTEM — Visual Architecture & Workflow Pack v0.1

Prepared 2026-12-03.

This visual pack contains five planning diagrams, each supplied as PNG (easy viewing/sharing) and SVG (scalable/editable):

1. Platform architecture model — user-facing apps, web/API boundary, modular business capabilities, integration adapters, data layer and cross-cutting controls.
2. Dine-in workflow — QR scan through ordering, waiter/kitchen handoff, service, billing and simulated payment.
3. Operating models — ROHI-managed standalone and existing-POS integration, including controlled fallback.
4. Roles and workspaces — customer, waiter, kitchen, manager/owner and platform operator responsibilities.
5. Order lifecycle — baseline states, cancellation/rejection and exception handling.

The original low-fidelity screen wireframes are maintained separately:
[Open ROHI low-fidelity wireframes (SVG)](https://github.com/contactrohisystem-rgb/ROHI-SYSTEM-QR-CODE-/blob/main/docs/ux/assets/rohi-low-fidelity-wireframes-v0.1.svg)

## Important status notes

- These are planning diagrams, not final implementation architecture.
- The architecture is a proposed modular-monolith direction; technology and provider choices remain subject to approval.
- The first prototype uses synthetic/mock data and simulated payment only.
- No live payment provider or POS integration is implied.
- Order-to-POS success must never be shown unless the POS confirms receipt.
- Customer orders must not be represented as received until the restaurant/server confirms receipt.

The five diagram files (PNG and SVG) were generated as a companion visual pack in the project conversation. They should be committed to `docs/architecture/diagrams/` when binary/file upload is available to the repository workflow.
