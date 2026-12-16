```mermaid
flowchart TB
    A["Tests Evals And Releasing"]:::main
    B["Raw source: settings.md"]:::support
    A --> B

    classDef main fill:#e3f2fd,stroke:#1565c0,stroke-width:2px
    classDef support fill:#fff3e0,stroke:#ef6c00,stroke-width:2px
```

# Settings installer

plugins cannot ship permissions, model or theme. `python3 scripts/setup/leo-install-settings.py [--target PATH] [--dry-run]` sets only the leaf keys in `scripts/setup/settings/leo-settings.template.json` (default `~/.claude/settings.json`), backs the file up before a change, writes atomically, writes nothing on a no-op or dry run, and refuses unparsable JSON, and follows a symlinked target so the link stays a link.
  `agent: leo-manager-entry:leo-manager-entry` makes the tech lead the default agent of every session (the `leo-manager-entry` plugin must be installed at user scope). `permissions.defaultMode: auto` is a permission posture and `model`/`theme`/`editorMode` overwrite per-machine choices, so run the installer with `--dry-run` first.
  Installer backups (`settings.json.bak-<ts>`) are full copies and can contain env secrets from the original file, so delete old ones.
