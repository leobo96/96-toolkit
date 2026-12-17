// Italian copy, level A of .agent-catalog/skills/working-with-plannix/references/rules/product-copy.md.
// Oxlint parses only JS and TS, so this rule runs on a host file (italian-copy-host.ts)
// and reads the Italian locale JSON files from disk. Each rule below ports a Grit
// pattern (no-italian-copy-typography, no-italian-copy-roadmap) onto the raw text of a
// JSON string value, quotes and escapes included, as the Grit JsonStringValue() did.
import fs from "node:fs";
import path from "node:path";

const COPY =
  ".agent-catalog/skills/working-with-plannix/references/rules/product-copy.md";
const ARTICLES =
  "(?:[Ll]a|[Dd]ella|[Nn]ella|[Aa]lla|[Dd]alla|[Ss]ulla|[Ii]l|[Dd]el|[Nn]el|[Aa]l|[Dd]al|[Ss]ul|[Ll]o)";
const GEN =
  "(?:in generazione|generat[aoie]|stiamo generando|generando|generazione)";

const CHECKS = [
  {
    re: /[A-Za-zÀ-ÖØ-öø-ÿ]'[A-Za-zÀ-ÖØ-öø-ÿ]/,
    message: `Apostrofo dritto: usa ’ (A1, ${COPY}).`,
  },
  {
    re: /—/,
    message: `Trattino lungo: usa punto, virgola o due punti (A2, ${COPY}).`,
  },
  {
    re: /[«»]/,
    message: `Virgolette basse: usa solo quelle alte “ ” (A8, ${COPY}).`,
  },
  {
    re: /\\"/,
    message: `Virgolette dritte: usa solo quelle alte “ ” (A8, ${COPY}).`,
  },
  {
    re: /(?:\d€|\b\d{4,}\s?€|(?:^|[^\d.])\d+\.\d{1,2}\s?(?:€|%))/,
    message: `Importo non italiano: «2.000 €», spazio prima di €, virgola decimale (A3, ${COPY}).`,
  },
  {
    re: /\b(?:con successo|[Cc]licca|per favore|al fine di)\b/,
    message: `Formula bandita: «con successo», «Clicca»/«clicca», «per favore», «al fine di» (${COPY} § Italian rules).`,
  },
  {
    // No trailing \b: JavaScript only sees ASCII word characters, so \b never matches after «ù» of «più».
    re: /\b(?:Scopri (?:di più|come)|strumento per strumento|al tuo fianco)(?![A-Za-zÀ-ÿ0-9_])/,
    message: `Calco o promessa sopra il piano: «Scopri di più/come», «strumento per strumento», «al tuo fianco» (${COPY} § Banned patterns).`,
  },
  {
    re: new RegExp(`\\b${ARTICLES}\\s+(?:Plannix\\s+)?[Rr]oadmap\\b`),
    not: /\b(?:[Ll]a|[Dd]ella|[Nn]ella|[Aa]lla|[Dd]alla|[Ss]ulla)\s+tua\s+Plannix\s+Roadmap\b/,
    message: `Roadmap è un nome proprio: senza articolo (ok «la tua Plannix Roadmap») (A4, ${COPY}).`,
  },
  {
    re: /Roadmap\s+(?:è|sarà|era)\s+(?:pront|stat|arrivat|consegnat|aggiornat|rivist|preparat)o\b/,
    message: `Roadmap è femminile (A5, ${COPY}).`,
  },
  {
    re: new RegExp(
      `roadmap[^.!?]*\\b${GEN}\\b|\\b${GEN}\\b[^.!?]*roadmap`,
      "is",
    ),
    message: `Roadmap «in preparazione» o «pronta», mai generazione (A6, ${COPY}).`,
  },
  {
    re: /(?:^"|[^\sx]|[^x][\s ])Roadmap\b/,
    not: /^"Roadmap"$/,
    message: `«Roadmap» da sola: scrivi «Plannix Roadmap»; solo le etichette di una parola della navigazione restano «Roadmap» (A7, ${COPY}).`,
  },
];

// JSON string tokens, with the offset of each. A token followed by ":" is a key and is skipped.
const STRING = /"(?:[^"\\]|\\.)*"/gs;

const findViolations = (source) => {
  const out = [];
  for (const m of source.matchAll(STRING)) {
    const after = source.slice(m.index + m[0].length).match(/^\s*(.)/)?.[1];
    if (after === ":") continue;
    for (const c of CHECKS)
      if (c.re.test(m[0]) && !(c.not && c.not.test(m[0])))
        out.push({ offset: m.index, message: c.message });
  }
  return out;
};

const walkJson = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? walkJson(p) : e.name.endsWith(".json") ? [p] : [];
  });

export const rule = {
  meta: {
    type: "problem",
    schema: [
      {
        type: "object",
        properties: {
          root: { type: "string" },
          dirs: { type: "array", items: { type: "string" } },
        },
      },
    ],
  },
  create(context) {
    const opts = context.options[0] ?? {};
    const root = path.resolve(
      path.dirname(context.filename),
      opts.root ?? "..",
    );
    return {
      Program(node) {
        for (const dir of opts.dirs ?? []) {
          const abs = path.join(root, dir);
          if (!fs.existsSync(abs)) continue;
          for (const file of walkJson(abs)) {
            const source = fs.readFileSync(file, "utf8");
            for (const v of findViolations(source)) {
              const before = source.slice(0, v.offset).split("\n");
              const where = `${path.relative(root, file)}:${before.length}:${before.at(-1).length + 1}`;
              context.report({ node, message: `${where} ${v.message}` });
            }
          }
        }
      },
    };
  },
};
