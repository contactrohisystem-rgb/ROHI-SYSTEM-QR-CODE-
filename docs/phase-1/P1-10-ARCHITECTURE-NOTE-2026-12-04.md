# ROHI SYSTEM — P1-10 Architecture Note

| Field | Value |
| --- | --- |
| Work item | P1-10 (deliverable 2 of `P1-10-DOCUMENTATION-DEMO-AND-REVIEW-v0.1.md`) |
| Version | v0.1 |
| Date | 2026-12-04 |
| Recorded commit | `f56bd25` (`main`) — verified by a clean clone at preparation time |
| Status | Prepared 2026-12-04; pending partner review |

## Purpose

Describe the repository architecture as it actually exists at commit `f56bd25`, and mark
clearly which parts of the approved Phase 1 architecture are implemented versus planned.
Nothing in this note claims unimplemented structure exists.

## Technology foundation (implemented)

Next.js App Router with React and TypeScript. Exact pins from `package.json`:

| Layer | Exact version |
| --- | --- |
| Node.js runtime | 26.14.0 (`.nvmrc` and `engines`) |
| Package manager | pnpm 12.26.0 (`packageManager`; `pnpm-lock.yaml` committed) |
| next | 16.5.0 |
| react / react-dom | 19.3.1 / 19.3.1 |
| typescript | 6.0.3 (strict) |
| eslint / eslint-config-next | 9.39.5 / 16.5.0 |
| prettier | 3.10.2 |
| vitest / jsdom | 5.1.2 / 31.0.1 |
| @testing-library/react | 16.3.3 (with dom 10.4.2 and jest-dom 8.0.0) |
| @playwright/test | 1.65.2 |

The lockfile (`pnpm-lock.yaml`, 169,978 bytes) is committed, so the full dependency graph
is frozen and reproducible (`pnpm install --frozen-lockfile`).

## Repository layout (as of `f56bd25`)

```
ROHI-SYSTEM-QR-CODE-/
├── .github/workflows/ci.yml        # CI workflow (see the quality reference)
├── .nvmrc                          # 26.14.0
├── AGENTS.md                       # AI developer instructions and phase gate
├── README.md                       # reproducible setup and verification
├── docs/
│   ├── ai/                         # self-contained context pack
│   ├── architecture/               # visual architecture + subscription/security notes
│   ├── phase-0/                    # Phase 0 closure records
│   ├── phase-1/                    # Phase 1 specs, approvals and reports (incl. P1-10 set)
│   └── ux/                         # UX functional architecture, design system, wireframes
├── src/app/
│   ├── layout.tsx                  # root layout: lang="pt", metadata, viewport
│   ├── page.tsx                    # root page (the single implemented route "/")
│   └── globals.css                 # ROHI design tokens + base styles
├── tests/
│   ├── setup.ts                    # RTL cleanup + jest-dom matchers
│   ├── component/                  # Vitest + React Testing Library tests
│   └── e2e/                        # Playwright browser smoke tests
├── eslint.config.mjs / .prettierrc.json / .prettierignore / .editorconfig
├── next.config.ts / tsconfig.json
├── playwright.config.ts / vitest.config.ts
└── package.json / pnpm-lock.yaml / pnpm-workspace.yaml
```

## Application structure (implemented)

- `src/app/layout.tsx` — the root layout. Sets `lang="pt"` (Portuguese is the product
  default), the page metadata ("ROHI SYSTEM") and the standard mobile viewport, and loads
  `globals.css`.
- `src/app/page.tsx` — the only route currently implemented (`/`). Renders the
  application badge ("Fase 1 — fundação do frontend"), the H1 "ROHI SYSTEM", and a summary
  that truthfully states that the demonstration uses synthetic data and has no backend,
  payments or POS integration in this phase.
- `src/app/globals.css` — holds the approved ROHI brand tokens as CSS custom properties
  (see the design-system reference) and minimal base typography. Brand colours are never
  hard-coded outside these tokens.

## Route families (planned — not implemented)

Per P1-07 (`P1-07-RESTAURANT-SCOPED-ROUTES-AND-SYNTHETIC-CONTEXT-FIXTURES-v0.1.md`), the
approved Phase 1 route families are:

| Route | Purpose | Status |
| --- | --- | --- |
| `/` | Root page | **Implemented** |
| `/r/[restaurantSlug]` | Customer QR experience | Not implemented (P1-07 pending) |
| `/app/[restaurantSlug]/manager` | Manager workspace | Not implemented (P1-05/P1-06/P1-07 pending) |
| `/app/[restaurantSlug]/waiter` | Waiter workspace | Not implemented (same) |
| `/app/[restaurantSlug]/kitchen` | Kitchen workspace | Not implemented (same) |

`restaurantSlug` is public demo context only and is never a security boundary. Unknown
slugs must render a localized not-found state; service failure must render a safe error
state; no silent fallback. These behaviours are specified but not yet implemented.

## Restaurant-scoped demo context and mock-service boundary (planned — not implemented)

The approved design (P1-07) places a typed synthetic restaurant/branch context behind a
mock-service boundary: UI components never import fixtures directly, and the boundary is
the only source of demo data, so a future real service can replace it without touching UI
code. None of this exists yet; the current application surface is the single root page.

## Synthetic-data policy (applies today and throughout Phase 1)

- All application data is synthetic; there is no backend, database, API server,
  persistence, authentication, authorization, live payment or POS integration in this
  repository.
- Order and payment states must always be labelled accurately; simulated payment must never
  be represented as real payment.
- The repository must not imply that an order was received, accepted, transferred to a POS
  or paid until a relevant authoritative system confirms it (none exists in Phase 1).

## Invariants that already apply

- Frontend route slugs and role-oriented layouts are presentation only — never
  authentication, authorization or tenant-isolation controls.
- No secrets, API keys or credentials in source control.
- The repository stays public per the owners' recorded decision; the agent makes no
  visibility or settings changes.

## Related documents

- `AGENTS.md` and `docs/ai/PROJECT-CONTEXT-PACK.md`
- P1-02 (structure/conventions), P1-07 (routes/fixtures), P1-08 (UI states) specifications
- P1-10 quality reference, demo script and review checklist (same date)


## Typography alignment update — 2026-12-04

The project owners confirmed that the restaurant platform must use the same official ROHI website typography. The website repository `contactrohisystem-rgb/ROHI-SYSTEM` loads Manrope (400, 500, 600, 700, 800) and JetBrains Mono (400, 500, 600) through Google Fonts. The restaurant frontend now uses that same stylesheet: Manrope for primary interface typography and JetBrains Mono for technical/data text. System fallback fonts remain available if the remote font service cannot be reached. Client-branded software may use the client's approved typeface.
