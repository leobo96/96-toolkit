# Adopt Skills Library — Execution Details

Detailed step mechanics and pitfall notes for `library-skills-adopting`.

## Step 4b — Value Judgment Criteria (expanded)

Score each gap row *for this target repo specifically* — not generically useful, but useful *here*. Record the verdict per gap row before any rule or skill is proposed. This step is a gate: no rule or skill is created without a recorded value judgment.

| Criterion | Question | Pass? |
|---|---|---|
| Already covered? | Does an existing target skill or rule already provide the same trigger + iron law + gate? | yes → skip |
| Behavioral vs dispatchable? | Is it "how work is done" (iron law / gate function)? If yes → rule, not skill. | yes → rule |
| Product-specific? | Does it name a vendor/tool not in the target's vocabulary? If yes → generalize or reject. | no → proceed |
| Needs dispatchable I/O? | Does it genuinely need its own inputs/outputs/preconditions/eval — something the orchestrator would dispatch? | yes → skill |
| Adds net value? | Does it duplicate a stand-in, restate an existing rule, or stay too abstract to dispatch? | yes → propose |

**Verdict per gap row:** `skip` / `rule` / `skill` / `reject`. Record each verdict with a one-line reason before proceeding to Step 5.

Reject skills that:
- Duplicate an existing stand-in or restate an existing rule
- Name a vendor/tool not in the target's vocabulary (unless generalized)
- Are too abstract to dispatch (e.g. shared language, design philosophy)
- Have no clear trigger, iron law, or gate

## Pitfalls

- **Truncated SKILL.md bodies:** Raw GitHub fetch returns head+tail windows. Page through with `read_file` (offset/limit) before gap-analysis decisions — a truncated body hides iron laws and red flags.
- **Blocked fetches (403/429/WAF/bot wall):** Retry on `master` branch, then fall back to `web_search` for a mirror or GitHub blob page. If still blocked, hand the URL to `blocked-page-recovery` before declaring the skill unavailable.
- **Worktree copies:** `.claude/worktrees/<name>/` contains duplicate skill files. Do not count them as separate skills — grep results under worktree paths are echoes of real files.
- **Not all libraries expose `skills/`:** Some ship a single skill source file plus `agents/`, `reference/` and `scripts/`. Probe the repo root first; don't assume `skills/<name>/SKILL.md`.
- **96-toolkit frontmatter:** description must start with `Use when ` (unquoted); every SKILL.md must stay under 9.5 KB; references/ paths must point at existing files. Read an existing SKILL.md before writing a new one.
- **Frontmatter YAML:** The `description` line must not contain `: ` unquoted — breaks YAML parsing. Reword instead of quoting.

## Global confirmation (ask once)

Before any edit lands, show the plan/diff and ask: "Apply rules, create skills, and commit/push? (yes/no)". A single `yes` authorizes rules, skills, and commit/push; `no` stops before any edit. This is the only user confirmation in the run.
