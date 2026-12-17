# Grouping rules

How each e2e test is assigned to a group (core / extra / other) and what that means.

## Groups

| Group | Meaning | Who decides |
|---|---|---|
| **core** | The goal's happy path — the on-screen result a user gets when the feature works. Score target 10/10. | The feature owner, confirmed by QA. |
| **extra** | An edge case that needs the whole system but isn't the happy path. Score as high as its importance justifies. | The feature owner, confirmed by QA. |
| **other** | The claim does not need e2e (better covered at unit/component layer) or the test is a deletion candidate. | QA, after a second reviewer finds another test asserting the same on-screen result. |

## Rules

- Every high-value test goes in the core group.
- Medium stays in extra; low is a deletion candidate only after a second reviewer finds another test that asserts the same on-screen result.
- A capped test (max below 10) may sit only in the `other` group. A capped test left in core or extra is a defect: move it to `other` (with its reason in the group-reason column), or raise it to 10.
- Read this file before any regroup or grouping audit.

## Source

Detail and the 17 Dec Plannix audit: `dev-ex:resume-e2e-audit` (the audit project that defined these groups).
