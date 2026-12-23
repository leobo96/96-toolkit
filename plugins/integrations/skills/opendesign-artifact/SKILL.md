---
name: opendesign-artifact
description: "Use when the repo's `Artifacts` is OpenDesign and a skill has a finished HTML page (a prototype, a plan) to create as an OpenDesign project, update, or read back, without naming the tool: the operations, their order and the limits."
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
      description: Project name, also used to find an earlier version to update
  outputs:
    - name: artifact_url
      type: string
      description: Web URL of the OpenDesign project (loopback, local only), with the project id
  preconditions:
  effects:
    - asks_user: false
      writes_outside: true
  eval:
    pass_criteria:
      - Creates or updates a project with the page as index.html and returns its URL
      - Falls back to the next adapter when the daemon is not reachable
    timeout: 60
---

# OpenDesign artifact adapter

Binds the artifact port's operations to the local OpenDesign daemon (the open-source, local-first Claude Design alternative, `nexu-io/open-design`). The route list below was probed on a running daemon, version 0.27.4, on 2026-12-17. The page is built by the caller; this adapter only moves it.

## Reaching the daemon
- Daemon: `http://127.0.0.1:52797`, loopback only. Check `GET /api/health` (`{"ok":true,...}`).
- Web app (what the person opens): the port is dynamic; read it from `pnpm tools-dev status` in the OpenDesign checkout (the project page is `<web url>/projects/<id>`).
- Not running: from the OpenDesign checkout run `pnpm tools-dev start web --daemon-port 52797`; it starts daemon and web in the background. If there is no checkout or the start fails, say once that OpenDesign is unavailable and fall back as the port says (Claude artifact, then local). Never loop.

## Operations
| Operation | Calls | Kind |
|---|---|---|
| publish-new | `POST /api/projects` with `{id, name, designSystemId, metadata: {kind: "prototype", platform: "responsive"}}`, then `POST /api/projects/<id>/files` with `{name: "index.html", content: <html>, encoding: "utf8"}` | write |
| update | the same `POST .../files` with the same `name`: it overwrites the file in place and returns the new mtime | write |
| read | `GET /api/projects/<id>/files` (lists files, with `localPath` on disk), then read that path | read |
| find-mine | `GET /api/projects`, match `name` (or the id you derived from the title) before creating a duplicate | read |
| preview | `GET /api/projects/<id>/preview-url?file=index.html` returns a scoped sandboxed URL for embedding | read |
| lint | `POST /api/artifacts/lint` with `{html}` returns findings before saving | read |
| delete | `DELETE /api/projects/<id>`, only when the person asks | write |
| db-open, db-read | not supported: a page that needs stored answers uses the local adapter | n/a |

## Mechanics
- **Project id:** a safe slug of the title (lowercase letters, digits, hyphens); the same title gives the same id, which is how update finds its project. A name clash with a different page: add a short suffix and say so.
- **Design system:** pass `designSystemId` `claude` for the Claude look, or the id of the repo's design system when it exists in `GET /api/design-systems` (152 on the probed daemon). Unknown ids are not guessed: list first.
- **Page rules:** one self-contained `index.html` with inline CSS and scripts. The preview sandbox blocks network calls (`connect-src 'none'`) and remote images, so fonts and images are inlined or system fonts. Run lint first and fix P0 findings.
- **Not shared:** the daemon binds to `127.0.0.1`; the link works on this machine only. Say so when handing it over; sharing or exporting (HTML, PDF, ZIP) is the person's step in the app.
- **Update, never duplicate:** find-mine first, then overwrite.
- Never put secrets, tokens or customer data in the page; cite issue keys and links.
- The local file stays the source; nothing is deleted or moved.
- Wording: say the project was created or updated in OpenDesign.
- Report: the web URL, the project id and whether it was created or updated.

## Not verified
Writing a project's file through the chat/agent run (`/api/chat`) is not used: the adapter only stores a page that already exists. Version history (`.../files/<name>/versions`) exists on the daemon and is not yet used by `update`.
