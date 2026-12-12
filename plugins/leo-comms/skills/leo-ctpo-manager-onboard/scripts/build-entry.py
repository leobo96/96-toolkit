import argparse, hashlib, json, re, sys, pathlib

def sha7(text):
    return hashlib.sha1(text.encode()).hexdigest()[:7]

def main():
    p = argparse.ArgumentParser()
    p.add_argument("--entry-template", required=True)
    p.add_argument("--ports", required=True, help='JSON object mapping port name to repo value, e.g. {"tracker": "Linear"}')
    p.add_argument("--out", required=True)
    a = p.parse_args()
    template = pathlib.Path(a.entry_template)
    if not template.is_file():
        print("template missing", file=sys.stderr)
        return 2
    try:
        ports = json.loads(a.ports)
        if not isinstance(ports, dict):
            raise ValueError
    except ValueError:
        print("ports must be a JSON object", file=sys.stderr)
        return 2
    text = template.read_text()
    m = re.match(r"---\n(.*?)\n---\n(.*)\Z", text, re.S)
    if not m:
        print("template has no frontmatter", file=sys.stderr)
        return 2
    body = m.group(2)
    lines = ["---", "name: leo-entry", "description: Session entry shell bound to the repo: holds the tools and permissions, sizes and routes the request, and is the only outside-system caller (adapter-caller); no domain judgement.", "model: inherit", "---"]
    binding = "\n".join(f"- {k}: {v}" for k, v in ports.items()) if ports else "- none"
    out = "\n".join(lines) + "\n" + body.rstrip("\n") + "\n\n## Binding\n\n" + binding + "\n"
    pathlib.Path(a.out).write_text(out)
    print(sha7(text), sha7(json.dumps(ports, sort_keys=True)))
    return 0

sys.exit(main())
