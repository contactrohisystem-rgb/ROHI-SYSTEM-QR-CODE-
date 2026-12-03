# ROHI SYSTEM — Subscription, Entitlements & Security Architecture

| Field | Value |
|---|---|
| Version | v0.1 — ARCHITECTURE PROPOSAL FOR BOTH PARTNERS' REVIEW |
| Prepared | 2026-12-03 |
| Status | DRAFT — planning only; no implementation or pricing authorization |
| Scope | Subscription packaging, entitlement enforcement, platform security and anti-abuse controls |
| Applies to | ROHI-managed restaurants, groups/branches and approved POS-connected deployments |

## 1. Purpose and principles

This document defines how ROHI SYSTEM can sell different service levels while ensuring each customer receives the features and limits included in the plan they purchased. It also establishes a security baseline that applies to every tier.

Core principles:

1. **One platform, configurable entitlements.** Do not create separate codebases for Starter, Growth, Professional and Enterprise. Use one product with plan entitlements, tenant configuration and optional add-ons.
2. **Server-enforced access.** A hidden button or frontend feature flag is not security. The backend must authorize every protected operation using the authenticated user, tenant, branch, subscription state and entitlement.
3. **Security is never a paid upgrade.** Essential tenant isolation, authentication, authorization, encryption in transit, secure secrets, auditability, backups and vulnerability handling apply to all customers.
4. **Clear customer promises.** The website, order form, contract and in-product plan display must describe the same features, usage limits, exclusions and billing terms.
5. **Fail safely.** Unknown, missing or expired entitlements deny protected premium operations by default. Never silently grant a feature because a billing or cache service is unavailable.
6. **No impossible guarantees.** No system can honestly promise to be unhackable or completely immune to copying, abuse or outages. Design to prevent, detect, contain, recover and improve.

## 2. Proposed subscription tiers

The following are packaging proposals, not approved commercial terms. Names, prices, quotas and exact feature limits must be validated with target restaurants before publication. No price is approved by this document.

| Capability | Starter | Growth | Professional | Enterprise |
|---|---|---|---|---|
| Intended customer | Small café or restaurant | Growing single location | High-volume or multi-service operator | Chains, groups or complex operations |
| Digital menu and QR | Included | Included | Included | Included |
| Customer ordering | Core ordering | Advanced order workflows | Advanced workflows and configuration | Custom workflows |
| Service modes | One selected core mode at launch; add-ons considered | Multiple configured modes | Multiple modes and advanced controls | Group-wide configurable modes |
| Staff workspaces | Essential roles | Expanded role configuration | Advanced permissions and workflows | Custom role policies and centralized administration |
| Branches | One | One; extra branches as add-on subject to limits | Multiple branches within plan limit | Custom branch/group structure |
| Analytics | Basic operational summary | Trends and product performance | Advanced operational and branch reporting | Consolidated group reporting and exports |
| Integrations | Manual import/export where available | Standard supported integrations as add-ons subject to vendor capability | Supported POS/payment integrations subject to vendor capability | Custom integration assessment and managed rollout |
| Delivery / reservations | Optional add-ons or limited workflow, subject to product readiness | Configurable add-ons | Advanced workflow options | Group-level configuration and integrations |
| Support | Standard support channel | Priority response target | Higher-priority support target | Agreed service and escalation terms |
| Onboarding | Self-guided | Guided setup option | Assisted setup | Scoped onboarding and migration |

### Packaging rules

- A tier may limit business capabilities, usage or service levels, but it must not remove baseline security.
- Do not advertise a capability as included until it is implemented, tested, operationally supported and available for the customer's deployment.
- Use explicit numeric limits in the commercial plan once validated: branches, monthly orders, staff seats, locations, storage, integrations or support response targets. Avoid vague wording such as “unlimited” unless the operational meaning and fair-use policy are defined.
- Consider add-ons for optional capabilities (for example, extra branches, supported POS connector, delivery workflow, advanced reporting or assisted onboarding). An add-on must have its own entitlement, price, billing rule and compatibility requirements.
- Enterprise terms may be contracted, but custom work must still use the same permission and security model.

## 3. Entitlement catalogue and data model

Represent each sellable capability as a stable entitlement key rather than scattering plan-name checks throughout the application.

Illustrative keys:

- menu.qr.enabled
- orders.customer.enabled
- orders.monthly_limit
- service.dine_in.enabled
- service.takeaway.enabled
- service.delivery.enabled
- service.counter.enabled
- branches.max
- staff.seats.max
- analytics.basic.enabled
- analytics.advanced.enabled
- integrations.pos.enabled
- integrations.pos.connector_limit
- reservations.enabled
- support.level

Suggested core records (logical model only):

- **Plan** — versioned commercial plan definition.
- **PlanEntitlement** — entitlement key, value, unit, effective date and plan version.
- **Subscription** — tenant, plan version, status, billing period and renewal/cancellation dates.
- **SubscriptionItem** — add-ons and quantity-based items.
- **TenantOverride** — approved negotiated entitlement override with reason, approver and expiry.
- **UsageCounter** — measured usage for a defined period and limit.
- **EntitlementSnapshot** — derived effective entitlements and version for fast evaluation.
- **BillingEvent** — provider event ID, type, verified status and processing result.
- **EntitlementAuditEvent** — actor, tenant, changed key, old/new value, reason and timestamp.

Effective access is calculated from the plan plus active add-ons and approved overrides, constrained by subscription status and product availability. Overrides must be explicit, auditable and time-bounded where possible.

## 4. Entitlement enforcement flow

For every protected operation:

1. Authenticate the user or service.
2. Resolve tenant and branch from trusted server-side identity/context; never trust a tenant ID supplied by the browser without authorization.
3. Check role/permission for the requested action.
4. Load or validate the tenant's current subscription and effective entitlements.
5. Check the requested feature and any quantitative limits.
6. Apply the business operation only if all checks pass.
7. Record security-sensitive actions and entitlement denials in structured logs/audit events.

Implementation requirements:

- Centralize entitlement evaluation in a backend policy/service layer.
- Enforce on APIs and background jobs, not only in UI navigation or components.
- UI may use entitlements to hide or explain unavailable features, but the server remains authoritative.
- Use stable machine-readable error codes such as FEATURE_NOT_INCLUDED, USAGE_LIMIT_REACHED, SUBSCRIPTION_PAST_DUE and TENANT_ACCESS_DENIED.
- Cache entitlement snapshots only with versioning, bounded expiry and reliable invalidation. A stale cache must not grant newly revoked access indefinitely.
- Make usage counting atomic or otherwise concurrency-safe. Define whether a limit is a hard stop, warning threshold or overage-billed limit.
- Log overrides and support actions. No support employee should silently grant a feature.

## 5. Subscription lifecycle and customer experience

Define and test the states before billing is connected:

- trialing — explicitly time-limited trial with disclosed features and end date.
- active — paid and in good standing.
- past_due — payment failed; apply a documented grace policy.
- suspended — restricted according to published policy after grace or a security/legal event.
- canceled — renewal stopped; access continues until paid-through date unless contract says otherwise.
- expired — paid/trial period ended.
- pending — awaiting verified activation or provider confirmation.

Required rules:

- Payment success must be confirmed server-to-server using a verified provider webhook or trusted provider API; never trust a browser redirect or client-side paid flag.
- Verify webhook signatures, timestamps and provider event IDs. Process events idempotently and safely handle retries and out-of-order events.
- Do not activate a subscription merely because a user uploads a receipt or returns from a payment page. Manual confirmation, if supported, must be a privileged audited workflow.
- Publish grace periods, reminders, cancellation, renewal, refund and suspension rules before taking payment.
- On downgrade, do not delete customer data. Define how excess branches, seats or usage are handled: read-only access, controlled reduction workflow, or agreed grace period.
- Preserve access to invoices, billing history, data export and support instructions where legally and operationally appropriate.
- Separate subscription billing from restaurant customer order payments. They are different payment flows with different permissions, ledgers and reconciliation.

## 6. Security baseline — every tier

These controls are platform-wide and are not premium features.

### Identity and access
- Secure authentication, strong password storage, session expiry and revocation, and optional MFA with a path to require it for privileged accounts.
- Role-based access control with least privilege and clear separation between restaurant roles and ROHI platform operators.
- Require step-up verification for sensitive account, billing, ownership and security changes where appropriate.
- Protect account recovery and administrator changes against takeover.

### Tenant and branch isolation
- Every tenant-owned record must be scoped to a tenant; branch-owned data must also be scoped to the correct branch.
- Derive tenant context from verified identity and membership, not an untrusted request parameter.
- Enforce authorization at the service/data-access boundary and, where suitable, database constraints or row-level security as defense in depth.
- Test cross-tenant and cross-branch access denial for reads, writes, exports, background jobs, files and reports.
- Use unpredictable, revocable QR identifiers; QR codes identify a permitted public flow, not an administrative credential.

### Application and data protection
- HTTPS/TLS for all network traffic; encryption at rest for databases, backups and object storage where supported.
- Validate inputs server-side, encode output, protect against injection, cross-site scripting, cross-site request forgery where applicable, insecure direct object references and mass assignment.
- Secure file uploads with type/size checks, safe storage and malware scanning where justified.
- Keep secrets in a managed secret store or protected deployment environment; never commit secrets or expose private keys in browser bundles.
- Minimize personal data collection and retention. Define access, export, correction and deletion processes consistent with applicable law and contracts.
- Do not store raw payment-card data. Use a suitable payment provider's hosted or tokenized flow and verify payment status server-side.

### Operations and resilience
- Centralized security logs, audit trails for privileged actions, alerting for suspicious patterns and documented incident response.
- Encrypted backups, defined retention, regular restore tests and documented recovery objectives.
- Dependency and container scanning, timely security updates, code review and automated tests in the delivery pipeline.
- Rate limits, abuse controls, bot protection where appropriate, and monitoring for brute-force attempts and unusual usage.
- Separate development, test and production environments; use synthetic data in development.
- Document vulnerability reporting and a patch/incident severity process.

## 7. Anti-piracy, licensing and abuse resistance

ROHI SYSTEM should be operated primarily as a hosted service. This reduces the amount of trusted application logic distributed to customer devices, but does not eliminate copying, credential sharing, API abuse or compromise.

Controls:

- Keep entitlement decisions, sensitive business rules, secrets and payment verification on the server.
- Do not embed long-lived master keys, provider secrets or privileged service credentials in JavaScript, mobile browsers, QR codes or downloadable assets.
- Use per-tenant credentials for integrations, store them encrypted, rotate/revoke them and scope them to the minimum required permissions.
- Use signed, short-lived tokens for specific service purposes; support revocation and rotation.
- Apply tenant-specific quotas, rate limits, anomaly detection and abuse review.
- Protect admin and support tooling with MFA, least privilege, audit trails and approval for high-risk actions.
- Keep source code, deployment credentials and production infrastructure access restricted to authorized personnel.
- Use license and contract terms, account suspension for proven abuse, and data export/offboarding procedures. Avoid invasive device fingerprinting or collecting unnecessary personal data.
- If an offline mode is later expanded, use a bounded offline lease and narrowly scoped signed cache; never allow an offline client to mint trusted payments, subscription status or unlimited entitlements.

No client-side obfuscation, DRM or hidden frontend feature can guarantee that software will not be copied or bypassed. The security boundary must remain on trusted servers and data services.

## 8. Payment-provider integration requirements

Provider selection is not made by this document. Evaluate candidate providers (including locally relevant mobile-money and card providers) for merchant eligibility in Mozambique, settlement currency and timing, transaction fees, refunds, recurring-payment support, webhook security, reconciliation, sandbox quality, dispute handling and support.

Keep a provider adapter boundary so the subscription domain is not coupled to one vendor. Store provider references and transaction state, not raw card credentials. Reconcile provider events against internal invoices and subscription state. Treat provider outages and delayed callbacks as pending—not as successful payment.

## 9. Security and entitlement verification tests

Before a production pilot, acceptance evidence should include:

- Restaurant A cannot read, update, export or infer Restaurant B's records.
- A staff member cannot access another branch or a role-restricted workspace without permission.
- A Starter tenant cannot invoke a Growth/Professional/Enterprise API by manually calling it or changing browser state.
- A revoked add-on or downgraded plan loses protected access within the documented propagation window.
- Concurrent requests cannot exceed hard usage limits due to race conditions.
- Forged, replayed, duplicated or out-of-order payment webhooks do not grant duplicate or incorrect entitlements.
- Client-side payment redirects and altered local storage cannot mark an invoice paid.
- Expired/revoked QR tokens and sessions are rejected.
- Rate limits and alerting work for repeated failed authentication and abusive API traffic.
- Backup restoration is demonstrated and incident-response contacts/process are documented.
- Dependency and application security checks are run and findings are triaged.

Security testing must be authorized and limited to ROHI-controlled systems and environments.

## 10. Website plan presentation and commercial controls

The public pricing page should be generated from the same approved plan catalogue used by the subscription service, or from a controlled publishing source derived from it. Avoid maintaining independent hand-written feature lists that drift apart.

For every plan, publish:

- Intended business type and operating model.
- Included modules and service modes.
- Exact numeric limits and what happens when each limit is reached.
- Add-ons and compatibility requirements.
- Billing frequency, taxes/fees where applicable, renewal and cancellation terms.
- Support channel and response target, not vague promises.
- What is not included and what depends on third-party provider capability.
- Trial terms, if any.

Before publication, require commercial owner approval and a technical check that each advertised entitlement exists, is enforced and is testable. Do not publish draft pricing or unvalidated limits as final.

## 11. Decisions still required

Both partners must review and decide:

1. Confirm the proposed tier names or choose alternatives.
2. Define the exact target customer and included capabilities for each tier.
3. Decide whether branch, staff-seat, order-volume and storage limits are hard limits, soft limits or add-on/overage measures.
4. Decide which capabilities are add-ons versus tier inclusions.
5. Define trial, grace, suspension, cancellation, downgrade and data-export policies.
6. Approve the subscription billing providers after due diligence.
7. Set support hours and measurable response targets for each tier.
8. Select the initial security baseline and define who owns security operations and incident response.
9. Confirm data retention, privacy and legal review requirements for Mozambique and any other target markets.

No prices, limits, payment provider, legal terms or service-level guarantees are approved by this proposal.

## 12. Phase placement and implementation gates

This is a cross-cutting architecture proposal. It informs product packaging and later backend/security work, but it does not expand the current frontend phase or authorize implementation.

- **Phase 1 (frontend foundation):** may prepare plan-comparison presentation patterns using clearly labelled synthetic/demo data only after the relevant scope is approved. No real billing, authentication or entitlement enforcement.
- **Phase 2 (frontend modules):** may build approved pricing/plan UI and simulated upgrade states only if added to the approved scope.
- **Backend foundation and business phases:** implement subscription records, entitlement evaluation, role enforcement, tenant isolation, billing adapters, webhook verification, audit logs, quotas and operational controls in their approved backend phases.
- **Before production/pilot:** complete threat modelling, security review, tenant-isolation testing, payment reconciliation testing, backup restore exercise and incident-response readiness.

The existing phase gates remain in force: no implementation, dependency installation, purchases or repository configuration changes without the required written approvals.

## 13. Approval record

| Decision | Status |
|---|---|
| Tier names and packaging | Proposed; both partners' review required |
| Prices and quotas | Not set |
| Entitlement model | Proposed; review required |
| Security baseline for every tier | Proposed; review required |
| Payment providers | Not selected |
| Billing lifecycle policies | Not approved |
| Implementation authorization | Not granted |

**Current status: architecture proposal for partner review.**
