# ROHI SYSTEM — P1-10 Review Checklist

| Field | Value |
| --- | --- |
| Work item | P1-10 (deliverable 6 of `P1-10-DOCUMENTATION-DEMO-AND-REVIEW-v0.1.md`) |
| Version | v0.1 |
| Date | 2026-12-04 |
| Status | Prepared; to be executed by the partners during review |

How to use: work top to bottom during the demo; mark each item Pass / Fail / Not yet
applicable (pending implementation); record failures in the defect log and the partner
review record.

## Scope and truthfulness

| # | Item | How to check | Status (2026-12-04) |
| --- | --- | --- | --- |
| 1 | No backend / database / API / persistence | inspect the repository: a Next.js app with a single root page; no API routes, no server data code, no data libraries in `package.json` | Verified |
| 2 | No real authentication / authorization | no auth code present; routes are presentation only | Verified |
| 3 | No Phase 2 modules (orders, payments, POS…) | inspect `src/` — single root page | Verified |
| 4 | Synthetic-data statement visible and truthful | root page summary (Portuguese) | Verified |
| 5 | Simulated payment never presented as real | no payment UI exists yet | Verified (nothing to mislabel) |

## Responsiveness

| # | Item | How to check | Status (2026-12-04) |
| --- | --- | --- | --- |
| 6 | Root page fits 360×800 without horizontal scroll | e2e overflow assertion + manual resize | Verified |
| 7 | Root page at desktop 1366×768 | e2e + manual | Verified |
| 8 | Role and customer layouts responsive | pending implementation | Not yet applicable (P1-05…P1-07) |

## Keyboard and focus

| # | Item | How to check | Status (2026-12-04) |
| --- | --- | --- | --- |
| 9 | Keyboard/focus behaviour of interactive controls | tab through the page | Not yet applicable — no interactive controls implemented yet (P1-04 primitives pending) |

## Labels and semantics

| # | Item | How to check | Status (2026-12-04) |
| --- | --- | --- | --- |
| 10 | Page language `pt` correct | e2e language assertion (`document.documentElement.lang`) | Verified |
| 11 | Heading structure (H1) meaningful | component test + visual | Verified |
| 12 | Status not communicated by colour alone | review any status UI | Not yet applicable (status UI pending P1-08) |

## States

| # | Item | How to check | Status (2026-12-04) |
| --- | --- | --- | --- |
| 13 | Loading / empty / error / poor-connection / confirmation patterns | trigger each state | Not yet applicable (P1-08 implementation pending) |

## Documentation and reproducibility

| # | Item | How to check | Status (2026-12-04) |
| --- | --- | --- | --- |
| 14 | README followable from a clean checkout | follow it literally | Verified 2026-12-04 (recorded in the quality reference) |
| 15 | Documented commands match reality | run each | Verified 2026-12-04 |
| 16 | Documentation links resolve | click through the P1-10 set | Verified at preparation |
| 17 | CI evidence recorded with run IDs | quality reference | Verified (green run 47339257956) |

## Open items to close before Phase 1 completion

- Red-light CI probe (owner decision; procedure in the quality reference)
- PR #2 disposition (owner review; recommendation: close without merging)
- Font-asset licensing decision (P1-01 section C rule 5)
- Decision on sequencing the remaining Phase 1 implementation items (P1-02…P1-08
  implementations) before Phase 1 closure
- Joint partner sign-off of the P1-09 reports and this P1-10 documentation set

Sign-off is completed in the partner review record, not here.
