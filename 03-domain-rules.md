# Domain rules (transcribed from form mock-ups; verify against source)

These rules are owned by CaseHub. The app mirrors the ones it needs for display and input; the server stays authoritative.

## Reference lists
- Reason (depends on country and type), includes: Employee request, Change of role, Change of line manager, Notice Bank, Notice EE, Company change, Retirement due to disability, Transition support (four variants), Programme Alpha, End of Programme Alpha, Programme Bravo, End of Programme Bravo, End of internship. Get the full list from CaseHub.
- `EDU_REASONS`: Programme Cedar, Apprenticeship Delta (two tracks) and Apprenticeship Echo (five tracks), each with its "End of" value.
- Employee type: Employee, Partner School student, Working student (Werkstudent), Working student (studentische Aushilfe)
- Field of study: Field of study 1, Field of study 2
- Leadership role type: Team Lead, Deputy Team Lead, Branch Manager, Deputy Branch Manager, others
- Early termination type: Employee notice, Employee-initiated mutual agreement, Employer-initiated mutual agreement, Programme completion with permanent employment. End of Programme Bravo allows the 1st and 4th; End of Programme Cedar the 1st; others the 1st to 3rd.

## Request fields (context for the app)
| Field | Rule |
|---|---|
| For yourself? | If no: pick the subject person; HR view shows extra fields |
| Interim acknowledgement checkbox | Self-request and (termination date set or open resignation request) |
| Country | CH or DE |
| Generation method | Defaults to standard for self; conversion and consolidation only for final |
| Assessment end date | Shown for interim; or final with empty termination date, education reason, previous CH/DE employment, or AcquiredCo not transferred |
| Who provides job responsibilities | Employee, ELM; HR only if AcquiredCo not transferred. Hidden for `EDU_REASONS`. Employee not allowed without system access |
| Evaluating line manager | Shown when provider is not HR. Defaults to current; must be active; warn if top executive |
| Leadership role | Yes/no, since last interim or joining; type shown if yes |
| Employee type | DE and final |
| Field of study | Partner School student |
| Legally agreed wording | DE only; attachment required when ticked |
| Manual adjustment | Subject or their manager is a top executive |
| Separation programme | Transition support reasons |
| Programme certificate | End of Programme Bravo |
| Area of specialisation | Programme Bravo, End of Programme Bravo |
| Certificate X, Certificate Y | Programme Cedar reasons; apprenticeship reasons (confirm exact split) |
| Title of practical assessment | Apprenticeship Echo reasons |
| Company change fields | Reason is Company change (international transfer flag, department or legal employer after change, country after change, role continuation) |

## Interim assessment end date validation
- Must be the last day of a month. It is the letter's issue date.
- Not on or before the last interim letter's assessment end date (standard creation).
- Not more than 9 months in the past.
- Not more than 2 months in the future.
- For final letters it must equal the termination date.
Use date-only values (`YYYY-MM-DD`), never timezone-dependent `Date` maths.

## Role block (most recent role and each previous role)
Hidden for `EDU_REASONS`.
- Job title, date from, date to, business area
- Business division: DE and reason Programme Alpha or End of Programme Alpha
- CH only: hourly paid; FTE changed? If yes lowest and highest FTE, else single FTE
- Comments (when "additional comments required")
- Job responsibilities: ordered list

## Assessment areas
Scales: **A** = Excellent, Good, Average, Unsatisfactory. **B** = Excellent, Good, Average, Cannot be assessed. **C** = Good, Not applicable.
Each area also has a wording **variant** taken from the approved wording catalogue.

## Wording rules
1. Catalogue lookup key: area + rating + language. The user picks one variant; text is not editable in the app.
2. If there is no entry, block completion of the area and offer "raise to HR". Do not generate a substitute.
3. Job activities and other permitted free text: check for restricted data, unexplained acronyms and terms on the HR blocked list; suggest a clearer phrase; the user accepts or edits.
4. The catalogue and blocked list are data owned by HR, versioned and served by the BFF. Use clearly fictitious sample sentences until HR supplies them.

| Group | Area | Scale | Hidden when |
|---|---|---|---|
| Performance | Work behaviour (general) | A | |
| Performance | Work behaviour (additional) | B | End of internship |
| Performance | Manner of working | A | |
| Performance | Specialist knowledge and skills (+ areas of expertise text) | A | End of internship |
| Performance | Special language skills | C | End of internship |
| Performance | Sales knowledge and skills | B | End of internship or `EDU_REASONS` |
| Performance | Innovation | B | End of internship or `EDU_REASONS` |
| Performance | Risk behaviour | B | End of internship or `EDU_REASONS` |
| Leadership | Leadership behaviour (general) | A | End of internship or no leadership role |
| Leadership | Leadership behaviour (additional) | B | End of internship or no leadership role |
| Behaviour | Interpersonal skills | A | End of internship |
| Behaviour | Behaviour towards others | A | |
| Summary | Quality and quantity of work | A | calculated, read-only |

The summary is calculated from performance and leadership ratings; behaviour is excluded. **The formula is not documented (Q5).** Display the server value only. Editing shows: "This overall rating is calculated automatically. To change it, update the individual assessment areas."

## Other HR-only content (CaseHub)
Promotions and demotions, prolonged absences, adjusted assessment paragraphs, introductory and closing paragraph overrides, legal employer, header and footer (some department codes are special cases; keep these server-side).

## Data restriction shown to users
No client identifying data, and no sensitive personal data (ethnic origin, political opinions, beliefs, union membership, health, sexual orientation, genetic or biometric data, criminal offences) in free text or uploads.
