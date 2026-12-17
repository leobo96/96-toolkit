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

Binds "publish this HTML page" to the artifacts server of the harness. No CLI covers it, so the server's MCP tools are the route; verified on a real session (Claude Code 2.1.351), where they appear as `mcp__claude-artifacts__<name>`. The page itself is built by the calling skill; this adapter only moves it.

## Operations
| Operation | Tool (`mcp__claude-artifacts__`…) | Kind |
|---|---|---|
| publish-new | `publish_files` (`title`, `icon`, `files: [{as: "index.html", path: <absolute path>}]`, no `slug`) for a file on disk; `publish_version` (`title`, `icon`, `content`) only when the HTML is in context | write |
| update | `get_artifact` for the live version, then `publish_files` or `publish_version` with `slug` and `base_version`; `list_files` first for a multi-file artifact; `edit_version` (`slug`, `base_version`, `edits: [{old_text, new_text}]`) for a small text change | write |
| read | `read_artifact` (`slug` or claude.ai link) for the HTML, `get_artifact` for slug, version, title and `read` mode only | read |
| find-mine | `list_artifacts` (`query` on title) to find an earlier page before publishing a duplicate | read |
| db-open | `read_declaration`, then `declare_capabilities` with `{db: {}}` and the live `base_version` (an existing page: declare first, then publish the code that uses it; a new page: publish, then declare) | write |
| db-read | `db_list` (`slug`, `collection`) and `db_get` (`slug`, `path`); the page reaches the database through `claude.use("db")`, which the page's `openDb()` tries first | read |
| comments | `read_comments`, `read_all_comments`, `reply_comment`, `resolve_comment` | read / write |
| page data | `db_query`, `db_write`, only for a page that declares a database | read / write |

A publish returns `slug`, `version`, `url`, `read` (who can see it; `owner` when new) and `title`. Echo `version` as the next `base_version`; a mismatch is a conflict: read again, redo the change, retry.

## Mechanics
- **Tools missing:** `ToolSearch` finds nothing named `artifact`, or the process has `CLAUDE_CODE_ARTIFACT=0` (a launcher can export it). Do not retry in a loop and do not invent names: say the host is unavailable, name the flag (`env.CLAUDE_CODE_ARTIFACT` is `"1"` in `~/.claude/settings.json`, which `scripts/setup/install-settings.py` writes; it applies once the settings reload) and hand the page to `adapters-local-artifact` in the same run. After the settings edit the tools can appear in the same session; check again before giving up.
- Call `guide` (topic `pages`) once per session before the first publish, and `guide` with `intent: other` before a new page; follow the page rules.
- The page is one self-contained `index.html`: inline CSS and scripts; remote images and other hosts are blocked, fonts and libraries only from the hosts the guide lists. Read a file you did not write before publishing it.
- A new page needs `<meta name="claude:search" content="...">` right after `<title>` (two to four plain sentences, under 600 characters, no names or saved data); `render_plan_html.py` writes it. Add it to any other page, and keep it right on every later edit.
- A new artifact is **private to the owner**. The server cannot share, web-publish or unshare: say so and give the link; the person decides.
- Update, never duplicate: `list_artifacts` by title first, then republish with the live version. When `read` is `users`, `org` or `public`, pass it as `shared_live` (and `artifact_title` for `public`).
- `icon` is one short generic word (for example `plan`, `checklist`).
- Never put secrets, tokens or customer data in the page; cite issue keys and links.
- A local file stays the source: publishing does not delete or move it.
- Wording: say the artifact was created or updated, never "published" (people read that as shared).
- Report the url, the version and whether it was created or updated.
