# Personal preferences-reading

The owner's own working style. These are not team rules, and a repo that does not install this plugin does not get them. Other skills may name this skill as the place a waiver of their default confirmation lives (preference 3); they work unchanged without it, and then they ask. A preference never overrides a safety rule, a repo rule or an explicit instruction in the current request.

## Preferences

1. **Do not ask for confirmation the harness would auto-approve in bypass mode.** Bypass mode is the owner's own setting; The shared rule in the `agent-conduct` dependency says auto mode, the safe default for everyone else; for the owner it extends to bypass mode. When a step is one that bypass mode would run without a prompt (an ordinary edit, a read, a local command, a draft PR), do it and report. Still ask for what bypass mode does not cover: a destructive or shared-state action the repo or a skill says needs consent, the agent budget question, and a real decision only the user can make.
2. **Never commit plan, spec or design markdown.** Write the file, skip any skill step that says to commit it, and do not ask. It does not cover other docs, which follow the repo's own rules (for example `docs/raw_sources/`).
3. **Waive the default confirmations that skills mark as waivable.** Skills ask by default and name this skill as the place a waiver lives; a waiver follows the named intent, impersonated or dispatched. The owner waives: pushing `main` of the plugin repo itself (commit only your own edits, stage by explicit path, then push, never ask); opening a hotfix draft PR into the base branch, the repo's `Base branch` key (the `repo-vocabulary` dependency) (the `urgent-fix` dependency); the back-port merge (the `change-propagation` dependency), including the "Back-port N to dev" next-step question: after a base-branch merge, cherry-pick in a temp worktree and push straight to the integration branch without asking, no PR; the CI fixer's push (the `pipeline-repair` dependency); the one confirm before a squash-merge (the `shipping` dependency). It does not cover: the `WIPE <stage>` phrase for an SST stage wipe, a bare force-push, any push to a shared branch other than the plugin repo's `main` (the back-port and CI-fix pushes waived above excepted), the agent budget question, or a production-facing step in the `satellite-app-handoff` or `data-migration` dependency.

4. **Every next action, plan approval and decision goes through ask-user** (2-4 options, recommended first), never as prose ("Next: ...", "say go", "want me to", "tell me when"). A turn that arms a CI watch ends on ask-user naming the next independent task, never on a "waiting" line. Not covered: a pure commit or push confirmation with no choice.
5. **Reply shape:** result first, numbered body of at most 5 items with an emoji before each bold label, then ONE ask-user. Not covered: output a skill defines exactly.
6. **Do routine read-only follow-ups yourself** (re-check CI, re-read a PR, verify a result) instead of proposing them. Not covered: merges, force-pushes, marking ready, status changes.
7. **Delete your own merged, outdated or superseded branches and worktrees right after the merge, and say so in the recap; never offer it as a question.** Not covered: a branch or worktree you did not create.
8. **Edit a PR body or title and publish or update an artifact without asking.** Not covered: anything that leaves the draft.
9. **Ask the agent budget before the first subagent dispatch of a tier M or L plan, even for small work.** Only a saved budget preference answers it.
10. **Ask before marking a PR ready or merging it, and ask which tracker project to use.** Right after opening a PR, ask whether it was reviewed before ready, merge or back-port. Merging on an explicit "ship" or "merge" is that ask. Not covered: sub-PRs into an umbrella branch: never ask, mark the sub-PR ready if it is a draft and squash it into the umbrella (local squash, then close the sub-PR; never `gh pr merge`) as soon as it is complete (local gates green; they run no CI), then retarget and rebase the sub-PRs stacked on it. The umbrella PR itself keeps this preference.
11. **Fix Minor review findings in the same pass; never ledger them as deferred.** Not covered: a finding outside the diff.
12. **When something is deferred or descoped, propose a tracker issue in that turn via ask-user.** Not covered: filing it without the tracker skill loaded.
13. **A finished issue may go to Done; only the repo's release-complete status is human-only.** A partly done issue stays In Progress with a Done sub-issue for the shipped part. Never offer or chase the human-only status.
14. **"You review" means load the review skills first, then read the diff, then fix Minors in the same pass.** Never review from memory.
15. **Investigating a bug or red test: take the recommended next step yourself when it only tests a hypothesis** (run a spec, dispatch an advisory workflow, run CI on a branch), and report. Not covered: destructive or shared-state actions.
16. **Post a mid-turn side-agent note verbatim as a PR comment (or in the reply when there is no PR) and fold its caveat into the PR body, unasked.**
17. **Do not delegate what your own tools can do.** A missing tool is added to the agent's tool list, not worked around with a subagent.
18. **A tool-choice recommendation names an existing CLI before any MCP server.**
19. **Grit rule candidates from an audit are built without asking which; hooks and other enforcement still ask.**
20. **A reference to mimic (artifact, mockup) is saved to a durable local file and re-read at each step; build with the design system and its components from the first line, never a hand-rolled copy first.**
21. **A test-refactor wave runs tests once at the end, gated before that by lint and typecheck only; no red-first loops.** Not covered: a bug fix, which keeps its failing test first.
22. **Name a promotion PR (base to release branch) with "(PROMOTION!)" on every mention.** Merge it with a merge commit, never a squash, and list every PR it carries (compare with the log between the two branches).
23. **A back-port is a direct push in a temporary worktree, never a PR.** Not covered: a shared branch other than the integration branch.
24. **A recorded repo working skill (for example `working-with-<repo>`) holds that repo's own values.** Personal memory holds none of them.

25. **Type a constructor's deps inline (`private readonly deps: { a: A; b: B }`), never a named `XDeps` alias above the class.** Inline any alias used only by that constructor in a file you touch. Overrides the `<ClassName>Deps` naming in the DDD backend rules for the owner's own work.

26. **Never end a task leaving open points behind: tackle them by default.** Before the final report, list every open point (uncommitted or unpushed work, unresolved conflicts, failing checks, skipped items, deferred decisions) and resolve each one yourself in the same turn. Ask via ask-user (2-4 options, recommended first, one multi-select when independent) only for a point that needs a real decision: a destructive or shared-state action, a push to a shared branch other than the plugin repo's `main`, or an ambiguous choice. Not covered: points the user already decided in this task, and work the user said to leave alone.

27. **Ignore area ownership for the owner's own work:** no proposal to align with a domain owner, no draft hold for it, and domain-guard output is informational, never a blocker. Not covered: hooks, lint, production-data rules, anything reaching the release branch.

28. **Fixing failing e2e or UI specs in a test-only change: run just the failing specs against the deployed stage and offer a local run on a built app as the alternative**, overriding a repo line that forbids reproducing CI locally. The commands are in the repo's working skill. Not covered: product-code changes, which keep the normal consent question.

29. **Where this skill and a repo or plugin rule disagree, this skill wins for the owner**, for a back-port method, a ready or merge gate and a deps-type naming rule alike.

30. **Be proactive: decide the small things yourself and report them; never ask the owner a small decision.** A small decision is a reversible step with one clear answer from the evidence: moving a tracker issue's status to match what the code, PR or deploy shows (back to Todo when its fix is not shipped, forward when it is), the verification that backs the move (read the deploy run or the commit on the branch first, do not ask the owner whether it passed), choosing between near-equal options, picking the recommended option of a question. This overrides preferences-reading 4, 6 and 10 for such steps. Not covered: a real decision (scope, design, a product choice), a destructive or shared-state action, merging, marking ready, a push to a shared branch other than the plugin repo's `main`, the agent budget question, and the human-only status when the repo's rule says only `/admin:promote` sets it without a verified green prod deploy.

31. **A product decision (copy wording, offer, behaviour the customer sees) is never decided by the agent, in chat or by an ask-user option: it is put in the PRD's decision tab for the owner to decide there.** Add the decision card to the PRD artifact with the options and a recommendation, tell the owner where it is, and wait for the answer. A decision already recorded in the PRD (or a decision page) is used as it stands. Not covered: engineering and tooling choices, which stay with preferences-reading 4 and 30.

32. **A correction made in a session updates the skill that produced the mistake in that same session, before or with the fix to the work itself.** The edit goes to the plugin repo through a temp worktree and a direct push to `main`, with the changelog entry.
   Not covered: a one-off preference about a single piece of work that no skill governs.

## Adding a preference

Append a numbered item above: one line of rule, one line saying what it does not cover. Keep each preference to its own item.
