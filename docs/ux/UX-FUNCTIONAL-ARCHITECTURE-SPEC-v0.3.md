# ROHI SYSTEM — UX, Functional & Architecture Specification

**Version:** 0.3  
**Date:** 2026-12-03  
**Status:** Planning baseline — product direction agreed; detailed requirements and architecture remain subject to partner review  
**Market:** Mozambique  
**Repository:** https://github.com/contactrohisystem-rgb/ROHI-SYSTEM-QR-CODE-

> This document consolidates the product direction from the project blueprint, Phase 0 planning, prior project discussions and the decisions confirmed on 2026-12-03. It is a planning artifact, not authorization to code, a formal Phase 0 closure, or approval to begin Phase 1.

## 1. Product definition

ROHI SYSTEM is an independent restaurant and café technology platform for Mozambique. It should serve small independent cafés and restaurants, intermediate businesses, larger operations and chains through one configurable platform.

The platform supports two operating modes:
1. **Standalone:** a business uses ROHI SYSTEM for the enabled customer and operational workflows.
2. **POS-integrated:** a business retains its existing POS and uses ROHI customer-facing QR/menu/order capabilities with a connector where the POS supports it.

The product must support dine-in/table service, takeaway/collection, counter service and delivery. Reservations, inventory, reporting, loyalty and promotions are part of the wider product direction, with implementation staged by validated priorities.

Customer access is through a mobile browser and QR/link; no app download is required for ordinary ordering. Portuguese and English are supported, with Portuguese as the default. Currency and locale should support MZN / Mozambique conventions.

## 2. Confirmed decisions (2026-12-03)

| Area | Decision |
|---|---|
| Customer accounts | Optional; guest ordering is the default |
| Waiter involvement | Both direct-to-kitchen and waiter-approval modes |
| Payments | Both cash and digital methods |
| Languages | Portuguese and English |
| Offline support | Limited support |

These are the user's confirmed product-direction decisions. Provider choices, detailed workflow rules, prices, technical stack and delivery scope still require validation or partner approval where noted.

## 3. Product principles

- One shared platform and core domain; configure by business type, service mode, branch structure, modules and permissions.
- Do not force table workflows on takeaway/counter businesses.
- Do not force POS replacement on businesses with an existing POS.
- Guest-first customer ordering; accounts are optional.
- Show clear prices, modifiers, availability and total before submission.
- Distinguish order submission, restaurant acceptance, POS acceptance, preparation and completion.
- Do not claim an order or payment succeeded without authoritative confirmation.
- Keep customer UI mobile-first and staff interfaces operationally fast.
- Portuguese-first, English available; use MZN where applicable.
- Support low-end Android devices, small screens and unreliable connectivity.
- Core security and tenant isolation are mandatory for every subscription tier.

## 4. User groups and workspaces

| Workspace | Main responsibilities |
|---|---|
| Customer | Browse menu, customize items, order, pay, track, reserve where enabled |
| Waiter | Tables, incoming requests, approval, manual orders, service and bills |
| Kitchen | Accepted order queue, preparation, ready status and exceptions |
| Owner/manager | Business settings, menus, branches, staff, service modes, payments, reports and subscription |
| Group/chain manager | Authorized cross-branch oversight and configuration |
| Platform operator | Tenant/subscription administration, support, monitoring and controlled incident access |

Permissions must be enforced by the backend, not merely by hiding frontend controls. Elevated support access must be limited and audited.

## 5. Customer journeys

### 5.1 Dine-in / table QR
1. Customer scans a valid table QR.
2. ROHI resolves business, branch and table context.
3. Customer browses menu and switches language without losing the basket.
4. Customer selects products, required variants, extras and optional instructions.
5. Basket shows quantities, modifications, subtotal, charges and total.
6. Customer submits the order.
7. Business configuration determines direct acceptance or waiter approval.
8. Customer sees the truthful state: submitted, awaiting approval, accepted or failed.
9. Customer tracks confirmed updates.
10. Customer requests bill and pays by enabled cash/digital methods.
11. Receipt and completion state are shown.

A table QR identifies context; it must not by itself imply that an order is accepted.

### 5.2 Takeaway / collection
1. Customer opens a takeaway link/QR or selects takeaway from a general menu.
2. Customer browses and customizes items.
3. Customer chooses a collection time only if the business supports it.
4. Customer reviews the full total and submits.
5. Restaurant accepts or rejects according to configured workflow.
6. Customer sees preparation and ready-for-collection updates.
7. Customer collects using an order reference.

Requested collection time must not be represented as guaranteed until the business confirms it.

### 5.3 Counter service
Support both staff-assisted order entry and customer-assisted ordering through a counter QR or supported ordering screen. Counter orders use an order reference, not a fabricated table number. Both routes feed the same order model.

### 5.4 Delivery
1. Customer selects delivery.
2. Customer supplies/selects an address.
3. ROHI checks configured delivery area and applicable fee.
4. Customer reviews products, delivery fee and total.
5. Restaurant accepts and prepares the order.
6. Order is dispatched by the configured delivery operator.
7. Customer receives supported status updates.
8. Delivery is marked completed.

Delivery zones, fees, dispatch ownership and estimated-time rules require discovery. Do not assume third-party courier integration.

### 5.5 Optional customer account
Guest ordering remains available. Optional accounts may provide order history, saved contact details, favorites, saved addresses and loyalty benefits. Registration must not unexpectedly clear the active basket.

### 5.6 Reservations
The broader product includes reservation capability: request/booking, confirmation, modification, cancellation, table allocation and no-show handling. Deposits, cancellation fees and booking rules require discovery before implementation.

## 6. Waiter operating modes

**Mode A — Direct-to-kitchen:** customer submits → server validates business rules and availability → order is accepted automatically where configured → kitchen queue receives the accepted order.

**Mode B — Waiter approval:** customer submits → request appears in the appropriate waiter queue → waiter approves/rejects or seeks clarification → accepted order enters kitchen queue.

Configuration may be applied at business, branch or service level. The precedence rules must be explicitly defined. A business may, for example, require waiter approval for dine-in and use automatic acceptance for takeaway.

## 7. Screen inventory

### Customer
| ID | Screen | Key content |
|---|---|---|
| C01 | QR landing | Business, branch and service context |
| C02 | Service selection | Dine-in, takeaway, counter, delivery |
| C03 | Menu home | Categories, search, featured items |
| C04 | Product details | Image, price, variants, extras, instructions |
| C05 | Basket | Items, modifications, totals |
| C06 | Customer details | Optional contact details where needed |
| C07 | Payment selection | Cash/digital methods available to this business |
| C08 | Order confirmation | Reference and truthful status |
| C09 | Order tracking | Latest confirmed status |
| C10 | Bill and receipt | Bill lines, payment and receipt |
| C11 | Account | Optional profile and history |
| C12 | Reservations | Date, time, party size and booking status |
| C13 | Help | Assistance and common problems |

### Waiter
| ID | Screen | Key content |
|---|---|---|
| W01 | Dashboard | Assigned tables and tasks |
| W02 | Table overview | Table status and active orders |
| W03 | Incoming requests | Orders awaiting action |
| W04 | Order details | Items, modifiers, notes |
| W05 | Approval | Accept, reject, clarify |
| W06 | Manual order entry | Staff-entered customer orders |
| W07 | Service status | Ready, served, collected |
| W08 | Bill management | Bill and payment status |
| W09 | Table handover | Transfer responsibility where allowed |

### Kitchen
| ID | Screen | Key content |
|---|---|---|
| K01 | Kitchen dashboard | Active queue |
| K02 | Incoming orders | New accepted orders |
| K03 | Order details | Products, modifiers and instructions |
| K04 | Preparing | Orders in preparation |
| K05 | Ready | Completed preparation |
| K06 | Exceptions | Unavailable items and order issues |

### Owner/manager
| ID | Screen | Key content |
|---|---|---|
| M01 | Dashboard | Sales, orders and operations |
| M02 | Menu management | Categories, products, modifiers, availability |
| M03 | Orders | Search, filter and manage |
| M04 | Tables and QR | Create, assign, rotate and revoke |
| M05 | Staff | Invitations, roles and permissions |
| M06 | Service configuration | Enable and configure service modes |
| M07 | Payments | Cash and supported digital methods |
| M08 | POS integration | Connector and synchronization status |
| M09 | Branches | Locations and branch settings |
| M10 | Reports | Sales and operational performance |
| M11 | Subscription | Plan and enabled modules |
| M12 | Business settings | Language, currency, tax and operational rules |

### Platform administration
Tenant and subscription administration, connector operations, support, platform monitoring, security/audit monitoring and controlled configuration.

Every relevant screen must define loading, empty, validation, error, success and recovery states. Do not rely on color alone to communicate order status.

## 8. Order and payment states

### Order lifecycle (proposed baseline)
Submitted → Awaiting approval (if configured) → Accepted → Preparing → Ready → Served / Collected / Dispatched → Completed.

Rejected and cancelled are explicit outcomes. Additional handling is needed for partial acceptance, unavailable items, customer cancellation, restaurant cancellation, delivery exceptions and POS synchronization failure. Each transition needs role authorization, timestamps and, where relevant, a reason.

### Payment lifecycle (separate from order)
Unpaid → Pending → Paid; Pending → Failed; Paid → Partially refunded → Refunded.

Order acceptance does not imply payment success; payment success does not imply the order is completed. Refunds create auditable financial events and never erase the original payment.

## 9. Payment requirements

Support cash and digital payment options according to business configuration and provider availability. Potential Mozambique providers to investigate include M-Pesa, e-Mola and mKesh, alongside card providers. No provider is selected by this document.

Requirements:
- Server-side verification using the provider's supported confirmation mechanism.
- Do not trust a browser redirect or client message as proof of payment.
- Idempotent payment notifications and transaction references.
- Pending, failed, successful and refunded states.
- Cash records include amount, responsible employee, timestamp and receipt/reference as applicable.
- No storage of raw card details.
- Reconciliation and controlled refunds.
- Split payment is a discovery item; per-person, per-item and equal split requirements are not yet decided.

## 10. Limited offline behaviour

| Capability | Expected behaviour while disconnected |
|---|---|
| Previously loaded menu | May remain available from cache |
| Previously loaded images | May remain available from cache |
| Basket | May remain locally available |
| New order submission | Requires successful server connection |
| Digital payment confirmation | Requires trusted server/provider verification |
| Order tracking | Shows last known state with a stale/offline warning |
| Staff order updates | Require server acknowledgement |
| Reconnection | Refresh server state and reconcile safely |

Never tell a customer an order was submitted if the server did not confirm it. Use unique submission identifiers and server-side idempotency to prevent duplicates after retries.

## 11. Architecture proposal

**Preferred starting shape:** modular monolith, not microservices. Keep boundaries clear and add infrastructure only when a demonstrated requirement justifies it.

Proposed components:
- Customer, staff and management PWA/web clients.
- Frontend delivery layer.
- API and authentication.
- Tenant/branch and permission enforcement.
- Core modules: menu/catalog, QR/table context, orders, waiter, kitchen, billing/payments, POS integration, notifications, reservations, inventory, reporting, subscriptions and audit.
- PostgreSQL for relational operational data.
- Object storage for product images/documents.
- Centralized audit logs, monitoring and alerts.
- Background queue/cache only when justified.
- WebSockets or other live updates only where required; polling may be sufficient initially.

Proposed stack from existing project planning (not final technical approval): Next.js, React, TypeScript, Tailwind CSS, shadcn/ui and Lucide; React Hook Form and Zod; Vitest, React Testing Library and Playwright; later backend Node.js/NestJS/TypeScript, PostgreSQL and REST/OpenAPI. Cloud-first Linux hosting. Do not buy physical servers or paid infrastructure without an evidence-based approved decision.

### Multi-tenant structure
Platform → business/tenant → branches → permitted resources (menus, staff, tables, orders and settings). Group managers may have explicitly granted cross-branch access. Tenant isolation must be enforced server-side and tested.

### POS integration
Customer QR/menu → ROHI ordering → canonical ROHI order model → POS adapter/connector → existing POS. Connector reports confirmation/status back to ROHI where supported. A sync queue, retries, idempotency, error visibility and reconciliation are required where applicable.

Possible connector capabilities: menu import/sync, availability sync, order transfer, order acceptance/rejection, status sync, payment status sync and reporting/export. Each POS connector must declare exactly which capabilities it supports. If no API/import exists, use a controlled manual workflow; never claim POS acceptance without confirmation.

## 12. Security and OSI considerations

The seven-layer OSI model is a complementary networking lens, not a software delivery methodology:
7 Application — authentication, authorization, input validation, API security.  
6 Presentation — TLS, safe serialization and data representation.  
5 Session — session lifecycle, expiry and revocation.  
4 Transport — secure transport and connection handling.  
3 Network — firewalls, segmentation and access restrictions.  
2 Data Link — secure local network/Wi-Fi infrastructure.  
1 Physical — hosting facilities, hardware, power and physical access.

Additional requirements: tenant/branch isolation; role-based access; secure authentication; cryptographically strong, revocable QR tokens; HTTPS; audit logs; secrets management; least privilege; payment verification; webhook validation; idempotency; backups and tested restoration; monitoring and incident response. Security is foundational and not a premium-only feature.

## 13. Subscription direction (unvalidated)

Proposed packaging:
- Starter: small café/restaurant, core QR menu and ordering, one location.
- Growth: growing operation, staff workflows, kitchen and standard reporting.
- Professional: established operation, inventory, advanced reporting and integrations.
- Enterprise: groups/chains, multi-branch management and custom integration/support.

Package by locations, modules, operational complexity, integrations and support rather than size alone. Security, tenant isolation and reliable core ordering apply to every tier. Existing price hypotheses (MT 1,000 / 2,500 / 4,500 / custom) are unvalidated and are not approved prices. Research willingness to pay, provider fees, support cost, competitor pricing and unit economics before setting prices.

## 14. Initial acceptance criteria

### Customer
- AC-C01 Valid QR opens the correct business/branch/service context.
- AC-C02 Invalid, expired or revoked QR cannot open an active ordering context.
- AC-C03 Customer can browse available categories and products.
- AC-C04 Required variants/modifiers must be selected.
- AC-C05 Unavailable products cannot be submitted as available.
- AC-C06 Basket accurately shows quantities, modifications and totals.
- AC-C07 Eligible guest order can be placed without account creation.
- AC-C08 Optional sign-in does not unexpectedly clear the basket.
- AC-C09 Portuguese/English switch preserves basket contents.
- AC-C10 Submission returns a unique reference and truthful state.
- AC-C11 Tracking shows the latest confirmed server state.
- AC-C12 Failed submissions are never displayed as successful.

### Staff
- AC-S01 Waiter-approval mode routes requests to the authorized queue.
- AC-S02 Direct mode applies configured automatic-acceptance rules.
- AC-S03 Kitchen sees accepted orders with complete details.
- AC-S04 Staff can perform only permitted state transitions.
- AC-S05 Authorized staff can enter manual orders.
- AC-S06 Unavailable items and affected orders can be handled explicitly.
- AC-S07 Kitchen role cannot access unrelated restricted management functions.

### Payments and POS
- AC-P01 Cash records amount, responsible staff member and timestamp.
- AC-P02 Digital success requires trusted server-side verification.
- AC-P03 Pending/failed payments are not displayed as paid.
- AC-P04 Refunds create auditable financial records.
- AC-P05 Duplicate notifications do not create duplicate financial records.
- AC-I01 Supported orders transfer through the configured connector.
- AC-I02 POS acceptance is displayed only after confirmed response.
- AC-I03 Sync failures are visible and safely retryable.
- AC-I04 Standalone operation works without an external POS.

### Management and platform
- AC-M01 Manager can configure business identity and operating settings.
- AC-M02 Manager can enable supported service modes.
- AC-M03 Group managers access only permitted branches.
- AC-M04 Authorized manager can create, revoke and rotate QR references.
- AC-M05 Authorized users can manage menu products and availability.
- AC-M06 Staff permissions restrict management and financial functions.
- AC-M07 Enabled modules match the assigned subscription.
- AC-M08 Reports reflect recorded transactions and clearly state filters.
- AC-R01 One tenant cannot retrieve another tenant's records.
- AC-R02 API enforces authorization independently of frontend visibility.
- AC-R03 Sensitive changes record actor and timestamp.
- AC-R04 Retrying a submission cannot create unintended duplicate orders.
- AC-R05 Backup restoration is tested and documented.
- AC-R06 Cached information is distinguishable from confirmed server state.
- AC-R07 Interrupted operations recover without corrupting orders/payments.

These criteria are initial planning requirements. They are not evidence of implementation or test completion.

## 15. Discovery questions still open

- Can a customer edit an order while waiter approval is pending?
- Are split bills needed, and which split types?
- Who handles delivery: restaurant staff, independent couriers or a third party?
- Are reservation deposits/cancellation fees needed?
- Which POS systems are used by target businesses, and what APIs/imports do they offer?
- Which payment providers support merchant onboarding, APIs, webhooks, refunds and reconciliation?
- What staff actions are required during connectivity loss?
- What price will target businesses realistically pay?
- Which features must be in the first pilot versus later releases?

Conduct interviews with 10–15 owners/managers, waiters and kitchen staff; identify 2–3 pilot partners; validate POS use, payment-provider access and willingness to pay.

## 16. Delivery sequence and governance

Existing phase-gated plan:
0. Product, UX, technical, operational and partner agreement.
1. Frontend foundation only.
2. Frontend modules one at a time.
3. Frontend end-to-end acceptance and freeze.
4. Backend foundation.
5. Backend business modules.
6. Frontend/backend integration.
7. Hardening and pilot readiness.

No backend implementation during Phases 1–3. No later phase begins without explicit written approval by both partners. Phase 1 remains blocked until Phase 0 is formally approved, Phase 1 scope is approved and both partners explicitly authorize the start. No coding is authorized by this document.

## 17. Visual reference assets

The prior chat displayed illustrative image-search previews for:
- Customer QR menu, product customization, basket/checkout and order tracking.
- Takeaway collection flow.
- Counter ordering/kiosk.
- Delivery checkout and tracking.
- Kitchen display system.
- Waiter tablet dashboard.
- Owner/manager analytics dashboard.

Those were visual reference previews, not original image files supplied to the repository. Their exact image binaries/source URLs were not available for export in this documentation operation, so they are not represented as committed image files. The Mermaid diagrams in this document are editable source diagrams. Add approved, licensed image files to `docs/ux/assets/` once the exact assets are supplied or selected and licensing/source is recorded.

## 18. Related source documents

- Product Blueprint: https://app.notion.com/p/42aedba2f33881afa598cd7a95c2386d
- Phase 0 Decision Record: https://app.notion.com/p/42aedba2f338814a936ad72dbd25f519
- Prototype & Phase-Gated Development Plan: https://app.notion.com/p/42aedba2f33881b792c2dad3b4e7d5ef
- AI Developer Master Prompt: https://app.notion.com/p/42aedba2f3388133a708fdec56d661b9
- Phase 0 Closure Package v1.2: https://github.com/contactrohisystem-rgb/ROHI-SYSTEM-QR-CODE-/blob/main/docs/phase-0/PHASE-0-CLOSURE-PACKAGE.md

## 19. Revision history

- **v0.3 — 2026-12-03:** Consolidated prior project direction and the confirmed choices for optional customer accounts, both waiter modes, cash and digital payments, Portuguese and English, and limited offline support. Added detailed journeys, screen inventory, order/payment states, architecture proposal, POS connector principles, security/OSI considerations and initial acceptance criteria.
