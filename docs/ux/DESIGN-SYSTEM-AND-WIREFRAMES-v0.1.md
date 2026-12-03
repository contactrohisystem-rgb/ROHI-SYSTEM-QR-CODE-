# ROHI SYSTEM — Visual Design System & Prototype Wireframes

**Version:** 0.1  
**Date:** 2026-12-03  
**Status:** Design proposal for partner review — no implementation code

## 1. Design goals
- Customer ordering should feel quick, welcoming and trustworthy on low-end Android phones.
- Waiter and kitchen screens prioritize speed, legibility and low-error operation.
- Manager tools are structured and predictable.
- Portuguese is primary for the first prototype; English is an additional language in the wider product.
- Keep the interface lightweight: limited motion, compressed images, minimal dependencies.
- One design language, with role-specific layouts and information density.

## 2. Proposed visual direction
Working direction: warm, modern hospitality with an operationally clear interface. These are provisional design tokens, not approved brand identity.

| Token | Value | Use |
|---|---|---|
| Primary | #174C3C | Brand, primary actions |
| Secondary | #D99A35 | Warm highlight, attention |
| Accent | #2F7D78 | Supporting actions/status |
| Background | #F7F7F2 | App background |
| Surface | #FFFFFF | Cards and panels |
| Main text | #17231F | Primary content |
| Muted text | #63716B | Secondary content |
| Border | #DCE4DE | Dividers and outlines |
| Danger | #B42318 | Destructive actions |
| Success | #237A4B | Positive state |
| Warning | #9A6700 | Attention state |

## 3. Typography and layout
- Use a legible system sans-serif stack initially; avoid loading multiple font files.
- Customer product names: 16–18 px equivalent; body: 14–16 px; helper text: at least 12 px.
- Aim for touch targets of at least 44 × 44 CSS px; make kitchen actions larger.
- Use a 4 px spacing scale: 4, 8, 12, 16, 24, 32, 40.
- Customer content is phone-first; staff screens use responsive tablet/desktop grids.
- Use 8–12 px corner radii; reserve larger radii for customer product cards.
- Critical actions have text labels; do not rely on icon-only destructive or financial actions.

## 4. Component rules
| Component | Rule |
|---|---|
| Primary button | Solid forest green; one dominant action per screen |
| Secondary button | Neutral outlined or low-emphasis surface |
| Destructive action | Red treatment, confirmation and reason where required |
| Product card | Optional image; name, price, availability, concise description |
| Quantity control | Large plus/minus targets and visible quantity |
| Status chip | Text plus icon/shape; never color alone |
| Order card | Reference, table, elapsed time, state and next action |
| Form field | Persistent label, validation and helpful error |
| Empty state | Explain what is missing and next useful action |
| Offline banner | Explicit offline/last-updated message |
| Simulated payment | Always say “Pagamento simulado” / “Simulated payment” |

## 5. Status language
| State | Portuguese label | Treatment |
|---|---|---|
| Submitted | Enviado | Neutral blue-grey |
| Awaiting approval | Aguarda confirmação | Amber |
| Accepted | Aceite | Green |
| Preparing | Em preparação | Teal |
| Ready | Pronto | Strong green |
| Served | Servido | Neutral dark |
| Cancelled/rejected | Cancelado / Recusado | Red |
| Simulated payment | Pagamento simulado | Explicit neutral label |

Final translations and labels require fluent Portuguese review.

## 6. Responsive behaviour
- Customer: single-column mobile layout; sticky basket summary only if it does not obscure content.
- Waiter: tablet-first queue/detail split; phone uses queue plus dedicated detail view.
- Kitchen: large-text queue, configurable columns, no dense charts.
- Manager: sidebar on wide screens, compact navigation on smaller screens.
- No hover-only controls; every action works by touch.

## 7. Screen-by-screen prototype structure
The accompanying SVG contains low-fidelity structural studies for manager dashboard, menu management, tables/QR, customer menu, product detail, basket/submission, waiter queue/detail, kitchen board, and bill/simulated payment.

| Screen | Required content | Acceptance check |
|---|---|---|
| M01 Manager dashboard | Demo restaurant/branch, active orders, tables, menu status, links to setup | All in-scope setup tasks are reachable |
| M02 Menu management | Categories, item list, name, description, MZN price, availability | Valid changes reflect in customer menu |
| M03 Tables and QR | Table list, active state, QR preview/print | QR can be identified with its table; preview only until URL/token decisions are approved |
| C01 Customer menu | Restaurant/table context, language switch, categories, products, prices | No horizontal scrolling on narrow phone |
| C02 Product detail | Description, price, required/optional modifiers, quantity | Required choices cannot be skipped silently |
| C03 Basket and submit | Items, modifiers, notes, quantities, total, submit action | Customer can review/edit before submit; duplicate taps are handled clearly |
| W01 Waiter queue/detail | Table, items, quantities, notes, time received, allowed actions | New order and table are immediately identifiable |
| K01 Kitchen board | Incoming, preparing, ready columns; reference, table, elapsed time | Kitchen can update status with minimal navigation |
| B01 Bill/payment | Itemized bill and total; simulated-payment label | No real payment claim or provider interaction |

## 8. Navigation map
- Manager: Dashboard → Menu → Tables & QR → Orders.
- Customer: QR landing → Menu → Product detail → Basket → Order confirmation/status.
- Waiter: Queue → Order detail → permitted receive/serve actions.
- Kitchen: Incoming → Preparing → Ready.
- Billing: Table/order → Bill preview → Simulated payment status.

## 9. Accessibility and resilience
- Validate final contrast against WCAG 2.2 AA.
- Visible keyboard focus on staff desktop screens.
- Persistent labels and clear input errors.
- Status communicated by text and icon/shape, not color alone.
- Respect reduced-motion preferences.
- Images are optional and cannot block menu comprehension.
- Show connection state and last update when data may be stale.
- Never show an order as submitted without server acknowledgement.

## 10. Scope and approvals
This is a design artifact only. It does not authorize coding, approve final brand identity, select payment providers, approve VAT presentation, or change the Phase 0 prototype boundary. The first prototype remains the seven-step single-restaurant demonstration in Closure Package v1.2. Payment is simulated only in Phases 1–3. The wider product direction is staged beyond that prototype.

## 11. Partner review checklist
- [ ] Both partners approve visual direction and palette.
- [ ] Both partners approve screen structure and navigation.
- [ ] Portuguese copy reviewed by a fluent speaker.
- [ ] Customer flow tested on low-end Android viewport.
- [ ] Waiter/kitchen layouts reviewed by staff who perform those jobs.
- [ ] Status labels reconciled with the Phase 0 role matrix.
- [ ] Final brand assets and image licensing/source recorded.