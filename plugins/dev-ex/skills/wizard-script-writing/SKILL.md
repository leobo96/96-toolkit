---
name: wizard-script-writing
description: "Use when writing an interactive bash script that walks a human through steps only they can perform, capturing each value."
user-invocable: false
capabilities:
  inputs:
    - name: procedure
      type: string
      required: true
      description: The manual procedure to turn into an interactive wizard.
  outputs:
    - name: result
      type: string
      description: Result of the skill execution
  preconditions:
  effects:
    - asks_user: true
      writes_outside: false
  eval:
    pass_criteria:
      - Skill produces expected output format
      - All preconditions are met before execution
    timeout: 120
---

# Wizard

Asked to do the whole job (not loaded only for its rules): run `../../workflows/use-case-wizard.yml` (from this skill's folder) in `depends_on` order; a step naming this skill means these rules.

Generate an interactive bash wizard that walks a human through steps only they can perform: provisioning infrastructure, setting up credentials or CI secrets, walking an unfamiliar third-party dashboard, or running a one-off migration or cutover. Don't invoke this for steps the agent can perform itself.

A wizard opens each URL, says exactly what to click and copy, captures the values, writes them where they belong (`.env`, GitHub secrets), confirms at every stage, and shows how many stages are left.

## Process

1. **Scope the procedure.** Work out every manual step the human must take and every value captured along the way. Read the repo first (`.env`, `.env.example`, `README`, docker-compose, framework config, `.github/workflows/*`); never ask cold.
2. **Map each stage's journey.** Write the precise path a human follows: which URL to open, what to do there, where a value is shown, which variable it fills. Where the exact UI or command isn't known, say so and ask - never invent steps.
3. **Author the wizard.** Use stage-by-stage progress, confirmation gates, hidden secret entry, idempotent `.env` upserts, and a closing summary. Write a few small helpers inline at the top of the script, then the stages, in dependency order. Set `TOTAL_STAGES`. Each stage clears the screen - keep one focused task per stage.
4. **Verify and hand off.** Run `bash -n`; statically trace that every value is captured and lands where intended, and every `set_secret` name matches a `secrets.*` reference in CI. Don't run it end-to-end yourself (it opens browsers and blocks on human input). Tell the user how to run it; commit only if it should be a repeatable setup path.

The wizard is ephemeral by default: built for one run, saved to a scratch or `scripts/` path, deleted when the job's done.
