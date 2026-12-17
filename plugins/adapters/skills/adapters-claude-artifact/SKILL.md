---
name: adapters-claude-artifact
description: Use when a skill has a finished HTML page (a plan, a report) and must publish it as a Claude artifact, update one it published before, or read one back, without naming the tool: the operations, their order and the limits.
user-invocable: false
capabilities:
  inputs:
    - name: html_file
      type: string
      required: true
      description: Path of the self-contained HTML file to publish
    - name: title
      type: string
      required: true
      description: Browser-tab title of the artifact
  outputs:
    - name: artifact_url
      type: string
      description: claude.ai link of the published artifact (private until the user shares it)
  preconditions:
  effects:
    - asks_user: false
      writes_outside: true
  eval:
    pass_criteria:
      - Publishes the file as a private artifact and returns its link
      - Never changes who can see the artifact
    timeout: 60
---

# Claude artifact adapter

Binds "publish this HTML page" to the artifacts server of the harness. No CLI covers it, so the artifacts MCP tools are the route (`publish_files`, `publish_version`, `edit_version`, `read_artifact`, `get_artifact`, `list_artifacts`). The page itself is built by the calling skill; this adapter only moves it.

## Operations
| Operation | Tool | Kind |
|---|---|---|
| publish-new | `publish_files` (`files: [{as: "index.html", path: <absolute path>}]`, `title`, `icon`) for a file on disk; `publish_version` (`content`, `title`, `icon`) when the HTML is only in context | write |
| update | `get_artifact` for the live `base_version`, then `publish_files` / `publish_version` with `slug` and `base_version`; `edit_version` for a small text change | write |
| read | `read_artifact` (`slug` or claude.ai link) | read |
| find-mine | `list_artifacts` (`query` on title) to find an earlier plan before publishing a duplicate | read |

## Mechanics
- **Host not connected:** when the artifacts tools are missing, or a call fails to reach the host, do not retry in a loop: say the host is unavailable (the person connects it through the claude.ai connector settings, or `/mcp` in an interactive session) and hand the page to the local adapter (`adapters-local-artifact`) in the same run.
- Call the server's `guide` (topic `pages`) once per session before the first publish; follow its page rules.
- The page must be one self-contained `index.html`: inline CSS, no external fonts, scripts or images.
- A new page needs `<meta name="claude:search" content="...">` right after `<title>` (two to four plain sentences, under 600 characters, no names or saved data); `render_plan_html.py` writes it. Add it to any other page before publishing.
- A new artifact starts **private to the owner**. This adapter cannot share, publish to the web or unshare: say so and give the link; the person decides on sharing.
- Update, never duplicate: search `list_artifacts` by title (for example the cycle number) first, then republish with the live `base_version`. When the artifact is already shared, echo its `read` value as `shared_live`; a mismatch is rejected, so re-read it.
- `icon` is one short generic word (for example `plan`, `calendar`).
- Never put secrets, tokens or customer data in the page; a plan cites issue keys and links, not personal details.
- A local file stays the source: publishing does not delete or move it.
- Report the artifact link, the version and whether it was created or updated.
