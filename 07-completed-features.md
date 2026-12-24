## F02 Sign-in, roles and authorisation

Implemented OIDC behind an adapter, a development mock, signed/HttpOnly server sessions,
case and action authorisation, audit events, protected BFF case reads, and an encrypted
HttpOnly unsaved-draft store.

- Acceptance: no session redirects to sign-in.
- Acceptance: cross-user case reads return 403.
- Acceptance: ratings remain outside role-unaware responses.
- Acceptance: unsaved drafts can be retained through sign-in expiry.

## F03 Domain model, contracts and mocks

Added Zod domain/API contracts, a CaseHub adapter boundary, a per-request Redux store,
RTK Query endpoints with input/output validation, and MSW synthetic employee, manager,
and HR personas. Mock error/conflict scenarios are available for stale writes.

- Acceptance: endpoint inputs and responses are validated at the contract boundary.
- Acceptance: the mock and real adapter surfaces share the same UI-facing contracts.

## F04 Rules engine

Added pure domain functions for assessment-area visibility and scales, education reason
and role-block visibility, supported contract languages, date-only validation, interim
assessment-date bounds, prior-interim ordering, and final-letter termination-date equality.

- Acceptance: assessment-area visibility and scales follow the domain rules table.
- Acceptance: role-block, education-reason, and language rules are represented as pure
  domain functions.
- Acceptance: date-only validation covers invalid calendar dates, leap years, month ends,
  interim bounds, prior-interim ordering, and final termination-date equality.