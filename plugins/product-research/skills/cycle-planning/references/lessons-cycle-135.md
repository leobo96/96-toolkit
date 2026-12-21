# Plan my cycle: what the cycle-135 session taught (workflow, preferences-reading, traps)

Read before the first plan of a session. Source: the plan of cycle 135 (16/12/2026, 54 issues, plan v1 to v16).

## The workflow that worked

1. Fetch every team with cycles (`linear issue mine --team T --cycle active --state unstarted --state started --assignee @me --limit all --json`). One team misses most issues: DEV, PLA, HEL, MAR2, BEL all had cycles.
2. Tests and CI first, product last (owner's priority). Every issue gets its own row, none lumped.
3. Write the plan in the user's language (here Italian), from `assets/plan.template.json`, render with `scripts/render_plan_html.py` (`--lang`, `--theme`, `--issues` for the coverage check), publish only on request or per the artifact rule.
4. Decisions tab: one card per real decision, saved to the page db (`db: true`, publish with `contract: "0.2.110"`). Read the saved answers back (`db_list`, collection `decisions`) before every revision and apply them.
5. A row is "specified" only when it has: cause (read or hypothesis, labelled), file and line, acceptance criterion, run command, PR shape, and an explicit "NON VERIFICATO". A one-line next step is not a spec. Ask "is it fully spec-d?" of yourself before saying so.
6. Product and UI choices become a decision artifact (options, recommendation) linked in the issue; the agent never decides them.
7. Top of the page: a summary of done, superseded and truly remaining work (use the `info` table, short labels; long labels wrap in the narrow column).
8. After publishing, reread the live page in the browser, close the tab.

## Owner preferences-reading this session confirmed

- Plan-only means plan-only: no implementation, no "start Day 1" option, no status or cycle change on Linear. Offer only plan-side next steps.
- Decisions go through ask-user (2-4 options, recommended first); never prose questions. Result first, at most 5 numbered emoji items, then one ask.
- Language of the page and the issue comments: Italian. Use the `linear` CLI, never the MCP.
- Do read-only follow-ups yourself (CI logs, code, Sentry) and update the plan.
- Mark PRs ready or merge only on the owner's word; the plan never merges.
- Edit and republish the artifact without asking; artifacts stay private (the agent cannot share them: say so when a link is posted to Linear).
- Never commit plan or spec markdown. Commit only own edits in 96-toolkit, stage by explicit path.

## Decisions recorded (D1 to D11), so the next plan does not reopen them

D1 approve the three DEV-4018 extractions; D2 PLA-577 to the next cycle; D3 PLA-604 and PLA-645 not this cycle; D4 keep some product issues in the cycle as spec-only, with a decision artifact linked in each issue; D5 fold PLA-668 into DEV-4554; D6 assert results, not colours; D7 HEL-14 this cycle; D8 manual Brookfield correction next cycle; D9 written answer per issue; D10 write all three specs (chat answer wins over the db card that said "drop one"); D11 the check-up modal is intended, the spec closes it.

## Traps and how to avoid them

| Trap | Avoid by |
|---|---|
| Page script syntax error (`.join('\n')` in Python string) | Node `--check` guard in the renderer; keep it |
| Arrow glyph shows "B8" (octal escape) | use `\\25B8` / `\\25BE` in CSS strings |
| `publish_files` 409: another session published meanwhile | read the live artifact, port its changes (D11, db sync came from another session), republish on the live version |
| Another session already did Day 1 (merged PRs, Done issues) | before writing "next step", check Linear status and `gh pr list --search KEY`, then say who did it |
| Stale issue text: Biome replaced by oxlint (#7303), "nobody publishes the event" while #7192 does | compare the issue with `origin/staging` before sizing; mark "superata o in parte fatta" |
| zsh `$R:apps/...` treats `:a` as a modifier and breaks `git show` | write `${R}:path` |
| Chat answer and saved db card disagree (D10) | follow the chat, say so in the plan |
| Saved decision of uncertain provenance (D11 written from the browser) | apply it, flag the provenance |
| Claiming "not repeated" from a short CI window | say the window (here 1-2 days; Pre-promotion runs only on a ready promotion PR) |
| Raising a timeout or retrying until green | cause first; quarantine is `test.fixme` plus a ticket within 24 hours |
| Code review run from a non-git cwd reviews nothing | run it with the PR URL |
| Wrong claim that a title change resets saved answers | answers persist; check before stating |
| Quarantine comment cites the wrong ticket (PLA-437 spec says DEV-4204) | fix the comment in the fix PR |
| Row IDs duplicated in an extra section break the coverage check | put summaries in `info`, not a new section |
| Local e2e or production build without consent | only failing specs on deployed staging; a local built run needs the owner's ok |

## Verification before saying "done"

Render passes the coverage check, the artifact version bumps, the live page reads well in the browser, every "non verificato" is listed in the Unverified block, no repo file or tracker status was changed by the plan.

## Week mode (`--week`), 18/12: decisions Leo took, do not reopen

W1 one day section with sub-groups "✅ Fatte" and "⏳ Da fare" (emoji on "fatto"); W2 days and sub-groups collapsible, "✅ Fatte" folded at load; W3 the still-open closures sit on the Decisions tab as cards (verify and close); W4 a decision that already exists is confirmed from the repo with evidence before it is asked again (PLA-606: Jimmy's vote of 9/12, `.docs/decisions/ui/2026-12-09-tavolo-inbox-zero.md`, `t0912-quarto-numero` A, rule 3 of `LAYOUT-RULES.md`); W5 no issue goes to the next cycle unless Leo says so: all open issues are in the week plan; W6 a decision that starts work today (PLA-598) goes in today's row.
