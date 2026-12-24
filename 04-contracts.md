# Technical contracts (proposed; agree with CaseHub and AI teams)

## Folder layout
```
src/
  app/[locale]/(workspace)/cases/[caseId]/   # pages, layouts
  app/api/                                   # BFF route handlers
  features/ {shell, conversation, role-info, activities, assessment, letter-review, cases}
  domain/   # rules, schemas, pure functions
  server/   # auth, casehub adapter, ai adapter, audit
  shared/   # ui, hooks, lib, theme
  store/    # makeStore, typed hooks
  mocks/    # MSW handlers, synthetic fixtures
  messages/ # en.json, de.json, ...
```

## Core types (define as Zod, infer TS)
```ts
type Country = 'CH' | 'DE';
type LetterType = 'interim' | 'final';
type Role = 'employee' | 'lineManager' | 'hr';
type AreaStatus = 'notStarted' | 'inProgress' | 'needsReview' | 'completed';
type Rating = 'excellent' | 'good' | 'average' | 'unsatisfactory'
            | 'cannotBeAssessed' | 'notApplicable';

interface Case {
  id: string; version: number; state: CaseState;   // version = optimistic lock
  type: LetterType; country: Country; language: 'en'|'de'|'fr'|'it';
  reason: string; assessmentEndDate?: string; leadershipRole: boolean;
  viewerRole: Role; permittedActions: Action[];    // server decides
}
interface RoleBlock { id: string; jobTitle: string; businessTitle?: string;
  from: string; to?: string; displayUnit: 'area'|'division';
  fte?: number; fteRange?: [number, number]; activities: Activity[] }
interface Activity { id: string; text: string; source: 'suggested'|'custom'; order: number }
interface Assessment { areaId: string; rating?: Rating; variantId?: string;
  emphasis?: string[]; status: AreaStatus }
interface WordingVariant { id: string; areaId: string; rating: Rating;
  language: Case['language']; text: string; catalogueVersion: string }
interface WordingIssue { start: number; end: number;
  kind: 'restrictedData'|'acronym'|'blockedTerm'; suggestion?: string }
```

## BFF endpoints
| Method and path | Purpose |
|---|---|
| GET /api/me | user, locale, feature flags |
| GET /api/cases, GET /api/cases/:id | list, detail |
| PUT /api/cases/:id/role-blocks/:roleId | save draft or submit |
| GET /api/cases/:id/activity-suggestions | suggested activities |
| PUT /api/cases/:id/activities | save ordered list |
| GET /api/cases/:id/assessments, PUT .../:areaId | read, save one area (line manager writes only) |
| GET /api/cases/:id/wording?areaId&rating | approved variants |
| POST /api/cases/:id/wording-check | check permitted free text |
| GET /api/cases/:id/letter/preview | PDF stream, no-store |
| POST /api/cases/:id/actions/:action | submit, approve, raiseIssue (idempotency key) |
| POST /api/cases/:id/chat | streamed assistant reply |
| POST /api/feedback | message and app feedback |

Writes send `version`; a 409 response reloads and tells the user. Errors use one shape: `{ code, messageKey, fieldErrors?, correlationId }`.

## Chat stream (server-sent events over POST)
```ts
type StreamEvent =
  | { type: 'text.delta'; text: string }
  | { type: 'block'; block: Block }
  | { type: 'done'; messageId: string }
  | { type: 'error'; code: string };

type Block =
  | { kind: 'profileCard'; caseId: string }
  | { kind: 'activityPicker'; activities: Activity[] }
  | { kind: 'wordingOptions'; areaId: string; variantIds: string[]; recommendedId: string }
  | { kind: 'rephrase'; activityId: string; suggestion: string }
  | { kind: 'suggestions'; items: { id: string; label: string }[] }
  | { kind: 'sources'; items: { id: string; title: string }[] }
  | { kind: 'openPanel'; panel: 'roleInfo'|'activities'|'assessment'|'letter' };
```
The BFF rejects variant IDs that do not match the area, rating and language.
Unknown kinds are ignored and logged by type only. The BFF builds the model context from data the current user may see; the client never sends a system prompt. Support cancel and retry.

## State
- RTK Query API slice: cases, role blocks, activities, assessments, preview metadata. Tag by case ID.
- `conversationSlice`: messages, stream status, abort.
- `panelSlice`: open panel, active tab, expanded area.
- Forms: React Hook Form; submit through RTK Query mutations. Autosave drafts with debounce.
- Conversation and panel edit the same server data, so a change in one shows in the other.

## Environment
`CASEHUB_BASE_URL, CASEHUB_CLIENT_ID, CASEHUB_CLIENT_SECRET, AI_GATEWAY_URL, AI_GATEWAY_TOKEN, OIDC_ISSUER, OIDC_CLIENT_ID, OIDC_CLIENT_SECRET, SESSION_SECRET, USE_MOCKS`
Validate at start-up. `USE_MOCKS` must fail the start-up in production.
