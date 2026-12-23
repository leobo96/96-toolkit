echo "== oxlint plugin pack loads and registers every rule file"
if command -v node >/dev/null 2>&1; then
  pack="$ROOT/oxlint-plugins"
  missing="$(PACK="$pack" node --input-type=module -e '
    import { readdirSync } from "node:fs";
    import { pathToFileURL } from "node:url";
    const load = (file) => import(pathToFileURL(`${process.env.PACK}/${file}`));
    const registered = (await load("index.mjs")).default.rules;
    const missing = [];
    for (const file of readdirSync(process.env.PACK).filter((f) => f.endsWith(".mjs") && f !== "index.mjs")) {
      const module = await load(file);
      const names = module.default?.rules ? Object.keys(module.default.rules) : [file.replace(".mjs", "")];
      missing.push(...names.filter((name) => !registered[name]));
    }
    console.log(missing.join(" "));
  ' 2>&1)"
  check "oxlint index loads with every rule" "$missing" ""
  wrong="$(PACK="$pack" node --input-type=module -e '
    import { pathToFileURL } from "node:url";
    const { rules } = (await import(pathToFileURL(`${process.env.PACK}/hallmark.mjs`))).default;
    const hits = (kind, node) => {
      let count = 0;
      const visitors = rules["no-transition-all"].create({ report: () => { count += 1; } });
      visitors[kind]?.(node);
      return count;
    };
    const text = (value) => ({ type: "Literal", value });
    const raw = (value) => ({ type: "TemplateElement", value: { raw: value } });
    const prop = (value) => ({ type: "Property", key: { type: "Identifier", name: "transition" }, value: text(value) });
    const cases = [
      ["css with a space", "Literal", text("transition: all 1s"), 1],
      ["css without a space", "TemplateElement", raw("a { transition:all 1s; }"), 1],
      ["tailwind class", "Literal", text("rounded transition-all duration-200"), 1],
      ["tailwind variant", "Literal", text("hover:transition-all"), 1],
      ["style object", "Property", prop("all 0.2s"), 1],
      ["named property", "Literal", text("transition: opacity 1s"), 0],
      ["tailwind colors", "Literal", text("transition-colors"), 0],
      ["named style object", "Property", prop("opacity 0.2s"), 0],
    ];
    console.log(cases.filter(([, kind, node, want]) => hits(kind, node) !== want).map(([name]) => name).join(", "));
  ' 2>&1)"
  check "no-transition-all catches the spaced and Tailwind forms" "$wrong" ""
fi
