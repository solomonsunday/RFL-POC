# Open questions and working assumptions

## Decided (22 Dec 2026)
- Build the chat assistant only; it helps users use acceptable wording.
- The line manager rates performance.
- Wording is picked from the defined set and rules wherever they apply.

## Still open

"Blocks" shows the first feature that cannot be finished without an answer.

| # | Question | Working assumption | Owner | Blocks |
|---|---|---|---|---|
| Q2 | Please supply the wording catalogue and blocked terms, in which languages, and who versions them? | Fictitious samples | HR, Legal | F08A, F10 |
| Q19 | May the employee see ratings before the draft letter? | No | HR | F09 |
| Q4 | Can we get the missing process tabs and the uncaptured part of the draft-review flow? | Follow docs/01 | Process owner | F08, F09 |
| Q5 | Formula for the overall rating, and is "Quality and quantity of work" ever assessed directly? (screens list it as an area) | Server calculates, read-only | HR | F09 |
| Q6 | Screens use one four-step scale everywhere; form rules use three scales | Follow form rules | UX, HR | F09 |
| Q7 | "Specialist knowledge and skills" is missing from the screens; second leadership area is labelled without "(additional)" | Include and label per form rules | UX | F09 |
| Q8 | Role panel offers area or division to all; form rules limit division to DE Programme Alpha | Follow form rules | UX, HR | F07 |
| Q9 | Panel titles do not match content ("Final Reference Letter PDF" on role info and interim draft; "Performance assessment" on activities) | Title follows content | UX | F01 |
| Q10 | How is the app opened: CaseHub portal link, embedded, or standalone? | Standalone with deep links | Architect | F02, F05 |
| Q11 | SSO protocol, and CaseHub and AI gateway API specs? | OIDC; contracts in docs/04 | Integration | F02, F06 |
| Q12 | Is there a corporate design system, fonts and brand assets? | MUI theme with neutral tokens | UX | F01 |
| Q13 | Is chat history stored, where, how long, and what does "share" do? | Stored server-side per case; hide share | Compliance | F06 |
| Q14 | Who produces the preview PDF? | CaseHub; app only displays | Architect | F11 |
| Q15 | EU AI Act classification, works council and data protection review needed? | Design for human oversight, transparency, audit | Legal, Compliance | Release |
| Q16 | Which single use case is the "happy path" for release v2? | The MVP slice in docs/05 | Product | F05 |
| Q17 | Is the job responsibility due date 5 business days? | Display server due date | Process owner | F13 |
| Q18 | Remaining rows of the scenario table (cut off) and the split of Certificate X and Y fields? | Not needed for MVP | HR | later |
