# ROHI SYSTEM — P1-10 Review Checklist

| Field | Value |
| --- | --- |
| Work item | P1-10 |
| Version | v0.2 — foundation implementation review |
| Date | 2026-12-04 |
| Status | Partner acceptance recorded; both project owners approved Phase 1 on 2026-12-04 |

Mark each item Pass / Fail / Not yet applicable and record findings in the defect log. The owners approved the delivered Phase 1 scope; unchecked manual accessibility items remain follow-up testing and are not claimed as completed.

## Scope and truthfulness

- [ ] Application clearly states that all data is synthetic.
- [ ] No backend, database, API, persistence, authentication or authorization is present.
- [ ] No real orders, payments, POS, delivery dispatch or production operations are implied.
- [ ] Role routes are presentation-only; placeholder navigation is disabled and labelled.
- [ ] Customer shell states clearly that no order has been created or submitted.
- [ ] Unknown restaurant slugs do not fall back to another restaurant.

## Routes and context

- [ ] `/` renders the Phase 1 overview.
- [ ] `/r/rohi-demo` renders the customer shell.
- [ ] `/app/rohi-demo/manager` renders manager navigation.
- [ ] `/app/rohi-demo/waiter` renders waiter navigation.
- [ ] `/app/rohi-demo/kitchen` renders kitchen navigation.
- [ ] `/r/not-a-real-restaurant` returns not found.
- [ ] `/r/rohi-demo-error` shows a safe mock-service error state.

## Responsive behavior

- [ ] 360×800 — no horizontal overflow; customer and staff shells usable.
- [ ] 390×844 — no clipping or overlapping content.
- [ ] 768×1024 — inline, non-modal staff navigation disclosure works.
- [ ] 1366×768 — staff sidebar and main content remain readable.
- [ ] Intermediate widths and zoom/reflow manually reviewed.

## Keyboard and accessibility

- [ ] Skip link is first in the tab order and reaches the main landmark.
- [ ] All links and controls have visible focus and meaningful accessible names.
- [ ] Current navigation item is programmatically identified.
- [ ] Disabled navigation placeholders cannot be activated.
- [ ] Form controls have persistent labels and associated hint/error text.
- [ ] Status is not conveyed by colour alone.
- [ ] Reduced-motion preference is respected.
- [ ] Manual screen-reader/assistive-technology spot check completed.
- [ ] No automated axe result is claimed unless an approved tool is added and run.

## Quality evidence

- [ ] Frozen-lockfile install succeeds on the pinned Node/pnpm versions.
- [ ] Lint passes.
- [ ] Format check passes.
- [ ] Type check passes.
- [ ] Component tests pass.
- [ ] Production build passes.
- [ ] Playwright smoke suite passes.
- [ ] CI run URL and commit SHA recorded.
- [x] Intentional failure probe and recovery evidence recorded (runs 47400554587 and 47400703689).

## Documentation and partner gate

- [ ] README setup instructions followed from a clean checkout.
- [ ] Demo script followed without implying non-existent functionality.
- [ ] Implementation report reviewed.
- [ ] Defects recorded and blocking findings resolved.
- [ ] Partner 1 review and written decision recorded.
- [ ] Partner 2 review and written decision recorded.
- [x] Phase 1 completion sign-off recorded by both project owners (2026-12-04; see P1-10 partner acceptance record).

**Phase 1 is approved and complete. Any Phase 2 work requires its own scope and implementation authorization.**
