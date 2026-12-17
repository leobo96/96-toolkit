# release

## release

# release (1.0.0)

Release commands for the plugin owner: ship, promote, backport, hotfix and retarget a branch. User-invoked only (disable-model-invocation: true); each aliases the platform skill that holds the rules.

Source: `./plugins/release`

## Commands (5)

- [`backport`](../../../plugins/release/commands/backport/) — Use when the base branch must be merged back into the integration branch — alias for the `backport` skill; see that skill for full rules, steps and output.
- [`hotfix`](../../../plugins/release/commands/hotfix/) — Use when a fix must reach production without waiting for the next integration-to-base promotion — alias for the `hotfix` skill; see that skill for full rules, steps and output.
- [`promote`](../../../plugins/release/commands/promote/) — Use when opening or updating a promotion draft PR between long-lived branches — alias for the `promote` skill; see that skill for full rules, steps and output.
- [`retarget-branch`](../../../plugins/release/commands/retarget-branch/) — Use when a PR is CONFLICTING and must be rebased, or when a feature branch and its PR must move to another base — alias for the `retarget-branch` skill; see that skill for full rules, steps and output.
- [`ship`](../../../plugins/release/commands/ship/) — Use when asked to ship or merge and clean up a PR — alias for the `ship` skill; see that skill for full rules, steps and output.


---

## Plugin: `release`

*(no skills listed)*
