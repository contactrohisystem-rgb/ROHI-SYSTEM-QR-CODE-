# P1-07 — Restaurant-Scoped Routes & Synthetic Context Fixtures

| Field | Value |
|---|---|
| Version | v0.1 — DRAFT FOR BOTH PARTNERS' REVIEW |
| Prepared | 2026-12-03 |
| Phase | Phase 1 — Frontend Foundation |
| Depends on | Approved P1-01 through P1-06 planning decisions |
| Status | Planning proposal only; no implementation authorized |

## 1. Purpose

Define stable, restaurant-scoped URL conventions and the synthetic restaurant/branch context data needed by the Phase 1 frontend shell. The first prototype remains a **single-restaurant demonstration with multi-tenant-shaped structure**: route and service boundaries carry an explicit restaurant identifier, but only synthetic demo data is populated.

This work item makes the route and context assumptions explicit before later screens consume them. It does not create a backend, authentication, authorization or production tenant isolation.

## 2. Governing decisions

- P1-02 governs the Next.js App Router, src/ organization, TypeScript conventions and mock-service boundary.
- P1-03 governs ROHI design tokens, typography and language/brand standards.
- P1-05 governs the shared shell and its static, non-interactive restaurant/branch context display.
- P1-06 governs Manager, Waiter and Kitchen workspace variants and navigation inventories.
- The Phase 1 scope governs the single-restaurant demo, synthetic-only data, Portuguese default, English support and MZN/MT display conventions.

If one of these decisions is materially revised, the affected route or fixture contract must be reviewed before implementation.

## 3. Proposed route families

The following route patterns align with the already proposed P1-02 route structure. They are repeated here as the proposed P1-07 route contract for partner confirmation.

| Audience / workspace | Proposed route | Purpose |
|---|---|---|
| Public customer | /r/[restaurantSlug] | Restaurant's public customer entry point |
| Manager | /app/[restaurantSlug]/manager | Manager workspace landing |
| Waiter | /app/[restaurantSlug]/waiter | Waiter workspace landing |
| Kitchen | /app/[restaurantSlug]/kitchen | Kitchen workspace landing |

Examples using clearly synthetic identifiers:
- /r/rohi-demo
- /app/rohi-demo/manager
- /app/rohi-demo/waiter
- /app/rohi-demo/kitchen

Route groups such as (customer) and (workspace) are internal Next.js organization and do not appear in the URL.

### Route rules

1. Use lowercase kebab-case for multiword static URL segments.
2. Use the parameter name restaurantSlug consistently in route definitions and typed service calls.
3. Treat the slug as a public, human-readable demo identifier only. It is **not** a credential, authorization token, tenant-isolation boundary or proof that a user may access a restaurant.
4. Keep customer and staff route families distinct. Do not put staff workspace routes under the public customer route family.
5. Do not encode personal data, secrets, access tokens, payment information or other sensitive values in paths or query strings.
6. Do not use query parameters to switch the active restaurant or bypass context resolution.
7. A branch identifier may be added to a route only after a separately reviewed need; do not invent a branch-selection route in this work item.
8. Do not force all customer businesses into a dine-in/table flow. The customer entry route must remain compatible with future dine-in, takeaway, counter and delivery journeys.
9. Route matching and context resolution must have predictable not-found behavior for unknown slugs.
10. Do not imply that a valid-looking slug grants access to private staff data. Production authentication and authorization are future backend responsibilities.

## 4. Synthetic context model

The initial fixtures should be small and explicit. They demonstrate the shape needed by the frontend without pretending to represent a live multi-tenant database.

### 4.1 Restaurant summary

Proposed TypeScript shape:

```ts
export type Locale = "pt" | "en";

export type RestaurantSummary = {
  id: string;
  slug: string;
  name: string;
  defaultLocale: Locale;
  supportedLocales: Locale[];
  currency: "MZN";
  status: "demo";
};
```

### 4.2 Branch summary

Proposed TypeScript shape:

```ts
export type BranchSummary = {
  id: string;
  restaurantId: string;
  name: string;
  status: "demo";
};
```

The first demo may contain one synthetic branch. Keep the restaurant relationship explicit in the fixture. Do not implement branch switching or claim production branch isolation.

### 4.3 Resolved frontend context

Proposed TypeScript shape:

```ts
export type RestaurantContext = {
  restaurant: RestaurantSummary;
  branch: BranchSummary | null;
};
```

The context is presentation data for the prototype. It is not an authorization decision. The shell context label remains non-interactive as required by P1-05.

## 5. Fixture and mock-service contract

Store synthetic fixture data under the P1-02 src/mocks/fixtures/ boundary and mock service implementations under src/mocks/services/. Do not import fixture arrays directly into UI components.

Proposed service contract:

```ts
export interface RestaurantContextService {
  getBySlug(slug: string): Promise<RestaurantContext | null>;
}
```

Rules:
- The mock service accepts an explicit slug and returns a matching synthetic context or null.
- Route/layout composition calls the service boundary; components receive typed context as props or through the approved composition pattern.
- Fixture IDs and slugs must be stable and visibly synthetic (for example, rest_demo_001, rohi-demo, branch_demo_001).
- Never put real restaurant customer records, credentials, payment details, private contact data or production secrets in fixtures.
- Keep the fixture dataset minimal: one restaurant and, if required for shell demonstration, one branch.
- Do not add persistence, local storage, network calls, API routes or database dependencies.
- The mock service must not silently fall back to a different restaurant when the requested slug is unknown.

## 6. Context resolution and route states

For the frontend prototype, route context resolution should follow this deterministic sequence:

1. Read the restaurantSlug route parameter.
2. Pass the slug to the typed mock context service.
3. If a matching synthetic context is returned, compose the correct customer or staff shell.
4. If no context is returned, show a localized not-found state that does not reveal unrelated restaurant data.
5. If the mock service fails unexpectedly, show the standard safe error state; do not substitute unrelated fixture data.

These are frontend simulation rules. They do not authenticate staff or enforce tenant access.

The following states must be representable:
- Context loading.
- Context resolved.
- Unknown restaurant slug / not found.
- Mock context service error.
- Missing optional branch context, if the shell supports it.

No state may claim that a live restaurant, branch or account has been verified.

## 7. Locale and display defaults

- Portuguese (pt) is the default locale.
- English (en) is supported.
- The restaurant fixture's defaultLocale is explicit.
- Do not infer a locale from a person's identity or location.
- Currency for synthetic examples is MZN; use the established formatter convention from P1-02.
- Route structure should not hard-code language-specific words into restaurant identity segments. Locale-prefixed routes are not introduced in this item; localization routing can be separately reviewed if a genuine requirement emerges.

## 8. Relationship to role layouts

The staff route family provides the restaurant context plus the selected role-oriented layout:
- /app/[restaurantSlug]/manager → Manager layout/navigation from P1-06.
- /app/[restaurantSlug]/waiter → Waiter layout/navigation from P1-06.
- /app/[restaurantSlug]/kitchen → Kitchen layout/navigation from P1-06.

The role segment selects a presentation layout only in Phase 1. It does not prove the visitor holds that role and must not be treated as a security control. A prototype-only role preview mechanism, if needed, must remain clearly labelled as a demo control and must not collect credentials or resemble production sign-in.

The public customer route /r/[restaurantSlug] uses the lightweight customer shell and must not inherit the staff sidebar or staff navigation.

## 9. Minimum acceptance checklist

P1-07 is ready for implementation planning when both partners confirm:

1. Customer and staff route families are distinct and use the proposed route patterns.
2. restaurantSlug is consistently named and is explicitly not a security boundary.
3. Manager, Waiter and Kitchen route suffixes align with P1-06.
4. Restaurant and optional branch context have explicit, typed synthetic shapes.
5. The first demo uses only the minimal synthetic restaurant/branch fixtures.
6. UI components consume context through a typed mock-service boundary, not direct fixture imports.
7. Unknown slugs produce a localized not-found state without cross-context fallback.
8. Mock-service failure produces a safe error state.
9. Portuguese default, English support and MZN currency conventions are retained.
10. Customer route structure does not assume dine-in only.
11. No authentication, authorization, production tenant isolation, backend, database, API, persistence or live data is introduced.
12. P1-05 static context display and P1-06 role layout/navigation contracts remain intact.

## 10. Explicit exclusions

- Production identity, login, sessions, permissions or staff role assignment.
- Backend tenant/branch resolution or data isolation enforcement.
- Database schemas, API routes, server actions or network calls.
- Restaurant onboarding, branch creation or branch switching.
- Customer accounts, ordering, menus, QR token generation or payments.
- Delivery dispatch, reservations or other Phase 2+ business modules.
- Multi-restaurant fixture catalogs or synthetic datasets beyond what is required to test unknown-slug behavior.
- New dependencies or package installation.

## 11. Dependencies and authorization gate

P1-07 depends on approved P1-01 through P1-06 planning decisions. The P1-02 route and service conventions are the baseline; this document makes the route/context contract concrete for partner review.

Approval closes P1-07 as a planning specification only. It does not authorize coding, scaffolding, dependency installation, CI setup, purchases or repository configuration changes.

Phase 0 closure criteria remain to be reconciled, and the complete Phase 1 scope remains a draft. Before implementation, both partners must approve the complete Phase 1 scope and separately provide explicit written authorization to implement Phase 1.

## 12. Review instructions

Both partners should review this v0.1 proposal and reply **APPROVE**, **AMEND** or **DEFER**. Record requested changes before approval. Joint approval will be documented as reported by the project owner unless both partners independently provide their own written attestations.

**Current status: P1-07 v0.1 awaiting partner review; no implementation authorized.**
