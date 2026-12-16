# to-delete

The `rename/96-toolkit` branch was pushed through the GitHub connector
as additions and edits only: the snapshot push cannot delete, rename,
write symlinks, or write binary files. `manifest.txt` lists every path
that the local rename commits removed but that therefore still exists
in this branch tree next to its replacement: 1,158 paths from the
marketplace/plugin/skill rename plus 372 stale wiki pages from the
wiki regeneration (1,530 total). None of them is referenced by the
marketplace manifest or the new wiki app, but the repo is not clean
until they go.

Also missing from the snapshot, for the same reason:

- the 18 symlink aliases in `plugins/admin/skills/`
- the binary fonts `wiki/public/fonts/newsreader-400.woff2` and
  `wiki/public/fonts/newsreader-600.woff2` (the wiki build needs them;
  until they land, the deployed wiki falls back to a system serif)

## Preferred cleanup: exact history from the git bundle

The bundle `96-toolkit-rename.bundle` holds the five local commits
(4dfbfe6d, 75aeabbd, 234cc9cf, b05b103b, 6617ebe3) on top of main
7237f2b, with deletions, symlinks and fonts included. From a clone
whose `main` is at 7237f2b:

```sh
git fetch /path/to/96-toolkit-rename.bundle rename/96-toolkit:rename/96-toolkit-exact
git push --force-with-lease origin rename/96-toolkit-exact:rename/96-toolkit
```

That replaces this snapshot branch with the exact history; this
`to-delete/` folder does not exist in that history.

## Alternative cleanup: remove the manifest paths

From a local clone of this branch:

```sh
git checkout rename/96-toolkit
xargs -a to-delete/manifest.txt git rm -r --ignore-unmatch --
git rm -r to-delete
git commit -m "Remove stale paths after connector snapshot push"
git push
```

Then recreate the 18 admin symlink aliases and add the two font files
from the local rename commits (or from the bundle).
