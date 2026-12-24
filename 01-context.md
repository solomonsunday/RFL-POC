# Product context

## Goal
Produce reference letters for employment in Switzerland (CH) and Germany (DE): faster, consistent, auditable, with HR involved only for exceptions. "Bank" means the employer. "AcquiredCo" means an acquired bank whose former staff are also covered.

## Actors
| Actor | Short | Does |
|---|---|---|
| Employee | EE | Requests letter, confirms role and activities, reviews draft, downloads |
| Evaluating line manager | ELM | Confirms activities, assesses, reviews draft, signs or hands over |
| HR reference letter team | HR | Creates on behalf, resolves issues, handles legal and exception cases (CaseHub) |
| Automation | SYS | Triggers final letters, pre-fills, generates, reminds, archives |

## Letter attributes
- Type: interim, final
- Generation method: standard creation, conversion, consolidation, translation, prolongation (conversion and consolidation are for final letters)
- Language: English, German; French and Italian only when country is CH

## Eligibility
- Self-service is for active Bank employees located in CH or DE.
- Blocked: external staff, contractors, agency/temp, migration, interns, trainees, assignees (employee class).
- HR may open a request on a person's behalf in exception cases.
- Eligibility is enforced by CaseHub and the BFF; the UI only explains the result.

## End-to-end process
1. **Initiate**: EE requests interim; SYS triggers final (exit); HR creates either. Bulk is possible.
2. **Conversion check** (final): if no role change since an interim, convert it instead of creating anew.
3. **Pre-fill and validate**: pre-fill agent retrieves employment history. On failure it retries daily and/or HR validates manually.
4. **HR checks** where needed: AcquiredCo not transferred, company change, missing data, prolonged absences, disability retirement, demotion in period, early junior talent exit.
5. **Job responsibilities**: provided by EE or ELM (HR in the AcquiredCo case). Due date appears to be 5 business days. Reminders. The ELM reviews what the EE provided. Either party can raise an issue to HR.
6. **Assessment**: only the ELM rates performance, leadership (if a leadership role) and behaviour. Wording is picked from the approved set for each rating.
7. **HR draft review** before release when: DE and legally agreed wording is required, or involuntary termination or unsatisfactory overall rating; CH with a line manager advisor case and involuntary termination or unsatisfactory rating.
8. **Draft review**: ELM reviews, then EE (skipped when EE is inactive, outside HR systems, or AcquiredCo not transferred). Timeouts of one month apply. EE may discuss with the ELM before approving.
9. **Signatures**: determine authorised signatories and obtain scanned signatures (ELM and ELM's manager, or HR determines them).
10. **Generate and dispatch**: interim is released immediately; final is released 7 days before termination date (or assessment end date for education programmes). Manual dispatch or hand-over outside the system where needed.
11. **Changes after generation**: termination date change regenerates and notifies; termination withdrawal cancels the final letter (an interim may be wanted); reason change updates it.
12. **Close**: download confirmation (or auto-close after one month), archive to document system (manual on failure), update repository.

## Case states for the UI
`draft, validating, awaiting_activities, activities_review, awaiting_assessment, hr_review, manager_draft_review, employee_draft_review, awaiting_signatures, generating, ready, delivered, closed, cancelled, exception`

These names are a proposal. Map them to CaseHub states in one adapter.
