# Screen and state inventory

List before capturing, from the routes, the components and their stories.

| Check | States |
|---|---|
| Entry | every way into the feature |
| Path | each step of each job, including dialogs |
| Data | zero, one, many, very large, negative, long names, missing fields |
| System | loading, empty, error, partial data, disabled, not eligible |

## Capturing

- Prefer component stories or a local run with mock data. Never sign in to
  get a capture without the person's consent.
- Capture the widths the repo checks, else 1440 and 390 px. Confirm the
  width took effect and the data had loaded before keeping the image. A
  width the browser adapter cannot set is "not captured".
- Label each capture with where it comes from (story, mock, stage) and
  which data it shows. Remove personal data.
- A state with no way to reach it stays in the list as "not captured", with
  the reason.
