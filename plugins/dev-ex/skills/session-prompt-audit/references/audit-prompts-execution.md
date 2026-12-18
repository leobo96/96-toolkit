# Audit prompts execution

Command mechanics behind the `session-prompt-audit` policy. `SKILL.md` carries the guard rails and ranking criteria; this file carries the exact shell invocations.

## Step 1 — Run the audit

```bash
python3 scripts/audit-prompts.py [projects-dir]
```

Pass `~/.claude/projects/<cwd-slug>` to audit a repo; the default slug comes from the shell's cwd. It scans `~/.claude/projects/<cwd-slug>/*.jsonl` and prints the report; run it in the background, it takes about 2 minutes on 200 sessions.

## Step 2 — Build the HTML report (the deliverable)

Create one HTML report page (artifact) from the script output: KPIs, the accepted-rows table with rates, manual approvals with a reading per pattern, hook messages by sessions, interrupts by preceding tool, the user corrections, and the proposals (A, B, C…) each marked recommended or optional. Mark anything touching prod, tokens or writes as never allowlisted, and leave tokens and secrets out of the page. Give the link and stop: no question about which edits to apply, no edits.

## Step 4 — Apply approved edits (only on a later, separate request)

Run this step only when the user, in a new request, names the proposals to apply. Edits: playbook and agent text of the `router` and `agent-conduct` dependencies, user-level allowlist and env in `~/.claude/settings.json`, never the repo's `.claude/settings.json`. Edits to the 96-toolkit plugin repo go through a PR: branch off the base branch (a temp worktree, never the dirty primary checkout), commit explicit paths, push the branch, open a PR, never push directly to the base. The user-level `~/.claude/settings.json` is not in the repo, so it is edited in place.

## Ranking criteria

- **Accepted rows:** a recommended label accepted every time with 3+ asks is a silent-default candidate. Typed "Other" answers count as misses, so check the misses before calling a rate low.
- **Manual approvals:** `cd <path> && …`, variable-prefixed scripts and `gh` verbs mean a compound command defeated an allow rule. Fix the command form first; add an allowlist rule only for read-only patterns.
- **Hook messages, by sessions:** a hook that asks (`permissionDecision: ask`) is a user prompt; one that denies is a wasted turn. Test a suspected false positive by piping sample commands into the hook script before changing it.
- **Short replies and interrupts:** "go", "ship", "check" mean a follow-up the agent could take on its own. An interrupt right after a tool is usually a rejected prompt.

## Limits

- Counts are per label or per session; raw line counts are inflated by resumed sessions.
- Never allowlist writes (for example `save_issue`) or interpreters just because they are frequent.
