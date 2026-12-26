## Report

**Emit ONLY the checklist below — no prose, no preamble, no summary paragraph.** One
line per branch, `✅` deleted / `❌` held, cause inline, under ~80 chars.

Group under four headings, omitting any that's empty. STALE is sorted oldest-first.

```
LANDED — deleted
✅ fix/<bug-a>          squashed #101 → <base> (worktree + branch)
✅ fix/<specs>            ancestor of <base>, 0 ahead (worktree + branch)
✅ feat/<form>      squashed #102 → <feature-base>

STALE — outdated, NOT deleted
❌ backup/pre-rebase-2                 no PR ever · 7 commits · 3 months
❌ poc/<library>                   PR #103 CLOSED-unmerged · 1 commit · 5 weeks
❌ chore/<deps>     [gone] + unmerged · 1 commit · 2 weeks ⚠
❌ chore/<analysis>           no PR ever · 2 commits · 6 weeks

HELD — needs a decision
❌ feat/<field>          PR #104 OPEN, 8 uncommitted files
❌ chore/<chunk>      landed, but worktree has 5 uncommitted edits
❌ feat/<naming>          merged #105 → deleted base, unreachable

SKIPPED
✅ <base> / <integration> / <release>  long-lived
```

Rules:
- Every `❌` names its cause on the same line. Held and stale are normal outcomes.
- A LANDED line states WHICH proof fired (`squashed #NNNN → <base>`, `ancestor of <base>,
  0 ahead`, `content-identical to <featureBase>`) — never a bare "merged".
- Dev servers killed during removal are appended to that branch's LANDED line in
  parentheses — `(worktree + branch, killed storybook :6006)`. No servers running →
  nothing appended.
- **STALE** = not landed, nothing blocking, just old. Each line carries
  `<cause> · <N> commits · <age>`. Mark `[gone] + unmerged` with a trailing `⚠` — that
  is the row `clean_gone` would have destroyed.
- **HELD** = something actively blocks a decision: an open PR, a dirty worktree, or a
  merged-but-unproven base. These need an answer, not just aging out.
- End with one line: `N deleted · M stale · K held` (plus `· <scratchpad path>` when
  patches were saved).
- The ONLY text allowed outside the checklist is a guard-rail stop, as a single
  `❌ <reason>` line.
- After the checklist, ONE question — offer to act on HELD if non-empty, otherwise on
  the oldest STALE rows. Never delete a stale or held branch in the run that surfaced
  it; deleting an unlanded branch requires the developer naming it, then §4's backup.
