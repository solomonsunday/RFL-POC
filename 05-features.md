# Feature breakdown and prompts

Size: S, M, L (relative). MVP slice: employee-initiated, interim, standard, CH, English.

## Session prompt (use for every feature)

```
Read AGENTS.md, docs/04-contracts.md and the docs listed for feature <ID> in docs/05-features.md.
Implement feature <ID> only. First give me: a short plan, the files you will create or change,
the tests you will write, and any conflicts or open questions. Wait for my approval.
After implementing, run the checks in AGENTS.md and show the results against each acceptance criterion.
Document the feature that has been done in the doc: 07.
```

## Phase 1: Foundations

### F00 Project foundation (M) · docs: 04

Scaffold, folder layout, strict TS, ESLint with import-boundary rules, Prettier, Vitest, Playwright, MSW, env validation, CI pipeline, standalone container build.
**Accept:** all check commands pass on a clean clone; CI fails on type, lint or test errors; no secret in the client bundle.
**Also ask for:** internal package registry, CI platform, approved base image.

### F01 Theme and app shell (M) · depends F00 · docs: 02

MUI theme and Tailwind layers, top bar, left rail, three-pane layout, closable panel with sticky footer, disclaimer, shared states (loading, empty, error), error boundaries.
**Accept:** matches S1 layout; keyboard and focus management work when panel opens and closes; panel becomes a drawer on narrow screens; axe clean.

### F02 Sign-in, roles and authorisation (M) · depends F00 · docs: 01

OIDC single sign-on behind an adapter with a mock for development; server session; `permittedActions` per case; audit events.
**Accept:** no session redirects to sign-in; BFF returns 403 for another user's case (tested); ratings are never sent to a user who may not see them; expired session preserves unsaved input.

### F03 Domain model, contracts and mocks (M) · depends F00 · docs: 01, 04

Zod schemas, CaseHub adapter interface, RTK store and API slice, MSW handlers, synthetic personas for employee, manager, HR, plus error and conflict scenarios.
**Accept:** every endpoint validates input and output; switching mock to real adapter needs no UI change.

### F04 Rules engine (M) · depends F03 · docs: 03

Pure functions: visible assessment areas, scales, date validation, role block fields, language options.
**Accept:** table-driven tests for each row in docs/03; date tests cover month ends and leap years.

## Phase 2: Happy path

### F05 Cases and resume (M) · depends F02, F03 · docs: 01, 02

Deep link from a CaseHub task, case list in "Recent chats", state-based routing to the correct step, save draft, read-only for closed or locked cases.
**Accept:** reload restores step and draft; stale version shows a conflict message; blocked users see the eligibility reason.

### F06 Conversation engine (L) · depends F01, F03 · docs: 02, 04

Message list, streaming, stop and retry, typed block renderer, suggestion chips, action bar, sources, feedback, AI-unavailable fallback.
**Accept:** unknown or invalid block does not crash; model text renders as plain or safely formatted text only; screen reader hears completed replies; every step still works with chat disabled.

### F07 Role information (M) · depends F04, F05 · docs: 02, 03

S1 panel with pre-filled values, previous roles, conditional FTE and business unit fields, submit and save as draft.
**Accept:** mandatory and conditional validation follows docs/03; errors announced and focusable.

### F08 Job activities and responsibilities (L) · depends F06, F07 · docs: 02, 03

S2 and S3: suggestions, custom entries, reorder, personal information paragraph (read-only), approve, send to manager, manager review, raise issue to HR.
**Accept:** nothing is submitted without the button; reorder works by keyboard; double click does not submit twice.

### F08A Wording assistant (M) · depends F04, F06 · docs: 03, 04

Wording catalogue and blocked list adapters, deterministic checks, inline issues, AI rephrase suggestions for job activities.
**Accept:** restricted data is blocked before anything is sent to the model; a suggestion replaces text only when accepted; suggestions that fail the checks are not shown; works with German text once rules are supplied.

## Phase 3: Assessment and letter

### F09 Line manager assessment (L) · depends F04, F05 · docs: 02, 03

S4 tabs, accordion, statuses, correct scale per area, history cards, calculated summary (display only), Back and Next.
**Accept:** hidden areas follow docs/03; tab count adjusts when leadership is hidden; employee cannot write ratings (server test).

### F10 Approved wording selection (M) · depends F06, F08A, F09 · docs: 02, 03, 04

Emphasis prompts, approved variant options with a recommendation, adjust, add context, accept.
**Accept:** only catalogue text is ever shown as assessment wording; a variant for the wrong area, rating or language is rejected by the server; the variant ID and catalogue version are saved only after "Looks good"; changing a rating resets the status to "needs review"; a missing entry offers "raise to HR"; manual picking works without AI.

### F11 Draft review and approval (L) · depends F05 · docs: 01, 02

PDF preview, approve, review later, arrange meeting, manager and employee sequence, "How was this draft created?"
**Accept:** PDF not cached in the browser; approval records document version and is rejected if the draft changed; keyboard-usable viewer and accessible alternative.

### F12 Delivery and closure (M) · depends F11 · docs: 01

Ready and download state, confirm download, regenerated and cancelled notices, timeline of case progress.
**Accept:** download is authorised and audited; superseded versions cannot be downloaded.

## Phase 4: Harden and release

### F13 Tasks, reminders, exceptions, sync (M) · depends F05 · docs: 01

Due dates, overdue indicators, HR hand-off state, reflecting changes made in CaseHub (poll or refetch on focus until events exist).
**Accept:** a reassignment or state change in CaseHub appears without a full reload and blocks outdated actions.

### F14 Quality: i18n, accessibility, security, observability (L) · depends all above

German, then French and Italian; CSP; rate limits; dependency scan; structured logs with correlation IDs; performance budget; full axe and keyboard pass.
**Accept:** no hard-coded strings; no serious axe issues; security review findings closed; logs contain no personal data.

### F15 Release readiness (M) · depends F14

Playwright suite for the main scenarios, AI evaluation set (accuracy, tone, refusal of prompt injection, parity across languages and genders), feature flags, runbook, rollback, support guide.
**Accept:** SIT and UAT sign-off; pilot can be switched off without a deployment.

## After MVP, one at a time

Germany; final letters; manager- and HR-initiated; leadership cases; education programmes; conversion; consolidation; translation; prolongation; AcquiredCo; off-system delivery; bulk.
