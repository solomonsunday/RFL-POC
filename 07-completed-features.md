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