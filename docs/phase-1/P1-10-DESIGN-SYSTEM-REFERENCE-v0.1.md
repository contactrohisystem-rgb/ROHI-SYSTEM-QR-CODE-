# ROHI SYSTEM — P1-10 Design-System Reference

| Field | Value |
|---|---|
| Version | v0.1 |
| Date | 2026-12-04 |
| Status | Prepared by the authorized P1-10 documentation pass |
| Documents | Design tokens and standards as actually implemented on `main` @ `f56bd2519aa5afe1bbe1b9ba7d2c08cefe775320` |
| Depends on | P1-01 §C, P1-03, P1-04 (planning specifications); `src/app/globals.css` (implementation) |

## 1. Purpose

This reference records the ROHI design system as it exists **in the
repository today**: which brand tokens are implemented and where, what the
theme and typography rules are, which components exist, and which parts of
the approved planning standards remain unimplemented. It does not invent
components, tokens or behaviors that do not exist.

## 2. Official ROHI brand palette (source of truth)

The brand source of truth for all ROHI-owned software is the official ROHI
website identity, recorded in the P1-01 decision sheet (§C) and the project
context pack (§4). These tokens are **implemented as CSS custom properties
in `src/app/globals.css` (`:root`)**:

| Token | CSS custom property | Value | Intended use (P1-01 §C) |
|---|---|---|---|
| Deep Navy | `--color-deep-navy` | `#0b1220` | Primary dark surfaces, hero/footer, key navigation |
| Navy Soft | `--color-navy-soft` | `#111a2e` | Layered dark surfaces |
| Electric Teal | `--color-electric-teal` | `#20c7c9` | Signature accent and primary highlights |
| Teal Soft | `--color-teal-soft` | `#1aa9ab` | Hover/pressed accent |
| Ink | `--color-ink` | `#111827` | Primary text |
| Ink Soft | `--color-ink-soft` | `#667085` | Secondary text |
| Cloud | `--color-cloud` | `#f5f7fa` | Light page surface |
| White | `--color-white` | `#ffffff` | Cards and clean backgrounds |
| Border | `--color-border` | `#e6e8ec` | Dividers and component borders |
| Dark background | `--color-dark-background` | `#070b14` | Dark theme background |
| Dark card | `--color-dark-card` | `#101828` | Dark theme cards |

Known difference from the P1-03 token table: P1-03 §2 additionally lists
**Dark muted `#131C2E`** (dark-theme secondary surfaces). That token is
**not present in `globals.css`**; it will be added when dark-theme surfaces
are actually implemented. No other brand token diverges from P1-01 §C.

### Do not confuse with the UX-pack provisional palette

`docs/ux/DESIGN-SYSTEM-AND-WIREFRAMES-v0.1.md` §2 contains a **different,
provisional** palette (forest green `#174C3C`, warm highlight `#D99A35`,
etc.) which that document itself labels "provisional design tokens, **not
approved brand identity**". It is a Phase 0 UX design proposal awaiting
partner approval and must not be used as, or confused with, the ROHI brand
identity. All implemented styles use the official navy/teal tokens above;
the provisional palette appears nowhere in application code.

## 3. Typography and the font-asset licensing limitation

- **Official typography (P1-01 §C / P1-03 §2):** Manrope as primary
  interface typography; JetBrains Mono for technical values, identifiers and
  tabular data.
- **Implementation status: not bundled.** Pending the font-asset licensing
  and delivery decision (P1-01 §C rule 5: "Confirm exact font
  asset/licensing and implementation method before bundling fonts"), the
  application uses system font stacks defined in `globals.css`:
  `--font-sans` (system-ui, -apple-system, "Segoe UI", Roboto, Arial,
  sans-serif) and `--font-mono` (ui-monospace, "SF Mono", "Cascadia Mono",
  Menlo, Consolas, monospace). The `.app-badge` element is the only current
  use of the mono stack.
- Consequence: rendered typography varies by operating system until the
  licensing decision is recorded and the fonts are bundled in a later
  authorized work item.

## 4. Theme rules

- **Active theme:** light only. `globals.css` sets
  `html { color-scheme: light }`; the page background is Cloud `#f5f7fa`
  with Ink `#111827` text.
- The dark-theme tokens (`--color-dark-background`, `--color-dark-card`,
  plus navy/soft dark surfaces) are defined but **unused**; no dark theme is
  implemented.
- Standing rules from P1-03 §4 that govern future implementation: light and
  dark themes preserve the same ROHI palette and identity; theme changes
  never alter security, accessibility or status semantics; customer
  branding customization is limited to explicitly supported tokens and can
  never inject arbitrary CSS.

## 5. Design tokens — actual locations and architecture

- **Location of record:** `src/app/globals.css`, `:root` block — eleven
  color tokens and two font-family placeholders listed in §2–§3. This is
  currently the only token file in the codebase.
- **Naming convention:** kebab-case CSS custom properties (`--color-*`,
  `--font-*`), consistent with the P1-02 §5 convention.
- **Not yet implemented:** the semantic token layer from P1-03 §3
  (categories such as `surface-primary`, `text-muted`, `border-subtle`,
  `action-primary`; typography, spacing, radius, elevation, layout, motion
  and focus token categories). Today the (three) styled elements consume
  the brand tokens directly; no spacing/radius/elevation token scales
  exist. Brand colors are never hard-coded outside `globals.css` (the
  file's own header comment states this rule).
- **Change control (P1-03 §2):** the canonical source remains the ROHI
  website identity; any token change must be reviewed and documented.

## 6. Accessible component inventory — what actually exists

**No reusable components are built yet.** The P1-04 primitive inventory
(Button, Text link, Inputs, Page container, Navigation item, Card, Inline
alert, and Tier 2/3 items) is an approved **planning standard**, not
implemented code. The entire implemented UI is one page of semantic HTML
(`src/app/page.tsx`):

| Implemented element | Semantics | Styles |
|---|---|---|
| `<main>` | Main landmark | Centered column, `max-width: 480px`, padding 24/16 px |
| `p.app-badge` | Paragraph (not a status component) | Mono font, 0.75 rem, pill border, Ink-Soft text |
| `h1` "ROHI SYSTEM" | Level-1 heading | 1.75 rem, Deep Navy |
| `p.app-summary` | Paragraph | Teal left border, Ink-Soft text |
| `a` (global style only) | Link styling exists; **no link is rendered on the page today** | Teal Soft color |

Accessibility properties that exist today: `lang="pt"` on the root `<html>`
(from `layout.tsx`), a single `main` landmark, one level-1 heading, and
truthful text. There are **no interactive controls** on the page — hence no
custom focus styles, no `aria-*` attributes, and browser-default focus
behavior only.

## 7. Keyboard/focus and status semantics (standards vs implementation)

- **P1-04/P1-05 standards (planning):** every interactive component
  keyboard-operable with visible focus; navigation landmarks and current-page
  identification; status never communicated by colour alone (text plus
  icon/shape); WCAG 2.2 AA practices as the target baseline; 44×44 px touch
  targets where feasible; reduced-motion support.
- **Implementation status:** not yet applicable in practice — the current
  page has no interactive controls and no status indicators. The only
  "status" shown is static, truthful text ("Fase 1 — fundação do frontend"
  plus the synthetic-data disclosure). No state, loading, error or
  confirmation presentation exists (P1-08 patterns unimplemented).
- Because there is nothing interactive, there is also nothing that violates
  the standards — and equally nothing yet that **demonstrates** them. That
  demonstration belongs to the later authorized shell/component work items.

## 8. Language policy

- **Implemented:** Portuguese is the default and only language —
  `<html lang="pt">`, Portuguese document title/description, and Portuguese
  page copy (verified by component test 2 and e2e spec 1, which asserts
  `document.documentElement.lang === "pt"`).
- **Not implemented:** English support. The approved planning baseline
  (P1-01 §E, P1-02 §2 `src/i18n/`, P1-05 §9) requires Portuguese default
  with English supported through a localization pattern; no i18n
  infrastructure exists yet, and all strings are hardcoded in Portuguese.

## 9. Responsive behavior (implemented)

- The content column is capped at 480 px and centered; the layout is
  mobile-first by construction.
- The e2e suite asserts **no horizontal overflow** at the two P0 viewports:
  360×800 (low-end Android class) and 1366×768 (desktop) — Playwright
  projects `mobile-low-end` and `desktop`.
- The remaining P1-01 §D matrix (390×844 mid-range, 768×1024 tablet, iOS
  Safari where a device is available) is not automated and not claimed.
- MZN/MT currency display conventions are specified but moot today: the
  current page shows no prices or amounts.

## 10. Summary table

| Design-system area | Status on `main` @ `f56bd25` |
|---|---|
| Official brand palette | Implemented in `globals.css` (11 tokens) |
| Dark muted token (P1-03) | Not implemented (dark theme absent) |
| Manrope / JetBrains Mono | Not bundled — licensing decision pending; system stacks in use |
| Semantic token layer | Not implemented |
| Light/dark themes | Light only |
| Accessible primitives (P1-04) | None built; semantic HTML only |
| Keyboard/focus/status semantics | No interactive controls or status components yet |
| Portuguese default | Implemented (`lang="pt"`, Portuguese copy) |
| English support | Not implemented (no i18n infrastructure) |
| Responsive behavior | 480 px column; no-overflow verified at 360×800 and 1366×768 |
