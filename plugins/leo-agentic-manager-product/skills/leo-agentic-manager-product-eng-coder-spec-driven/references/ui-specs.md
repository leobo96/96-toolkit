# UI specs
- **UI changes update the tests that cover them:** stories, and the repo's page-level e2e specs (fix the specs the change breaks, write a new spec when none covers a user-visible change). Page-level behavior goes in e2e, not a page component test. Follow the test strategy.
- **No new component tests (CT):** the test strategy. In any new test, do not assert geometry or callback spies; assert the visible result.
- **Copy:** no inline copy in components (`leo-agentic-manager-product-design-ui-copy-rules`). Copy assertions in tests are taken from the glossary, never retyped (`leo-agentic-manager-product-eng-storybook-rules`).
- **Check specs statically too:** the filtered package type check includes the e2e folder; Biome on the touched files.
- **Run each spec you wrote or changed, one spec file at a time, at most 2 workers, right after writing it, without asking.** Start the repo's dev server first and kill it by PID after (also any Storybook you start). In the report, give each spec's result, or "not run" with the reason.
- Context runs, several specs in one run, more workers and any build are the orchestrator's proposal to the user: see the test strategy -> E2E runs.

## Visual reference check

- When the brief names a reference mockup or screenshot (image or URL), open the dev server at the affected page and viewport (desktop ≥901px, mobile ≤900px), then compare the rendered surface against the reference: layout grid and sidebar position, nav labels and active state, hero copy, card/border styling, category labels, inventory list format, theme toggle label, and every component the change touched. Report deviations as findings; fix what is within scope, and flag anything that needs a design decision.
- If the repo has `leo-repo-visual:leo-repo-visual-reviewer-critique-review` available, prefer that skill for the visual review; otherwise do a manual check and note in the report what you could not exercise in a browser.
