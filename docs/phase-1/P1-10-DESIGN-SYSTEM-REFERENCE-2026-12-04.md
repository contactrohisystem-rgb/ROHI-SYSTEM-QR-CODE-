# ROHI SYSTEM — P1-10 Design-System Reference

| Field | Value |
| --- | --- |
| Work item | P1-10 (deliverable 3 of `P1-10-DOCUMENTATION-DEMO-AND-REVIEW-v0.1.md`) |
| Version | v0.1 |
| Date | 2026-12-04 |
| Recorded commit | `f56bd25` (`main`) |
| Status | Prepared 2026-12-04; pending partner review |

## Purpose

Record the official ROHI design identity, where it lives in the code today, and the rules
that govern it. The implemented surface is currently the root page only; the component
inventory below distinguishes implemented from planned.

## Brand tokens (official; implemented in `src/app/globals.css`)

| Token | Value | Custom property | Notes |
| --- | --- | --- | --- |
| Deep Navy | #0B1220 | `--color-deep-navy` | primary brand dark; H1 colour |
| Navy Soft | #111A2E | `--color-navy-soft` | reserved brand dark variant |
| Electric Teal | #20C7C9 | `--color-electric-teal` | accent; summary rule colour |
| Teal Soft | #1AA9AB | `--color-teal-soft` | link colour |
| Ink | #111827 | `--color-ink` | body text |
| Ink Soft | #667085 | `--color-ink-soft` | secondary text |
| Cloud | #F5F7FA | `--color-cloud` | page background |
| White | #FFFFFF | `--color-white` | badge/card background |
| Border | #E6E8EC | `--color-border` | hairlines |
| Dark Background | #070B14 | `--color-dark-background` | dark surfaces (defined; not yet themed) |
| Dark Card | #101828 | `--color-dark-card` | dark surfaces (defined; not yet themed) |

Rule (already enforced in code): brand colours are never hard-coded outside these custom
properties; the UI uses the semantic custom properties.

## Typography

- Official direction: **Manrope** as the primary typeface; **JetBrains Mono** for
  technical/data use (identifiers, codes, tabular data).
- Current state: the web fonts are **not bundled** — the font-asset licensing and delivery
  decision is pending (P1-01 section C rule 5). The application uses system stacks
  (`--font-sans`, `--font-mono`) meanwhile; switching to the licensed web fonts is a later
  approved change.
- The full typography scale and component standards are specified in
  `P1-03-DESIGN-TOKENS-TYPOGRAPHY-AND-COMPONENT-STANDARDS-v0.1.md` and are not yet
  implemented beyond the root-page styles.

## Theme rules

- Light interface is the current theme (`color-scheme: light`; Cloud background, Ink text).
- Dark-mode tokens exist (Dark Background, Dark Card) but no dark theme is applied yet.
  Light and dark interfaces may differ in layout but must retain the same ROHI identity.
- Customer-specific software may use a customer's approved branding without changing the
  underlying ROHI platform identity.

## Status-communication rules

- Status must never rely on colour alone.
- Loading, empty, error, offline/poor-connection and confirmation patterns are required
  Phase 1 scope (P1-08) and are planned, not implemented.
- Target accessibility practice: WCAG 2.2 AA.

## Component inventory

Implemented today (`src/app/page.tsx` + `layout.tsx`):

- Application badge (mono-font pill: "Fase 1 — fundação do frontend")
- H1 heading "ROHI SYSTEM"
- Summary paragraph with the truthful synthetic-data statement
- Document language `pt`; standard mobile viewport; content column capped at 480px

Planned (not implemented):

- Accessible primitive components with keyboard/focus behaviour and test expectations
  (P1-04)
- Responsive global shell and staff navigation (P1-05)
- Role-specific layouts (P1-06)
- Reusable loading/empty/error/offline/confirmation states (P1-08)

## Related documents

P1-03, P1-04 and P1-08 specifications; `docs/ux/DESIGN-SYSTEM-AND-WIREFRAMES-v0.1.md`;
the P1-10 architecture note, demo script and review checklist (same date).
