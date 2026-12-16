# to-delete

This branch was pushed through the GitHub connector as additions and
edits only: the connector cannot delete or rename files. The old
`leo-*` paths listed in `manifest.txt` therefore still exist in the
tree next to their renamed replacements. They are not referenced by
the marketplace manifest, but the repo is not clean until they go.

Cleanup, from a local clone of this branch:

```sh
git checkout rename/96-toolkit
xargs -a to-delete/manifest.txt git rm -r --ignore-unmatch --
git rm -r to-delete
git commit -m "Remove old leo-* paths after connector snapshot push"
git push
```

Also missing from the snapshot push: the 18 symlink aliases in
`plugins/admin/skills/` (the connector cannot write symlinks). They
exist in the local rename commits; recreate them or cherry-pick the
bundle commits instead of this snapshot if you prefer exact history.
