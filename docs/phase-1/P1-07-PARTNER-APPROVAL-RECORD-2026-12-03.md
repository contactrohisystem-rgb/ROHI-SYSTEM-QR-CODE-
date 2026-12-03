# P1-07 — Partner Approval Record

| Field | Value |
|---|---|
| Decision | APPROVED for planning |
| Specification | P1-07 — Restaurant-Scoped Routes & Synthetic Context Fixtures |
| Revision reviewed | v0.1 |
| Date | 2026-12-03 |
| Evidence basis | Project owner reports that both partners reviewed and approved v0.1 in this project conversation |
| Implementation authorization | NOT GRANTED |

## Decision
P1-07 v0.1 is approved as the planning contract for restaurant-scoped frontend routes and synthetic restaurant/branch context fixtures.

Approved contract:
- Public customer route: /r/[restaurantSlug].
- Staff routes: /app/[restaurantSlug]/manager, /waiter and /kitchen.
- restaurantSlug is a public demo identifier, never an authentication/authorization mechanism or tenant-isolation boundary.
- Typed restaurant and optional branch context, with synthetic-only fixtures behind a mock-service boundary.
- Deterministic loading, resolved, not-found and service-error states; no silent fallback to another restaurant.
- Portuguese default, English support and MZN currency conventions.
- Customer routes remain compatible with dine-in, takeaway, counter and future delivery journeys.
- No backend, database, API, persistence, authentication, authorization or production tenant isolation in this work item.

## Approval provenance
This record reflects the project owner's report that both partners approved the exact P1-07 v0.1 proposal. It is not represented as two independently collected signatures or attestations.

## Limits
This closes P1-07 as a planning decision only. It does not authorize coding, dependency installation, scaffolding, CI changes, purchases, repository configuration changes or production work.

Phase 0 closure evidence and the complete Phase 1 scope/implementation gate must still be reconciled. Both partners must approve the complete Phase 1 scope and separately provide explicit written authorization to implement Phase 1 before implementation begins.