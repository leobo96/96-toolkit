# The product-owner interview

## Question rules

- **At most 12, about 10 minutes.** For each, write first what changes in
  the recommendation with each answer. No change: cut it.
- **Evidence first.** `context` states what is already known, with its
  grade. Never ask what a source can answer.
- **One idea per question.** No compound questions, no leading wording,
  no preselected option.
- **Ask about behaviour and constraints**, not "would users like it?":
  "when did a customer last need this, and what did they do instead?"
- **Order:** outcome, problem, who, scope and trade-offs, constraints,
  success, then one free text field.
- **`multi` unless the options truly exclude each other.** A single choice
  between compatible answers forces a false decision.
- **One scope per page:** the feature at hand. How requests are handled
  across the whole product is another conversation.
- A question about something visible carries its screenshot (`image`).
- Every closed question has a way out ("I don't know") and an optional note.

## Page

`interview-page.html` is a generic page. Copy it, replace only the JSON in
`<script id="config">`, and publish it through the `artifact-publishing` dependency.

```json
{
  "title": "...",
  "lead": "why this exists and what the answers decide",
  "lang": "it",
  "strings": { "save": "...", "saved": "...", "offline": "...", "copy": "...", "note": "...", "name": "...", "known": "...", "answered": "..." },
  "sources": [{ "label": "...", "url": "https://..." }],
  "questions": [
    { "id": "outcome", "group": "...", "type": "single", "label": "...", "context": "...", "options": ["..."] }
  ]
}
```

`image` (optional) is the relative path of a screenshot published beside the
page, with `imageAlt`.

`type`: `single`, `multi` (optional `max`) or `text`. `id` is a short slug,
unique, never reused with a different meaning after publish. The title of
the page goes in `<title>` too. In the JSON write every `<` as `\u003c`.

Capabilities the page needs: `user` (to key each person's row) and `db`
with these rules, so each respondent writes only their own answers:

```json
{ "db": { "rules": [
    { "path": "answers", "read": "view", "write": "owner" },
    { "path": "answers/{self}", "write": "interact" }
  ] },
  "user": {} }
```

Read the answers from the `answers` collection. Several respondents: report
where they disagree, do not average them.
