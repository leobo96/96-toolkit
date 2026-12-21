# Troubleshooting

## Plugin not found after the marketplace rename

**Symptom.** A plugin you installed before the rename is missing, or `...@96-toolkit` cannot find the plugin you expect.

**Cause.** Existing installs do not migrate across the marketplace rename. The marketplace was `96-toolkit`; it is now `96-toolkit`.

**Fix.** Remove the old marketplace, add this repo again, and reinstall the plugins you use.

```
claude plugin marketplace add leobo96/96-toolkit
claude plugin install qa@96-toolkit --scope user
```

Old plugin ids still resolve through the `renames` map in the marketplace, but a slash command or agent id now carries its new plugin (`/admin:ship` is `/release:ship`, `souls:eng` is `engineering:eng`).

Source: CHANGELOG.md (renamed to 96 Toolkit; plugins reorganized into feature slices), README.md

## A skill does not trigger

**Symptom.** You ask for a job and the skill that should serve it is not used.

**Cause.** Most public skills are invoked by agents, not typed by hand: the description is written for the dispatcher deciding whether the skill fits the brief. The plugin that owns the skill may also not be installed.

**Fix.**

- Install the owning plugin (its Overview page has the command).
- Phrase the request in the terms of the skill's "When to use" line, which starts with "Use when".
- If a command id fails, check whether it moved plugin: the old `/admin:*` commands are now `/release:*`, `/triage:*`, `/dev-ex:*`, `/product-research:*` and `/session:*`.

Source: Concept: How skills work; CHANGELOG.md (commands moved)

## Artifact tools are unavailable

**Symptom.** A skill that publishes a page says the artifact tools are missing, or it reports a local file instead of a link.

**Cause.** The hosted artifact tools sit behind the `CLAUDE_CODE_ARTIFACT` flag. A launcher that exports `0` leaves them off. When the host is not connected, the artifact port falls back to a local file.

**Fix.**

- Run the settings installer so `env.CLAUDE_CODE_ARTIFACT` is `"1"` for new sessions: `setup.py apply --global-settings` or `install-settings.py`.
- Or accept the fallback: [artifact-port](/plugins/integrations/skills/artifact-port/) writes the page through [artifact-local-serving](/plugins/integrations/skills/artifact-local-serving/) and reports the absolute path.

Source: CHANGELOG.md (setup turns on the artifact tools; artifact port with a hosted and a local adapter)
