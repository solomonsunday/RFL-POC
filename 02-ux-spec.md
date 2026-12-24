# UX specification

Desktop-first. App name: **Letter Assistant**.

## Layout
- Top bar: menu toggle, app name, user name and avatar.
- Left rail (collapsible): New chat, Recent chats (active item has accent bar), Provide app feedback at bottom.
- Centre: conversation titled "Reference letter request", message input ("+" and "Message AI"), disclaimer below.
- Right panel (closable, contextual): title, scrolling content, sticky footer actions. Below about 1024px it becomes a full-width drawer.

Disclaimer (final text from Legal): the assistant uses AI and can make mistakes; the user is responsible for what they enter and use; do not enter client, personal or confidential data.

Visual style: white and light grey, dark slate primary buttons, thin borders, rounded cards, deep red accent for active tab and selection.

## Assistant message parts
Text; optional profile card (name, job title, rank, location, business area, status chip, "open in panel" row); action bar (copy, thumbs up, thumbs down, share, regenerate); "Sources (n)"; suggestion chips (quick replies). User messages are right-aligned grey bubbles.

## S1 Role information
Assistant says role data was pre-filled and offers to explain fields. Panel "Role information, all fields are mandatory":
- Current job title (select, amend if needed)
- Current business title (text, example "Product Delivery Lead")
- Show business area or business division (radio)
- Did your working percentage change during this role? (yes/no)

Footer: **Submit information**, **Save as a draft**. Chips: "Help me choose a title", "What's a business title?", "What does working percentage mean?"

## S2 Activity suggestions
Inline card: "I've already found activities that may match your role". Scrollable checklist of suggested activities for the job title. Buttons **Add my own activity**, **Use selected activities**.
Required from the form rules: activities are an ordered, editable list (drag to reorder, with a keyboard alternative), and prompt users to write out internal acronyms.

## S3 Review drafted responsibilities
Profile card with "Drafted for review". Panel: "Personal information paragraph" (read-only, from HR data) and "Job activities" (bulleted). Footer **Approve**, **Make changes**. Chips "Looks good", "Edit responsibilities", "Add something". Tell the user these will be shared with the line manager.

## S4 Performance assessment (line manager only)
The signed-in user is the line manager; the employee is the subject. The employee never sees rating controls.

Chat: "Start assessment", profile card, "Assessment overview".
Panel tabs: Job performance (1 of 3), Leadership (2 of 3), Behavior (3 of 3); completed tabs show a tick. Each tab is an accordion of areas with a status chip: Not started, In progress, Needs review, Completed. Expanded area: rating radios.
Below: "Overall assessment of performance" (read-only, four steps) and yearly history cards (year, Objectives rating, Behaviors rating). Footer **Back**, **Next** (disabled until the tab is complete).

Conversation per area: the manager picks a rating; assistant asks what it should emphasise (suggestion chips plus "Add my own context"); assistant offers the matching approved wording options, recommending one and saying why; chips "Add context", "Adjust emphasis", "Looks good". Added context only changes which option is recommended. The panel then shows rating, emphasis and approval, and the status becomes Completed.

## S5 Draft letter review
Assistant says the draft is ready. Card "Interim Reference Letter, Draft ready for review". Panel shows the PDF with a watermark. Footer **Approve reference letter**, **Review later**. The user can arrange a meeting with the line manager first. Chips "Everything looks right", "What happens after approval?", "How was this draft created?"

## Not designed yet (ask UX)
Landing/empty state, request initiation in the app, manager inbox, previous roles, issue raised to HR, download and delivery, expired or locked case, errors, AI unavailable, mobile, non-English UI.
