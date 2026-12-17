# Policy and mechanism

Policy is what a skill says. Mechanism is what makes it happen anyway.

Most agent toolkits are policy all the way down: rules in prose, hoping the model reads them at the right moment. 96 Toolkit splits the two. Skills carry policy — judgement, checklists, brief and report contracts. Hooks, lint rules and gates carry mechanism — the parts that must not depend on being remembered.

## The split

- **Policy** lives in `SKILL.md` files: when to use a skill, what brief it takes, what report it returns, what it must never do.
- **Mechanism** lives in the `guard` plugin: session, pre-tool and stop hooks, workflow guards, and Biome GritQL lint plugins. Guard blocks the mistakes that are expensive to undo — blanket git adds, force-pushes, worktree deletes, lint suppressions without a reason — and has no skills because it is not advice.
- **Routing** decides which policy applies: the entry shell sizes a request, resolves capability aliases through the registry, and dispatches to a role with a brief.

## Brief in, report out

Every agent exchange is a brief and a report. The brief names the task, the acceptance criteria and the context; the report states status, outcome, changed files, checks run, and what remains unverified. The contract holds when an agent impersonates another role, and a missing brief field blocks dispatch instead of being guessed. Predictability is the product: the same input shape, the same output shape, whoever runs it.

## Enforcement, briefly

Lint and enforcement are the mechanism half of this page. A rule that can be checked by a machine is checked by a machine: Grit rules ban the patterns, hooks block the commands, tests keep the registry honest. Prose is reserved for what needs judgement. When a rule moves from prose to mechanism, the prose gets shorter, not longer.

Source: `ARCHITECTURE.md` in the repository holds the full argument; this page is the short version.
