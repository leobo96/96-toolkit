---
name: dev-server-starting
description: "Use when starting dev servers or Storybook for a worktree: env files, preflight checks, ports and readiness."
allowed-tools: ''
user-invocable: false
capabilities:
  inputs:
  outputs:
    - name: result
      type: string
      description: Result of the skill execution
  preconditions:
    - skill: repo-vocabulary
      reason: Requires repo-vocabulary dependency port
  effects:
    - asks_user: false
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60
---


# Dev servers for this worktree

Asked to do the whole job (not loaded only for its rules): run `../../workflows/use-case-dev-servers.yml` (from this skill's folder) in `depends_on` order; a step naming this skill means these rules.

Keys: `Dev servers` (one command per server, with its ready and failure log patterns), `Local env files` (gitignored files a worktree needs, copied from the primary checkout), `Dev server preflight` (extra repo checks, optional), `Install command`. One undefined: the `repo-vocabulary` dependency.

"Start dev servers" means ALL servers in `Dev servers`, run from the worktree the session works in. Absolute paths: see `references/dev-servers-execution.md`. Never echo a secret value; check files by existence, never `cat` them.

## 1. Env files: copy what is missing, never overwrite
For each file in `Local env files`: present in `$W` means keep it (`cp -n`), since the worktree copy is often newer than the primary's. Missing in both: report `❌ <file> missing in primary` and stop.

## 2. Preflight
Run the checks `Dev server preflight` names (a repo may require env values pointing at the right stage, or a local database migration before any server starts; never migrate or copy a database under a running server).
- `$W/node_modules` missing: run the install command.
- A singleton process (for example a stage-bound dev tool) already running in any worktree: report its path and stop; two of them on one stage fight.
- A port busy: report the PID's cwd (`lsof -p <pid> | grep cwd`). Same worktree: reuse. Another worktree: ask before killing.

## 3. Start every server
Run each in the background from `$W`, leading with `pwd`. Then wait with ONE blocking loop per server on its output file (no repeated polls): its ready pattern means up, its failure pattern means stop and show the tail. A tool that never exits is watched, not waited on, and killed by PID.

## Before any browser or e2e check on a local app
Start the servers through this skill, never a bare web command: the repo's `Dev servers` and `Dev server preflight` exist because the web app alone renders a broken page (a backend that answers text instead of JSON, an auth database missing a table) and the browser shows a JSON parse error such as `Unexpected token ... is not valid JSON`. That error means the preflight was skipped: read the repo's failure signatures, fix the stack, and do not retry sign-in or drive the page until a backend health call returns JSON. A password is never typed by the agent: the person signs in, or the check waits.

## 4. Report
One line per file checked or copied, one per server with its URL and worktree, then how to sign in if the repo says so. Servers stay up until the user says stop; kill them and their children before the worktree is removed or the session ends.

## Also covers
- **Storybook for the current worktree:** When asked to start or show Storybook: read `references/storybook.md`.