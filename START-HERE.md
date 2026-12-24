# Reference Letter Assistant: analysis, approach and how to use this kit

Prepared 22 December 2026 from the 45 images in the RF-Letter folder (architecture sheet, process map, UX screens, ServiceNow form mock-ups).

## 1. What the project is

An AI-assisted service that produces employment reference letters (interim and final) for Switzerland and Germany. Standard cases run straight through; HR handles only exceptions.

| Layer (target architecture) | What it does | Who builds it |
|---|---|---|
| Experience: SmartAssist (chat + side panel) | Guides employee and line manager, shows draft | **Frontend (you)** |
| Workflow: HR ServiceNow | Cases, business rules, approvals, routing, exceptions | ServiceNow team |
| AI agents: Backfill, Employment History (pre-fill), SmartAssist, Converter | Data extraction, pre-fill, guidance, consolidation | AI / backend team |
| Integrations: HR master data, performance system, DMS, signatories, signatures, AI gateway | Source data | Integration team |
| Documents: templates, generation, delivery, archive | Produces and stores the letter | ServiceNow team |

Roadmap in the architecture sheet: Q4 2026 requirements and infrastructure; Q1 2027 development, SIT and UAT; Q2 2027 final release, production and v2 (one happy-path use case).

## 2. Recommended approach

**Scope reading (confirm this first).** You build the Reference Letter Assistant only. The request form and HR workspace mock-ups sit in a folder called "Record-Producer-Mock-Up", and Record Producer is a ServiceNow form type. So this kit treats them as ServiceNow screens whose fields and rules your app must understand, not rebuild. If you must build them in React too, add feature F16.

1. **Next.js (App Router) + TypeScript**, not a plain React SPA. The deciding reason is the backend-for-frontend (BFF): route handlers keep ServiceNow and AI gateway credentials off the browser, hold the session, enforce authorisation and relay AI streaming. If your bank only permits static SPAs, use Vite + React with a separate BFF; the rest of the kit still applies.
2. **ServiceNow is the system of record.** The app reads and writes case and task data through the BFF. It never becomes a second source of truth. The process map notes already agree that assistant tasks are replicated in ServiceNow.
3. **Contract first, mock first.** Define Zod schemas and mock the APIs so frontend work does not wait for ServiceNow or the agents.
4. **AI assists, people decide.** The model returns typed data that the app renders with its own components. Nothing is saved or submitted without an explicit user action.
5. **Rules as pure, tested code.** Field visibility and validation live in one framework-free module, not inside components.
6. **Thin vertical slice first.** Employee-initiated, interim, standard creation, Switzerland, English, end to end. Then widen.

### Stack (latest versions on the npm registry on 22 Dec 2026)

| Concern | Choice |
|---|---|
| Framework | Next.js 16.5, React 19.3, Node 22 |
| Language | TypeScript **6.0.x**, strict. Not 7.x yet: typescript-eslint currently requires <6.1 |
| State | Redux Toolkit 2.16 (RTK Query for server data), react-redux 9.3 |
| UI | Material UI 9.6 (components, theme), Tailwind 4.3 (layout only) |
| Forms and validation | React Hook Form 7, Zod 4 |
| i18n | next-intl 4 |
| Testing | Vitest, React Testing Library, MSW, Playwright, axe |

Check these against your internal package mirror and approved-software list before pinning. Hosting is assumed to be the bank's Azure environment, as the roadmap mentions an Azure subscription.

## 3. Development process, start to finish

| Phase | Target | Features | Exit test |
|---|---|---|---|
| 0. Align | now to early Jan | Answer the blocking questions, get contracts | Scope and owners agreed |
| 1. Foundations | Jan | F00 to F04 | App shell runs on mocks, rules tested |
| 2. Happy path | Jan to Feb | F05 to F08 | Employee submits role and activities |
| 3. Assessment and letter | Feb to Mar | F09 to F12 | Manager assesses, both review, letter downloads |
| 4. Harden | Mar | F13 to F15, SIT, UAT | Security, accessibility and UAT sign-off |
| 5. Release | Q2 | Pilot behind a feature flag, then widen | Production ready |

The months inside Q1 are my proposed split, not from your documents. Details and acceptance criteria are in `docs/05-features.md`.

## 4. Raise these before coding

The full list is in `docs/06-open-questions.md`. The ones that can change the design:

1. **Who is the user on the assessment screens?** The process map gives the assessment to the line manager, but the screens show the employee (signed in) choosing her own ratings.
2. **Free AI text or approved wording?** ServiceNow picks a "variant in accordance with reference letter wordings"; the screens show the AI writing new sentences.
3. **Missing process pages.** The process map has tabs for SmartAssist job responsibilities, SmartAssist assessment, conversion, translation, consolidation, signatories and reminders. None of them are in the folder, and part of the main map around draft review is not captured. Ask for the Visio file.
4. **Screens and form rules disagree** on rating scales, a missing "Specialist knowledge" area, and whether "Quality and quantity of work" is calculated or assessed.
5. **EU AI Act.** AI used in performance evaluation falls in the high-risk category, and those obligations are due to apply from 2 December 2027 ([Orrick summary](https://www.orrick.com/zh-CN/Insights/2026/07/EU-AI-Act-Update-Digital-Omnibus-Finalizes-8-Compliance-Changes)). Ask Legal/Compliance early whether this assistant is in scope. I am not giving a legal opinion.

## 5. How to use the kit with an AI coding tool

1. Confirm your bank allows this material in the AI tool you will use. I replaced company and person names and left out internal URLs, emails and department codes, but the business rules are still internal information.
2. Copy `AGENTS.md` and `docs/` into the root of an empty repository. For Claude Code, add a `CLAUDE.md` containing the line `@AGENTS.md`.
3. Run one feature per session, using the prompt in `docs/05-features.md`.
4. Review the plan before code, then the diff and tests. A human reviews every merge.
5. When a question is answered, update the docs first, then the code.

**Accuracy note.** Everything was transcribed from photographs of screens. Verify `docs/03-domain-rules.md` against the source documents before UAT, especially the visibility conditions.
