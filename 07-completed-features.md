## F02 Sign-in, roles and authorisation

Implemented OIDC behind an adapter, a development mock, signed/HttpOnly server sessions,
case and action authorisation, audit events, protected BFF case reads, and an encrypted
HttpOnly unsaved-draft store.

- Acceptance: no session redirects to sign-in.
- Acceptance: cross-user case reads return 403.
- Acceptance: ratings remain outside role-unaware responses.
- Acceptance: unsaved drafts can be retained through sign-in expiry.