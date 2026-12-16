# Decision sheet layout (from the PRD Regala Roadmap artifact)

Reference page: slug `2da0c55d-4dfb-4e9a-a9d2-722e1cf7c7ac` (claude.ai/artifact/6dnvcnDLTMYQKhJAThdJEw), the «Decisioni» tab. Read it with `read_artifact` (the script and cards sit in the last third) before building or restyling; this file is the checklist, not a copy.

## Page structure
1. `.masthead` > `.in`: eyebrow (12px, uppercase, accent), `h1` (clamp 2rem to 2.75rem), `.subtitle` (muted, 65ch).
2. `nav.doctabs` (sticky, under the safe-area inset): links `Decisioni` (with `#badge-open`, hidden at 0) and `Registro`. A small script shows `#view-dec` or `#view-log` from `location.hash` and sets `aria-current="page"`.
3. `#view-dec`: intro, sub-tabs (`role=tablist`, arrow keys, `Da decidere` and `Decise`, each with a count), `#dstatus` (role status), `#decisions` (the cards), `#dempty`.
4. `#view-log`: the long notes of what was implemented, one paragraph per batch, newest first.

## Tokens
Light: bg `#fbfbfd`, surface `#fff`, fg `#16182b`, muted `#5b6079`, line `#e3e5ee`, accent `#2929dc`, accent-tint `#e6ecfb`, ok `#016f37` on `#e1faee`, open `#a02503` on `#ffe3da`. Dark: bg `#0f1020`, surface `#171931`, fg `#e9ebf5`, muted `#a0a5bf`, line `#2b2e4d`, accent `#8ea2ff`. Fonts Inter and JetBrains Mono; the id and counts in mono. Support `prefers-color-scheme` and `prefers-reduced-motion`.

## Card (`article.dec#dec-<id>`)
- `header`: `.did` (mono id), `.dtitle`, pill `.pill.is-open` or `.pill.is-done`, optional owner line.
- `.dctx`: the context (`why`), the code today (`now`) and, when useful, a numbered list of points (what, fix).
- `form`: one `fieldset` with a radio per option (`label.choice`: title, «consigliata» mark, one line, optional preview), a note `textarea`, then «Salva decisione», «Riapri» (hidden until decided), the saved line and an error line (`role=alert`).
- Build once. On each snapshot update: pill, `Riapri` visibility, saved text, form values (only when the form is not dirty), card visibility by the active sub-tab, the counts and the badge.

## Data
`db.doc("<collection>/<id>").set({choice, note, at})`; reopen with `set({..., reopened: true})`. Decided means a `choice` and `reopened !== true`. Read with `onSnapshot`, show «Caricamento lento» after 10 s, never seed data.
