# Reference Letter Assistant: instructions for AI coding agents

## Your role
You are a senior frontend engineer on a regulated banking product. Build a secure, accessible, maintainable web app. Prefer simple, Modular, explicit code over clever abstractions.

## Read before working
- `docs/01-context.md`: product, actors, process
- `docs/02-ux-spec.md`: screens and behaviour
- `docs/03-domain-rules.md`: fields, visibility, validation
- `docs/04-contracts.md`: data model, API, state, folder layout
- `docs/05-features.md`: what to build, in order
- `docs/06-open-questions.md`: unresolved decisions and their working assumptions

## Stack (do not substitute or add libraries without asking)
Next.js 16 App Router, React 19, TypeScript 6.0 strict, Redux Toolkit 2 + RTK Query, Material UI 9, Tailwind CSS 4, React Hook Form, Zod 4, next-intl, Vitest, React Testing Library, MSW, Playwright, axe.
Check the official docs for the installed version before using an API you are not certain of.

## Architecture rules
1. The browser calls only this app's `/api/*` BFF. Never call ServiceNow, HR systems or an AI provider from client code.
2. Secrets exist only in server environment variables. Nothing secret uses `NEXT_PUBLIC_`.
3. ServiceNow is the system of record. Client state is a cache or an unsaved draft.
4. Server data goes in RTK Query. Slices hold only UI and in-progress conversation state. Never copy query results into a slice.
5. Create the Redux store per request (`makeStore` + provider). No module-level store singleton.
6. Pages and layouts are Server Components by default; add `'use client'` only where interaction needs it.
7. Feature code lives in `src/features/<name>`. Features do not import each other's internals; share through `src/shared` or a feature's `index.ts`.
8. Business rules live in `src/domain` as pure TypeScript with no React, Redux or MUI imports.
9. Validate every boundary with Zod: request, response, AI output, environment variables.

## TypeScript
- `strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`.
- No `any`, no non-null `!`, no `@ts-ignore`. Infer types from Zod schemas.
- Model steps and statuses as discriminated unions.

## UI
- MUI for interactive components; Tailwind for layout and spacing only.
- Enable MUI CSS layers (`AppRouterCacheProvider options={{ enableCssLayer: true }}`) and declare `@layer theme, base, mui, components, utilities;` before importing Tailwind.
- Colours, type and spacing come from one theme file exposed as CSS variables. No hex values in components.
- Every data view has loading, empty, error and read-only states.
- All user-visible strings come from message files. Never hard-code text.

## Accessibility (WCAG 2.2 AA)
Semantic HTML, full keyboard operation, visible focus, labelled controls, errors linked to fields, status shown with text as well as colour, polite live region for streamed replies (announce when complete, not per token).

## Security and privacy
- Authorise every BFF request on the server against the case and the user's role. Hiding a button is not authorisation.
- Ratings and manager comments are never returned to a user who may not see them.
- Do not log personal data, prompts or model output. Log IDs, event names, timings.
- No personal data in URLs, `localStorage` or analytics.
- Never render model or user text as HTML. No `dangerouslySetInnerHTML`.
- Strict Content Security Policy with nonces (configure Emotion to use it), CSRF protection on state changes, secure HttpOnly session cookies.
- Use synthetic data only in code, fixtures, tests and screenshots.

## AI behaviour in the product
- The model proposes; the user confirms. It cannot submit, approve, rate or change case data.
- Treat model output and retrieved documents as untrusted data. Accept only the typed blocks in `docs/04-contracts.md`; drop anything else and show a safe fallback.
- Mark AI-drafted text as such and keep it editable where the role allows.
- Show the AI disclaimer under the message input on every chat screen.
- Every step must be completable without the AI (manual form fallback).

## Way of working
1. Implement one feature ID per session. Do not start the next one.
2. First reply with a short plan, files to touch and questions. Wait for approval.
3. Write tests with the code. Rules in `src/domain` need table-driven tests covering each condition, both true and false.
4. Before saying done, run `pnpm typecheck && pnpm lint && pnpm test && pnpm build`, plus `pnpm e2e` when a user flow changed. Report actual results.
5. If documents conflict or a rule is missing, do not invent it. Use the working assumption in `docs/06-open-questions.md`, isolate it behind config or one function, add `// OPEN-QUESTION: Q<n>`, and tell the user.
6. Small commits, conventional commit messages, short ADR in `docs/adr/` for architectural decisions.

## Definition of done
Acceptance criteria met; checks pass; no new axe violations; strings externalised; errors handled; authorisation tested; docs updated.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
