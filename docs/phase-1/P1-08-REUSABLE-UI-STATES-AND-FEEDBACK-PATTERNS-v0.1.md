# P1-08 — Reusable UI States and Feedback Patterns

| Field | Value |
|---|---|
| Version | v0.1 — APPROVED FOR PLANNING |
| Prepared | 2026-12-03 |
| Phase | Phase 1 — Frontend Foundation |
| Depends on | Approved P1-01 through P1-07 planning decisions |
| Status | Approved planning decision; implementation remains blocked by project-level gates |

## 1. Purpose
Define consistent, accessible, reusable frontend patterns for loading, empty, error, poor-connection/offline and confirmation states. These patterns support the Phase 1 shell and mock-service demonstrations; they do not implement business modules, offline ordering or backend behavior.

## 2. Governing decisions
- P1-03 is authoritative for ROHI brand tokens, typography, accessibility and status semantics.
- P1-04 is authoritative for accessible primitives and interaction behavior.
- P1-05 is authoritative for global shell, content and navigation behavior.
- P1-06 is authoritative for Manager, Waiter and Kitchen presentation layouts.
- P1-07 is authoritative for restaurant-scoped context resolution, synthetic data and not-found behavior.
- The Phase 1 scope excludes backend, real network integration, persistence and live transactions.

## 3. State taxonomy and intended use

| State | Use | Required user understanding |
|---|---|---|
| Loading | A mock service or route context is resolving | What area is loading; avoid false progress claims |
| Empty | A valid view has no items/data to display | Why it is empty where known and what safe next step exists |
| Error | A required operation or mock service failed | What failed at a user-appropriate level and whether retry is available |
| Poor connection / offline | Connectivity is unavailable or simulated as poor | Whether information may be stale; whether an action was actually submitted |
| Confirmation | A local prototype action has completed | Exactly what changed; clearly distinguish local demo confirmation from server acceptance |
| Not found | Restaurant context or requested demo resource does not exist | The requested resource was not found without revealing another tenant's data |

## 4. Component and composition contract
Use a small set of composable patterns rather than one bespoke component per screen. Proposed semantic component responsibilities:
- LoadingState: concise label, optional skeleton for stable content shapes, and reduced-motion-safe behavior.
- EmptyState: title, short explanation and optional safe action.
- ErrorState: plain-language summary, optional retry action only when retry is meaningful, and no sensitive diagnostic details.
- ConnectionStatus: text plus non-colour indicator for offline/poor connection; clearly identify stale/demo data.
- ConfirmationMessage: announce a completed local UI action; distinguish saved locally, simulated, queued, submitted and server-confirmed states.
- NotFoundState: localized not-found content that does not disclose whether other restaurant slugs exist.

Exact names are illustrative; implementation may align with P1-02 naming conventions after authorization. Reuse P1-04 primitives and P1-03 tokens. Do not add a dependency solely for these patterns.

## 5. Accessibility and interaction requirements
1. Every state has a meaningful text label; colour and iconography are supplementary only.
2. Loading updates must not create excessive screen-reader announcements. Use an appropriate live-region strategy only for meaningful changes.
3. Errors and confirmations must be programmatically perceivable and remain visible long enough to understand; do not rely only on transient toasts.
4. Retry and recovery actions must be keyboard accessible, have clear names and show visible focus.
5. Do not move focus unexpectedly for routine status updates. For blocking errors or dialogs, follow P1-04 focus rules.
6. Respect reduced-motion preferences; skeletons and progress indicators must not require animation to communicate state.
7. Maintain contrast, zoom/reflow and touch-target requirements from P1-03/P1-04.
8. Provide localized Portuguese and English text. Portuguese is the default.

## 6. Connectivity and truthful status rules
- Phase 1 may demonstrate poor-connection/offline states with deterministic synthetic fixtures only.
- Do not add service workers, background sync, IndexedDB, local storage queues or offline order submission in P1-08.
- Never label an action as submitted, accepted, paid, synced or delivered unless the relevant system has confirmed it.
- If an action is unavailable offline, explain that it has not been sent.
- If a later phase introduces a pending queue, distinguish pending locally, sent, acknowledged, failed and reconciled states; require a separately approved design.
- Do not imply that a visual connection indicator proves actual network reachability in a mock-only prototype.

## 7. Minimum acceptance checklist
1. Each state has a documented purpose, content structure and recovery behavior.
2. Patterns use P1-03 semantic tokens and P1-04 accessible primitives.
3. Portuguese default and English variants are represented.
4. Loading, empty, error, offline/poor-connection, confirmation and not-found examples are demonstrated with synthetic data.
5. No pattern implies live backend, network, payment, POS or order confirmation.
6. Retry appears only when a meaningful retry operation exists.
7. Keyboard access, visible focus, screen-reader announcement behavior and reduced-motion behavior are testable.
8. Patterns are usable in customer and staff shells without forcing identical copy or layout where context differs.
9. No new dependency, persistence, service worker, API or backend is introduced.
10. Tests and documentation expectations are recorded for implementation after authorization.

## 8. Explicit exclusions
- Real connectivity monitoring or network health service.
- Offline order creation, queueing, replay or synchronization.
- Backend/API error handling or retry infrastructure.
- Real-time order updates, payment states or POS synchronization.
- Business-specific Phase 2 screens and workflows.
- New dependencies, installation, scaffolding or code changes.

## 9. Dependencies and authorization gate
P1-08 depends on approved P1-01 through P1-07 planning decisions. Approval closes this item as a planning specification only. It does not authorize coding, dependency installation, scaffolding, CI setup, purchases or repository configuration changes.

Before Phase 1 implementation, the partners must reconcile Phase 0 closure criteria, approve the complete Phase 1 scope and separately provide explicit written implementation authorization.

## 10. Review instructions
Both partners should review this v0.1 proposal and reply APPROVE, AMEND or DEFER. Requested changes must be incorporated before approval.

**Current status: P1-08 v0.1 awaiting partner review; no implementation authorized.**