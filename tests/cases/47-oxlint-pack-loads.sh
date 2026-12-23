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
fi
