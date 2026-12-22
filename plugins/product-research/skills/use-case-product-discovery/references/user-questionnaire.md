# The user questionnaire

Only the gaps that users can answer. Practice from R. Fitzpatrick, *The Mom
Test*, and E. Hall, *Just Enough Research*.

## Before writing

For each question, write what changes in the decision with each answer. No
change: cut it, and keep that line with the gap list. Then set who it is for, how many answers are enough and the
closing date.

## Question rules

- **About 5 minutes, at most 10 questions.**
- **Screen first:** one question that shows whether the person has done the
  task, so only they answer the rest.
- **Past behaviour, not opinions about the future:** "when did you last do
  this, and what did you do then?", not "would you use it?".
- **Open before closed:** ask what was hard before offering a list.
- **One idea per question,** no leading wording, no preselected option.
- Do not show your findings to users: it steers the answers. Leave `context`
  and `sources` empty on a page they will see.
- `multi` unless the options truly exclude each other.
- A question about something visible carries its screenshot (`image`).
- Every closed question has a way out ("I don't know") and an optional note.

## Data

Say what the answers are used for. Collect no personal data the decision
does not need.

## Pilot

Ask the person to try it on one or two people before sharing it widely. A
question they read differently than meant is rewritten under a new `id`, and
their answers are left out of the results.

## Who answers sets the grade

`roles` is always filled, with at least a customer and a team role. A
customer's own answer is E2; a team member answering about customers, or an
answer with no role, is E1. Report the groups apart, and where they
disagree; do not average them. When the team answers, word the questions
about the last customer they helped with the task.

## Page

`questionnaire-page.html` is a generic page. Copy it, replace only the JSON
in `<script id="config">` and the `<title>` element, and publish it through
the `artifact-publishing` dependency, declaring the capabilities below. The page is private until the person shares it, and someone
outside the organization may not be able to open it: say so.

```json
{
  "title": "...",
  "lead": "why this exists, how long it takes, what the answers are used for",
  "lang": "it",
  "strings": { "save": "...", "saved": "...", "offline": "...", "copy": "...", "note": "...", "name": "...", "role": "...", "known": "...", "answered": "..." },
  "roles": ["customer", "..."],
  "sources": [],
  "askName": false,
  "questions": [
    { "id": "screen", "group": "...", "type": "single", "label": "...", "options": ["..."] }
  ]
}
```

`image` (optional) is a screenshot as a `data:image/` URI, with `imageAlt`.
Set `askName` only when the decision needs to know who answered. `type`: `single`, `multi` (optional `max`) or `text`.
`id` is a short slug, unique, never reused with a different meaning after
publish. In the JSON write
every `<` as `\u003c`.

Capabilities the page needs: `user` (to key each person's row) and `db`
with these rules, so each respondent writes only their own answers:

```json
{ "db": { "rules": [
    { "path": "answers", "read": "owner", "write": "owner" },
    { "path": "answers/{self}", "read": "interact", "write": "interact" }
  ] },
  "user": {} }
```

Read the answers from the `answers` collection. Where the page has no
database it saves nothing: respondents send the text of the copy button, and
those pasted answers are accepted as input.
