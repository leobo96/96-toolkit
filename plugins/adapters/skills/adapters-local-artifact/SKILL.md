---
name: adapters-local-artifact
description: Use when the repo's `Artifacts` is Local file, or the hosted artifact host is not connected, and a skill has a finished HTML page (a plan, a report, a decisions page) that must still reach the person: writes it as a self-contained file in the artifacts folder and reports the absolute path.
user-invocable: false
capabilities:
  inputs:
    - name: page
      type: string
      required: true
      description: Absolute path of the finished, self-contained index.html
    - name: title
      type: string
      required: true
      description: Page title, used for the slug and to find an earlier version
  outputs:
    - name: path
      type: string
      description: Absolute path of the written file, the version and whether it was created or updated
  preconditions:
    - skill: artifact-publishing
      reason: Bound through the artifact port
  effects:
    - writes_file: true
      paths:
        - <Artifacts folder>/<slug>/index.html
      reason: Keeps the page on disk; the only file this adapter writes
    - asks_user: false
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60
---


# Local artifact adapter

Binds "publish this HTML page" to the local disk when no hosted host is available or the repo wants none. No server, no network. The page itself is built by the calling skill; this adapter only places it.

## Operations
| Operation | How | Kind |
|---|---|---|
| publish-new | copy the page to `<Artifacts folder>/<slug>/index.html` (slug from the title: lowercase, words joined by `-`, the date or cycle number included) | write |
| update | find the earlier folder by slug, copy the previous file to `index.<n>.html` (`n` the next version), then write the new `index.html`; report the version | write |
| read | read `<Artifacts folder>/<slug>/index.html` | read |
| find-mine | list folders in `<Artifacts folder>` whose slug matches the title, newest first | read |

## Mechanics
- **Artifacts folder:** the repo's `Artifacts folder` value; unset, the session scratchpad directory, else `<repo root>/.claude/artifacts/` (gitignored; never commit it). Create the folder if missing.
- The page must be one self-contained `index.html`, as the port says. Check it before writing: no `http(s)://` source in `src`, `href` to a stylesheet, or `@import`; links to issues and pages are fine as anchors.
- Never overwrite a file without keeping the previous version as `index.<n>.html`.
- Never put secrets, tokens or customer data in the page.
- A local file is private by construction: there is nothing to share or unshare. Say so, and give the absolute path (and `open <path>` on macOS) so the person can open it.
- A page with a "Copy answers" button works from `file://`: clipboard calls fall back to a prompt when blocked; the page must keep that fallback.
- Report: absolute path, version, created or updated, and "local only: not published".

## When this is a fallback
The hosted adapter points here when its host is not connected. Say in the report why (host unavailable) and that publishing the same file later is one `publish-new` call to the hosted adapter. Never call a local file an artifact link.
