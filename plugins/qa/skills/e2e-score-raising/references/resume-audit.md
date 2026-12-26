# Resume an audit

1. Rebuild the state, in this order: the votes on the audit artifact (the note beats the label), the branch and draft PR, the run logs kept in the repo, the tracker issue.
2. Apply the votes: do the edit-only ones now. A vote that changes wording or a visible look is a product decision: draft it for approval first. A vote that moves a test to unit or component level writes that test first, then deletes the e2e.
3. Rescore in full with independent read-only scorers, after listing the tests the runner sees now, and republish to the same artifact. Old override maps expire for a spec touched since the last score.

Any test or dev-server run, and any agent dispatch, needs the person's consent first.
