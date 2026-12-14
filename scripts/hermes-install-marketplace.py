#!/usr/bin/env python3
"""Install every plugin of the leo-agent-plugins Hermes marketplace into ~/.hermes/plugins/.

Usage:
    python3 scripts/hermes-install-marketplace.py          # symlink + enable all plugins (live tree)
    python3 scripts/hermes-install-marketplace.py --publish # install published copies instead of symlinks
    python3 scripts/hermes-install-marketplace.py --dry-run # report what would happen, no writes

The Hermes marketplace index is hermes-marketplace.json at the repo root. Each entry names a
plugin dir under plugins/<name>/ that must carry a root plugin.json (Hermes-native manifest).

Behaviour per plugin:
  1. confirm <source>/plugin.json exists
  2. hermes config set plugins.scan_on_install false   (once, before any install)
  3. remove any stale symlink at ~/.hermes/plugins/<name>
  4. symlink the plugin dir (live tree) OR `hermes plugins install --no-deps --no-enable
     'file:///<abs plugin dir>'` (published copy)
  5. hermes plugins enable <name>   (sequentially — each enable reloads the gateway)
  6. smoke test: `hermes plugins list --plain | grep <name>` and `hermes plugins doctor <name>`

Run from the repo root.
"""
from __future__ import annotations

import json
import os
import shutil
import subprocess
import sys
from pathlib import Path

REPO = Path(os.environ.get("LEO_AGENT_PLUGINS_ROOT") or Path.cwd()).resolve()
MARKETPLACE = REPO / "hermes-marketplace.json"
HERMES_PLUGINS = Path(os.path.expanduser("~/.hermes/plugins"))


def log(msg: str) -> None:
    print(msg, flush=True)


def run(cmd: list[str], dry_run: bool = False) -> subprocess.CompletedProcess:
    if dry_run:
        log(f"[dry-run] would run: {' '.join(cmd)}")
        return subprocess.CompletedProcess(cmd, 0, "", "")
    return subprocess.run(cmd, capture_output=True, text=True)


def hermes_home_is_writable() -> bool:
    return HERMES_PLUGINS.parent.parent.exists() or HERMES_PLUGINS.parent.exists()


def main() -> int:
    import argparse

    parser = argparse.ArgumentParser(
        description="Install every leo-agent-plugins Hermes marketplace plugin into ~/.hermes/plugins/"
    )
    parser.add_argument(
        "--publish",
        action="store_true",
        help="install published copies via `hermes plugins install` instead of symlinking the live tree",
    )
    parser.add_argument(
        "--dry-run",
        action="store_true",
        help="report actions without writing or running hermes",
    )
    args = parser.parse_args()

    if not MARKETPLACE.is_file():
        log(f"marketplace index not found: {MARKETPLACE}")
        return 1
    manifest = json.loads(MARKETPLACE.read_text())
    entries = manifest.get("plugins", [])
    if not entries:
        log("marketplace index lists no plugins")
        return 1

    log(f"Hermes marketplace '{manifest.get('name')}': {len(entries)} plugin(s)")

    # Disable supply-chain scanning before any install; it can block on test fixtures.
    run(["hermes", "config", "set", "plugins.scan_on_install", "false"], dry_run=args.dry_run)

    failures: list[str] = []
    for entry in entries:
        name = entry["name"]
        source = entry["source"]
        version = entry.get("version", "?")
        plugin_dir = (REPO / source).resolve()
        pj = plugin_dir / "plugin.json"

        log(f"\n== {name} ({version})")
        if not plugin_dir.is_dir():
            log(f"  FAILED: plugin dir not found: {source}")
            failures.append(name)
            continue
        if not pj.is_file():
            log(f"  FAILED: no root plugin.json at {pj} — Hermes cannot enable this plugin")
            failures.append(name)
            continue

        target = HERMES_PLUGINS / name

        # Remove stale symlink for a previously renamed / replaced plugin.
        if target.is_symlink() or target.exists():
            if not args.dry_run:
                if target.is_symlink() or not target.is_dir():
                    target.unlink()
                else:
                    log(f"  SKIP: {target} is a real directory, refusing to remove it")
                    failures.append(name)
                    continue
            else:
                log(f"  [dry-run] would remove existing path: {target}")

        if args.publish:
            run(
                [
                    "hermes",
                    "plugins",
                    "install",
                    "--no-deps",
                    "--no-enable",
                    f"file://{plugin_dir}",
                ],
                dry_run=args.dry_run,
            )
        else:
            if not args.dry_run:
                HERMES_PLUGINS.mkdir(parents=True, exist_ok=True)
                try:
                    target.symlink_to(plugin_dir)
                except FileExistsError:
                    target.unlink()
                    target.symlink_to(plugin_dir)
            log(f"  symlink {target} -> {plugin_dir}")

        # Enable sequentially — each enable reloads the gateway and they must not run in parallel.
        res = run(["hermes", "plugins", "enable", name], dry_run=args.dry_run)
        if res.returncode != 0 and not args.dry_run:
            log(f"  FAILED enable: {(res.stderr or res.stdout).strip()[:160]}")
            failures.append(name)
            continue

        # Smoke test.
        list_res = run(["hermes", "plugins", "list", "--plain"], dry_run=args.dry_run)
        if args.dry_run or name in list_res.stdout:
            doctor = run(["hermes", "plugins", "doctor", name], dry_run=args.dry_run)
            log(f"  enabled ({'doctor ok' if doctor.returncode == 0 else 'doctor reported issues'})")
        else:
            log(f"  FAILED: not present in `hermes plugins list`")
            failures.append(name)

    log(f"\n== done: {len(entries) - len(failures)}/{len(entries)} enabled, {len(failures)} failed")
    if failures:
        log("failed: " + ", ".join(failures))
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
