#!/usr/bin/env python3
"""Build or check docs/enforcement.md: for every Grit rule and every hook script, where the rule is stated.

Usage:
  enforcement-map.py          rewrite docs/raw_sources/enforcement.md
  enforcement-map.py --check  exit 1 if docs/enforcement.md is stale, a rule or hook has no entry here,
                                  or a claimed source no longer contains its key phrase
The skill for each rule is chosen by hand below; the script only verifies the key phrase is really there.
"""
import glob, json, os, re, sys

REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ROOT = os.path.join(REPO, "plugins", "guard")
HOOKS_DIR = os.path.join(REPO, "plugins", "guard", "hooks")
# All plugin directories that carry skills/ (for cross-plugin skill lookup)
SKILL_PLUGIN_DIRS = [
    os.path.join(REPO, "plugins", p)
    for p in os.listdir(os.path.join(REPO, "plugins"))
    if os.path.isdir(os.path.join(REPO, "plugins", p))
        and (os.path.isdir(os.path.join(REPO, "plugins", p, "skills"))
             or os.path.isdir(os.path.join(REPO, "plugins", p, "commands")))
]
OUT = os.path.join(REPO, "docs", "raw_sources", "enforcement.md")

# rule id -> (source skill or "core", key phrase that must appear in that skill's SKILL.md or references/)
GRIT = {
    'handler-deps-repositories-only': ('product-eng-ddd-cqrs-backend', 'repositories only'),
    'no-arbitrary-tailwind-size': ('product-eng-react-component-rules', 'arbitrary'),
    'no-as-cast': ('product-eng-typescript-rules', 'as cast'),
    'no-maybe-prefix': ('product-eng-typescript-rules', '`find<Thing>`'),
    'no-destructure-input': ('product-eng-typescript-rules', 'Never destructure'),
    'no-bare-use-require-permission': ('product-eng-serverless-backend', 'requirePermission'),
    'no-bare-uuid-entity-id': ('product-eng-ddd-cqrs-backend', 'randomUUID'),
    'no-called-with-assertion': ('test-architecture-rules', 'toHaveBeenCalledWith'),
    'no-console-log-warn': ('product-eng-serverless-backend', 'console.warn'),
    'no-declare-then-assign-constructor': ('product-eng-ddd-cqrs-backend', 'parameter property'),
    'no-dynamic-error-message': ('product-eng-serverless-backend', 'Static error messages'),
    'no-dynamodb-scan': ('product-eng-serverless-backend', 'never `Scan`'),
    'no-enabled-on-is-valid': ('product-eng-react-component-rules', 'isValid'),
    'no-camelcase-numeric-constant': ('product-eng-typescript-rules', 'ALL_CAPS is for numbers only'),
    'no-enum-type-from-z-infer': ('product-eng-typescript-rules', 'Enum types come from the const array'),
    'no-envelope-typed-execute': ('product-eng-ddd-cqrs-backend', 'never the whole envelope'),
    'no-expect-in-story-play': ('product-eng-storybook-rules', 'function only drives'),
    'no-handler-deps-on-handler': ('product-eng-ddd-cqrs-backend', 'another handler'),
    'no-handler-free-function-with-deps': ('product-eng-ddd-cqrs-backend', 'run<'),
    'no-hex-color-literal': ('product-eng-react-component-rules', 'hexes'),
    'no-list-by-method': ('product-eng-ddd-cqrs-backend', 'list_by'),
    'no-literal-motion-duration': ('product-eng-react-component-rules', 'duration'),
    'no-locale-string-methods': ('product-eng-react-component-rules', 'toLocale'),
    'no-process-env-in-core': ('product-eng-ddd-cqrs-backend', 'No `process.env` in `core/`'),
    'no-randomness-in-mutator': ('product-eng-ddd-cqrs-backend', 'never mints randomness'),
    'no-testing-library-render': ('test-architecture-rules', 'No new jsdom render tests'),
    'no-module-level-let': ('product-eng-react-component-rules', 'No module-level mutable state'),
    'no-onclick-navigate': ('product-eng-app-routing-rules', 'router.push'),
    'no-original-display-wrapper': ('product-eng-typescript-rules', 'in_display_currency'),
    'no-partial-on-nullable-schema': ('product-eng-zod-schema-rules', 'unwrapNullable'),
    'no-raw-form-elements': ('product-eng-react-component-rules', 'over raw'),
    'no-raw-table-elements': ('product-eng-react-component-rules', 'over raw'),
    'no-raw-tailwind-spacing': ('product-eng-react-component-rules', 'never raw numeric utilities'),
    'no-render-smoke-test-name': ('test-architecture-rules', 'smoke'),
    'no-repo-extends-persistence': ('product-eng-ddd-cqrs-backend', 'never inherits persistence'),
    'no-repo-private-normalize': ('product-eng-ddd-cqrs-backend', 'normalizeOnRead'),
    'no-route-factory-test-deps-seam': ('product-eng-serverless-backend', "Don't HTTP-test plumbing"),
    'no-screaming-case-list': ('product-eng-typescript-rules', 'ALL_CAPS is for numbers only'),
    'no-sentry-capture': ('product-eng-serverless-backend', 'error-reporting SDK'),
    'no-silent-pass-catch': ('test-architecture-rules', '.catch('),
    'no-single-letter-identifier': ('product-eng-typescript-rules', 'single-letter'),
    'no-state-reexposing-getter': ('product-eng-ddd-cqrs-backend', 'no getter whose body is'),
    'no-svg-import': ('product-eng-react-component-rules', 'svg'),
    'no-switch-default-without-never': ('product-eng-ddd-cqrs-backend', 'switch ends in an exhaustiveness guard'),
    'no-switch-without-default': ('product-eng-ddd-cqrs-backend', 'switch ends in an exhaustiveness guard'),
    'no-undefined-assignment': ('product-eng-typescript-rules', 'Never assign `undefined`'),
    'no-use-mock-data-toggle': ('test-architecture-rules', 'USE_MOCK_DATA'),
    'no-wait-for-timeout': ('test-architecture-rules', 'waitForTimeout'),
    'prefer-array-methods': ('product-eng-typescript-rules', 'Declarative loops'),
}
# hook script -> (source skill or "core", key phrase)
HOOKS = {
    'guard-git-footguns.sh': ('git-flow-release', 'git add -A'),
    'guard-force-push.sh': ('git-flow-release', 'Never force-push a shared long-lived branch'),
    'merge-ci-gate.sh': ('git-flow-release', 'Wait for CI to finish before merging'),
    'require-ask-user-question.sh': ('agent-behavior-rules', 'ask-user'),
}
# not stated in any skill on purpose; shown as lint-only or hook-only
NO_SOURCE = {
    'no-card-secondary',
    'no-command-execute-payload',
    'no-handler-construction-in-route',
    'no-legacy-vocab-in-persistence-file',
    'no-sst-stage-branching-in-stack',
    'no-vendor-sdk-in-modules',
    'no-fields-update',
    'no-static-async-method',
    'guard-lockfiles.sh',
    'guard-new-suppression.sh',
    'guard-test-invocation.sh',
    'no-inline-query-key',
    'no-link-onclick-without-href',
    'no-returntype-of-module-factory',
    'prereqs.py',
    'guard-worktree-rm.sh',
    'guard-prod-curl-pkill.sh',
    'guard-aws-stripe-destructive.sh',
    'report-push-sha.sh',
    'session-preferences.sh',
}


def read_source(name):
    if True:
        # Search across all plugins that carry skills/commands
        hits = []
        for pdir in SKILL_PLUGIN_DIRS:
            hits += glob.glob(os.path.join(pdir, "skills", name))          # skills/<name>/
            hits += glob.glob(os.path.join(pdir, "skills", "*", name))     # skills/*/<name>/
            hits += glob.glob(os.path.join(pdir, "skills", "*", "*", name))  # skills/*/*/<name>/
            hits += glob.glob(os.path.join(pdir, "commands", name))        # commands/<name>/
        base = hits[0] if hits else None
        if base is None:
            # Fallback: try direct skills/<name> under each plugin
            for pdir in SKILL_PLUGIN_DIRS:
                cand = os.path.join(pdir, "skills", name)
                if os.path.isdir(cand):
                    base = cand
                    break
        if base is None:
            base = os.path.join(ROOT, "skills", name)
        paths = [os.path.join(base, "SKILL.md")] + sorted(glob.glob(os.path.join(base, "references", "*.md")))
    return [(p, open(p).read()) for p in paths if os.path.exists(p)]


def locate(skill, phrase):
    for path, text in read_source(skill):
        for line in text.split("\n"):
            if line.startswith("description:") or "moved to" in line or "rules include" in line:
                continue
            if phrase.lower() in line.lower():
                return os.path.relpath(path, ROOT)
    return None


def grit_rows():
    rows = []
    for path in sorted(glob.glob(os.path.join(ROOT, "biome-plugins", "*.grit"))):
        rid = os.path.basename(path)[:-5]
        src = open(path).read()
        m = re.findall(r'message\s*=\s*"((?:[^"\\]|\\.)*)"', src)
        msg = (m[0] if m else "").replace("[96] ", "").replace('\\"', '"')
        rows.append((rid, msg))
    return rows


def hook_rows():
    hooks = json.load(open(os.path.join(HOOKS_DIR, "hooks.settings.json")))["hooks"]
    rows = []
    for event, items in hooks.items():
        for item in items:
            for hook in item["hooks"]:
                m = re.search(r"\$\{LEO_(?:HOOKS|SETUP)_DIR\}/([^\" ]+)", hook["command"])
                if not m:
                    continue
                path = m.group(1)
                script = os.path.basename(path)
                purpose = ""
                if script.endswith(".sh"):
                    resolved = os.path.normpath(os.path.join(HOOKS_DIR, path))
                    for line in open(resolved).read().split("\n")[1:6]:
                        if line.startswith("#") and len(line) > 3:
                            purpose = line.lstrip("# ").strip()
                            break
                rows.append((event, item.get("matcher", "-"), script, purpose))
    return rows


def esc(text):
    return text.replace("|", "\\|")


def build(problems):
    out = ["# Rule to enforcer map", "",
           "Generated by `scripts/enforcement-map.py`; do not edit by hand. "
           "`--check` fails if a Grit rule or hook has no entry, a source no longer contains its key phrase, or this file is stale.", "",
           "A rule is **stated** when a skill carries the same rule in prose, "
           "**lint-only** when only the Grit rule states it, and **hook-only** when only the hook does.", "",
           "## Grit rules (`biome-plugins/`)", "",
           "| Rule | What it flags | Stated in |", "|---|---|---|"]
    for rid, msg in grit_rows():
        if rid in NO_SOURCE:
            where = "lint-only"
        elif rid in GRIT:
            skill, phrase = GRIT[rid]
            found = locate(skill, phrase)
            if not found:
                problems.append(f"{rid}: '{phrase}' not found in {skill}")
                where = "MISSING"
            else:
                where = f"`{found}`"
        else:
            problems.append(f"{rid}: no entry in GRIT or NO_SOURCE")
            where = "UNMAPPED"
        out.append(f"| `{rid}` | {esc(msg[:140])} | {where} |")
    out += ["", "## Hooks (`hooks/hooks.json`)", "",
            "| Event | Matcher | Script | What it does | Stated in |", "|---|---|---|---|---|"]
    for event, matcher, script, purpose in hook_rows():
        if script in NO_SOURCE:
            where = "hook-only"
        elif script in HOOKS:
            skill, phrase = HOOKS[script]
            found = locate(skill, phrase)
            if not found:
                problems.append(f"{script}: '{phrase}' not found in {skill}")
                where = "MISSING"
            else:
                where = f"`{found}`"
        else:
            problems.append(f"{script}: no entry in HOOKS or NO_SOURCE")
            where = "UNMAPPED"
        out.append(f"| {event} | `{esc(matcher)}` | `{script}` | {esc(purpose[:140])} | {where} |")
    return "\n".join(out) + "\n"


def main():
    problems = []
    text = build(problems)
    if "--check" in sys.argv:
        current = open(OUT).read() if os.path.exists(OUT) else ""
        if current != text:
            problems.append("docs/enforcement.md is stale: run scripts/enforcement-map.py")
        for p in problems:
            print("FAIL", p)
        sys.exit(1 if problems else 0)
    open(OUT, "w").write(text)
    for p in problems:
        print("PROBLEM", p)
    print(f"wrote {os.path.relpath(OUT, ROOT)}: {len(grit_rows())} rules, {len(hook_rows())} hooks, {len(problems)} problems")


if __name__ == "__main__":
    main()
