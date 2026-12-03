# ROHI SYSTEM — P1-02 Frontend Structure & TypeScript Conventions

| Field | Value |
|---|---|
| Version | v0.1 — PROPOSAL FOR BOTH PARTNERS' REVIEW |
| Prepared | 2026-12-03 |
| Work item | P1-02 — Establish frontend app structure and TypeScript conventions |
| Status | DRAFT — planning only; not implementation authorization |
| Depends on | P1-01 approved baseline; Phase 1 Scope Draft v0.1 |
| Scope | Frontend foundation only; no backend or Phase 2 business modules |

## 1. Purpose

Agree a simple, predictable frontend structure before implementation. The structure should support the first single-restaurant demonstration while preserving restaurant-scoped routes and clean boundaries for the future multi-tenant platform. Avoid premature abstractions, a large feature-module framework, and duplicated application layers.

## 2. Proposed application structure

Use the Next.js App Router and a `src/` source directory. Keep route files focused on composing layouts and pages; place reusable UI and application logic outside route folders.

Proposed initial structure:

```text
/
├── public/
│   └── assets/
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── globals.css
│   │   ├── page.tsx
│   │   ├── (customer)/
│   │   │   └── r/[restaurantSlug]/
│   │   │       └── layout.tsx
│   │   └── (workspace)/
│   │       └── app/[restaurantSlug]/
│   │           ├── layout.tsx
│   │           ├── manager/
│   │           ├── waiter/
│   │           └── kitchen/
│   ├── components/
│   │   ├── ui/
│   │   └── shared/
│   ├── features/
│   │   └── README.md
│   ├── config/
│   ├── lib/
│   │   ├── utils/
│   │   └── formatters/
│   ├── mocks/
│   │   ├── fixtures/
│   │   └── services/
│   ├── types/
│   ├── i18n/
│   └── styles/
├── tests/
│   ├── component/
│   └── e2e/
├── docs/
├── .editorconfig
├── .gitignore
├── .nvmrc
├── package.json
├── pnpm-lock.yaml
├── tsconfig.json
└── README.md
```

This is a target structure, not a requirement to create every directory or placeholder immediately. Add a folder only when real Phase 1 work needs it. The `features/` directory is reserved for later approved feature work; do not implement Phase 2 modules during P1-02.

### Structure rules

- `app/`: route entry points, route layouts and global styles only; avoid placing domain logic here.
- `components/ui/`: small reusable accessible primitives (for example Button, Input, Card, Dialog and StatusBadge).
- `components/shared/`: cross-workspace presentation components that are not low-level primitives.
- `features/`: later business capabilities, introduced only in their approved phase.
- `config/`: stable app configuration and navigation definitions; no secrets.
- `lib/`: small shared utilities and formatters; avoid a miscellaneous dumping ground.
- `mocks/fixtures/`: synthetic demo data; `mocks/services/`: typed mock implementations consumed through service interfaces.
- `types/`: genuinely shared domain and application types. Prefer keeping feature-specific types beside their feature once features are approved.
- `i18n/`: locale configuration and translation resources; Portuguese (pt) is the default, English (en) is supported.
- `tests/`: test files that benefit from a central location. Colocated tests may be used where that improves discoverability; choose one consistent convention per test category.

## 3. Route conventions

Proposed route families:

- Customer: `/r/[restaurantSlug]`
- Staff workspace: `/app/[restaurantSlug]/manager`
- Staff workspace: `/app/[restaurantSlug]/waiter`
- Staff workspace: `/app/[restaurantSlug]/kitchen`

Route groups such as `(customer)` and `(workspace)` organize layouts and do not appear in the URL.

Rules:
- Use lowercase kebab-case for multiword URL segments.
- Use `restaurantSlug` as a human-readable demo route identifier, not as a security boundary or authorization mechanism.
- Keep restaurant context explicit in route parameters and mock service calls.
- Do not add real authentication, authorization, tenant enforcement or API routes in this phase.
- Do not assume every business uses tables; customer route layout must not hard-code a dine-in-only flow.

The exact route names remain subject to both partners' review.

## 4. TypeScript baseline

- Enable `strict: true` and retain strict null checking.
- Keep `noImplicitAny` enabled; do not use `any` to bypass type errors.
- Prefer `unknown` for untrusted or not-yet-validated values, then narrow or validate before use.
- Use explicit types for exported service contracts, shared public functions and important data boundaries.
- Allow TypeScript inference for straightforward local variables and component expressions.
- Use `type` for unions and composition; use `interface` where an extendable object contract is clearer. Do not enforce a stylistic rule that adds complexity without benefit.
- Use discriminated unions for finite state variants, such as loading/success/error, instead of loosely related booleans.
- Avoid non-null assertions (`!`) and type assertions (`as`) unless justified with a nearby explanation.
- Do not use enums by default; prefer string-literal unions for simple finite values unless a measured need supports enums.
- Use `import type` for type-only imports.
- Do not duplicate domain concepts with subtly different names. Align shared names with the product specification.
- Do not encode MZN prices as floating-point arithmetic. For mock display data, use integer minor units or an explicitly documented decimal-string representation and centralize formatting. No real payment calculations in this phase.

## 5. Naming and file conventions

| Item | Convention | Example |
|---|---|---|
| React components | PascalCase | `RestaurantHeader.tsx` |
| Hooks | camelCase with `use` prefix | `useRestaurantContext.ts` |
| Utilities | camelCase | `formatMzn.ts` |
| Types | PascalCase | `OrderSummary` |
| Constants | UPPER_SNAKE_CASE for true constants | `DEFAULT_LOCALE` |
| Route folders | lowercase | `manager/`, `[restaurantSlug]/` |
| CSS/design tokens | kebab-case CSS custom properties | `--color-brand-teal` |
| Tests | descriptive name plus `.test` / `.spec` | `StatusBadge.test.tsx` |

Use one component per file by default. Keep filenames and exported component names aligned. Avoid abbreviations unless they are widely understood.

## 6. Component and UI conventions

- Components should have one clear responsibility and typed props.
- Prefer composition over large components with many boolean flags.
- Use semantic HTML before custom interactive elements.
- All interactive controls must support keyboard use, visible focus and accessible names.
- Do not communicate order or payment status using colour alone.
- Reuse the approved ROHI design tokens; do not hard-code new brand colours in components.
- Keep customer-facing pages mobile-first and usable on low-end Android browsers.
- Default to React Server Components where practical; add `"use client"` only where browser interaction or client state is required.
- Never place secrets or private credentials in client components or public environment variables.

## 7. Mock-service and data boundaries

Phase 1 uses synthetic data only. UI components must not import fixture arrays directly.

Proposed pattern:

1. Define a small typed service contract for the data the shell needs.
2. Implement that contract with mock services under `mocks/services/`.
3. Keep synthetic fixtures under `mocks/fixtures/`.
4. Have route/layout composition obtain mock data through the service boundary.
5. Keep restaurant context explicit in the service method arguments.

Example contract shape (illustrative only):

```ts
export type RestaurantSummary = {
  id: string;
  slug: string;
  name: string;
  defaultLocale: "pt" | "en";
};

export interface RestaurantContextService {
  getBySlug(slug: string): Promise<RestaurantSummary | null>;
}
```

This is a frontend boundary, not a commitment to a backend API shape. No network calls, database, API server, persistence or production tenant security are introduced by this pattern.

## 8. State, errors and forms

- Represent asynchronous UI states explicitly: loading, success, empty and error.
- Keep error messages user-readable and localized; keep technical diagnostics out of customer-facing messages.
- Provide a retry action only when retry is safe and meaningful.
- Never show an order as received, accepted, paid or synchronized unless the relevant operation has actually been confirmed. Mock demonstrations must be visibly understood as simulations.
- Use controlled form patterns consistently. React Hook Form and Zod may be introduced only when actual forms are in scope and after their exact versions are pinned.
- Do not add a global state library for the shell without a demonstrated requirement; use local component state and simple context where appropriate.

## 9. Dependency, runtime and reproducibility rule

The user explicitly requires exact versions to be pinned when implementation is authorized.

Before the first dependency installation or scaffold:
- Select an exact supported Node.js LTS patch version after checking the current supported release at that time.
- Record that exact version in `.nvmrc` and the `engines` field in `package.json`; document the chosen version and rationale.
- Pin direct dependencies and development dependencies to exact versions (no floating `*`, `latest`, caret or tilde ranges in the approved baseline).
- Commit the package manager lockfile and use frozen-lockfile installation in repeatable environments.
- Record the package manager and exact version in `packageManager` in `package.json`.
- Document setup, install, lint, format, type-check and test commands.
- Re-check compatibility and security advisories before approval; do not blindly choose versions from an old proposal.
- Any version change after baseline approval must be reviewed, tested and recorded.

This requirement is a planning rule now; it does not authorize installing packages or creating the application.

## 10. Quality and acceptance criteria for P1-02

P1-02 planning is accepted when both partners agree to:
- The proposed App Router and `src/` organization.
- Route family conventions and the rule that route slugs are not security boundaries.
- TypeScript strictness and safe typing practices.
- Naming, component and test-file conventions.
- The mock-service boundary and synthetic-data-only rule.
- State/error/form conventions.
- Exact Node.js, package and dependency pinning before implementation.
- Any amendments or deferrals, with rationale and impact, recorded in the decision record.

During later implementation, evidence must include a clean setup, strict type-check and agreed quality checks. This document itself does not claim those checks have been run.

## 11. Out of scope and gates

P1-02 does not authorize:
- Creating or scaffolding the application.
- Installing or updating dependencies.
- Backend, database, API routes, authentication or production authorization.
- Phase 2 customer ordering, menu management, waiter queue, kitchen board or billing modules.
- Real payments, POS integrations, deployment or paid services.

Before any Phase 1 implementation, the project still requires:
1. Phase 0 closure criteria reconciled and recorded as satisfied or explicitly deferred with rationale.
2. Both partners' approval of the complete Phase 1 scope.
3. Both partners' explicit written authorization to begin Phase 1 implementation.

**Current status: P1-02 proposal prepared for partner review. No implementation is authorized.**
