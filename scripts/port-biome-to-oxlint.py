#!/usr/bin/env python3
"""Port biome-plugins/*.grit GritQL rules to Oxlint JS rules.

Generates ESLint-compatible Oxlint rules (create(context) visitors) for
each .grit rule, writes them to plugins/guard/oxlint-plugins/, and
updates index.mjs to register them all.

Messages are embedded via json.dumps() to guarantee valid JS string
literals regardless of backticks, quotes, or backslashes in the original.
"""
import os
import re
import sys
import json

GRIT_DIR = "plugins/guard/biome-plugins"
OX_DIR = "plugins/guard/oxlint-plugins"
INDEX = os.path.join(OX_DIR, "index.mjs")


def read(path):
    with open(path, encoding="utf-8") as f:
        return f.read()


def write(path, content):
    with open(path, "w", encoding="utf-8") as f:
        f.write(content)


def strip_comments(text):
    """Remove // comments but keep string content."""
    result = []
    i = 0
    in_str = False
    str_char = ""
    while i < len(text):
        c = text[i]
        if in_str:
            result.append(c)
            if c == "\\":
                result.append(text[i + 1])
                i += 2
                continue
            if c == str_char:
                in_str = False
            i += 1
            continue
        if c in ("'", '"', "`"):
            in_str = True
            str_char = c
            result.append(c)
            i += 1
            continue
        if c == "/" and i + 1 < len(text) and text[i + 1] == "/":
            nl = text.find("\n", i)
            if nl == -1:
                break
            i = nl + 1
            continue
        result.append(c)
        i += 1
    return "".join(result)


def extract_message(grit_text):
    m = re.search(r'register_diagnostic\([^)]*message\s*=\s*"([^"]*)"', grit_text)
    if m:
        return m.group(1)
    return "[96] Rule violation"


def extract_severity(grit_text):
    m = re.search(r'severity\s*=\s*"(\w+)"', grit_text)
    return m.group(1) if m else "error"


def build_rule(rule_name, grit_text):
    """Return (rule_name, rule_code) ported from .grit content."""
    message = extract_message(grit_text)
    severity = extract_severity(grit_text)
    m = json.dumps(message)  # valid JS string literal
    text = strip_comments(grit_text)
    text = re.sub(r'^language\s+\w+\s*\n', '', text, flags=re.M).strip()

    visitors = {}  # estree_node -> list of check code strings

    def add(estree_node, code):
        visitors.setdefault(estree_node, []).append(code)

    # ---- CallExpression checks ----
    if "`console.$method($...)`" in text:
        add("CallExpression", f'''
    if (node.callee.type === "MemberExpression" &&
        node.callee.object.type === "Identifier" &&
        node.callee.object.name === "console" &&
        node.callee.property.type === "Identifier" &&
        /^(log|warn)$/.test(node.callee.property.name)) {{
      context.report({{ node, message: {m}, loc: node.loc }}));
    }}''')

    if "`$obj.$method($...)`" in text and "toLocale" in text:
        add("CallExpression", f'''
    if (node.callee.type === "MemberExpression" &&
        node.callee.property.type === "Identifier" &&
        /^(toLocaleDateString|toLocaleTimeString|toLocaleString)$/.test(node.callee.property.name)) {{
      context.report({{ node: node.callee.property, message: {m}, loc: node.callee.property.loc }}));
    }}''')

    if "`new $ctor($msg, $...)`" in text:
        add("CallExpression", f'''
    if (node.callee.type === "Identifier" &&
        /\\w*Error$/.test(node.callee.name) &&
        node.arguments.length >= 1) {{
      const msg = node.arguments[0];
      if ((msg.type === "BinaryExpression" && msg.operator === "+") ||
          msg.type === "TemplateLiteral") {{
        context.report({{ node: msg, message: {m}, loc: msg.loc }}));
      }}
    }}''')

    if "`expect($subject).$matcher($...)`" in text:
        add("CallExpression", f'''
    if (node.callee.type === "MemberExpression" &&
        node.callee.object.type === "CallExpression" &&
        node.callee.object.callee.type === "Identifier" &&
        node.callee.object.callee.name === "expect" &&
        node.callee.property.type === "Identifier" &&
        /^(toHaveBeenCalledWith|toHaveBeenLastCalledWith|toHaveBeenNthCalledWith)$/.test(node.callee.property.name)) {{
      context.report({{ node: node.callee.property, message: {m}, loc: node.callee.property.loc }}));
    }}''')

    if "`$obj.scan($...)`" in text:
        add("CallExpression", f'''
    if (node.callee.type === "MemberExpression" &&
        node.callee.property.type === "Identifier" &&
        node.callee.property.name === "scan") {{
      context.report({{ node: node.callee.property, message: {m}, loc: node.callee.property.loc }}));
    }}''')

    if "JsReferenceIdentifier() as $call where $call <: r\"^ScanCommand$\"" in text:
        add("Identifier", f'''
    if (/^ScanCommand$/.test(node.name)) {{
      context.report({{ node, message: {m}, loc: node.loc }}));
    }}''')

    if "`static async $name($...) { $... }`" in text:
        add("MethodDefinition", f'''
    if (node.kind === "method" && node.static && node.async &&
        node.key.type === "Identifier") {{
      context.report({{ node, message: {m}, loc: node.loc }}));
    }}''')

    # ---- SwitchStatement / SwitchCase ----
    if "JsSwitchStatement" in text and "not contains JsDefaultClause" in text:
        add("SwitchStatement", f'''
    const hasDefault = node.cases.some(c => c.test === null);
    if (!hasDefault) {{
      context.report({{ node, message: {m}, loc: node.loc }}));
    }}''')

    if "JsDefaultClause" in text and "not contains" in text and "never" in text:
        add("SwitchCase", f'''
    if (node.test === null) {{
      const hasNever = node.consequent.some(stmt =>
        stmt.type === "VariableDeclaration" &&
        stmt.declarations.some(d =>
          d.init && d.init.type === "TSAsExpression" &&
          d.init.typeAnnotation.type === "TSNeverKeyword"));
      if (!hasNever) {{
        context.report({{ node, message: {m}, loc: node.loc }}));
      }}
    }}''')

    # ---- TSAsExpression ----
    if "TsTypeAssertionExpression" in text or "`$expr as $type`" in text:
        add("TSAsExpression", f'''
    context.report({{ node: node.typeAnnotation, message: {m}, loc: node.typeAnnotation.loc }}));
''')

    # ---- Identifier checks ----
    id_checks = []
    if '$binding <: r"^[A-Za-z]$"' in text:
        id_checks.append(f'''
      if (/^[A-Za-z]$/.test(node.name) && node.name !== "_") {{
        context.report({{ node, message: {m}, loc: node.loc }}));
      }}''')
    if "/^USE_MOCK_DATA$/" in text or "^USE_MOCK_DATA$" in text:
        id_checks.append(f'''
      if (/^USE_MOCK_DATA$/.test(node.name)) {{
        context.report({{ node, message: {m}, loc: node.loc }}));
      }}''')
    if "Legacy|Deprecated" in text or "LEGACY_" in text:
        id_checks.append(f'''
      if (/^(?:Legacy|Deprecated)[A-Za-z0-9]\\w*$|^LEGACY_[A-Za-z0-9]\\w*$/.test(node.name)) {{
        context.report({{ node, message: {m}, loc: node.loc }}));
      }}''')
    if id_checks:
        add("Identifier", f'''
    if (node.type === "Identifier"){{{"".join(id_checks)}
      }}''')

    # ---- Property / ObjectMember checks ----
    prop_checks = []
    if "$value <: or { `undefined`" in text or "`undefined`" in text:
        prop_checks.append(f'''
      if (node.value &&
          (node.value.type === "Identifier" && node.value.name === "undefined" ||
           (node.value.type === "UnaryExpression" && node.value.operator === "void"))) {{
        context.report({{ node, message: {m}, loc: node.loc }}));
      }}''')
    if "$key <: `queryKey`" in text or "queryKey" in text:
        prop_checks.append(f'''
      if (node.key.type === "Identifier" && node.key.name === "queryKey" &&
          node.value.type === "ArrayExpression") {{
        context.report({{ node, message: {m}, loc: node.loc }}));
      }}''')
    if "$key <: `id`" in text and "randomUUID" in text:
        prop_checks.append(f'''
      if (node.key.type === "Identifier" && node.key.name === "id" &&
          node.value.type === "CallExpression" &&
          node.value.callee.type === "Identifier" &&
          /^randomUUID$/.test(node.value.callee.name)) {{
        context.report({{ node, message: {m}, loc: node.loc }}));
      }}''')
    if "$key <: `enabled`" in text and "isValid" in text:
        prop_checks.append(f'''
      if (node.key.type === "Identifier" && node.key.name === "enabled" &&
          node.value.type === "CallExpression" &&
          node.value.callee.type === "Identifier" &&
          node.value.callee.name === "isValid") {{
        context.report({{ node, message: {m}, loc: node.loc }}));
      }}''')
    if prop_checks:
        add("Property", f'''
    if (node.key.type === "Identifier"){{{"".join(prop_checks)}
      }}''')

    # ---- Literal / string checks ----
    lit_checks = []
    if "JsStringLiteralExpression" in text and "hex" in text.lower():
        lit_checks.append(f'''
      if (/^#(?:[0-9A-Fa-f]{{3}}|[0-9A-Fa-f]{{6}}|[0-9A-Fa-f]{{8}})$/.test(node.value)) {{
        context.report({{ node, message: {m}, loc: node.loc }}));
        return;
      }}''')
    if "\\.svg" in text and "JsModuleSource" in text:
        lit_checks.append(f'''
      if (/\\.svg$/.test(node.value)) {{
        context.report({{ node, message: {m}, loc: node.loc }}));
        return;
      }}''')
    if "@anthropic-ai/sdk" in text or "stripe|resend" in text:
        lit_checks.append(f'''
      if (/^(?:stripe|resend|airtable|mixpanel|@anthropic-ai\\/sdk|svix)$/.test(node.value)) {{
        context.report({{ node, message: {m}, loc: node.loc }}));
        return;
      }}''')
    if "@testing-library/react" in text:
        lit_checks.append(f'''
      if (/^@testing-library\\/react$/.test(node.value)) {{
        context.report({{ node, message: {m}, loc: node.loc }}));
        return;
      }}''')
    if lit_checks:
        add("Literal", f'''
    if (typeof node.value === "string"){{{"".join(lit_checks)}
      }}''')

    # ---- VariableDeclarator checks ----
    vd_checks = []
    if "JsNumberLiteralExpression" in text:
        vd_checks.append(f'''
      if (/^[a-z].*/.test(node.id.name) && node.init &&
          (node.init.type === "Literal" && typeof node.init.value === "number" ||
           node.init.type === "UnaryExpression" &&
           node.init.argument.type === "Literal")) {{
        context.report({{ node: node.id, message: {m}, loc: node.id.loc }}));
        return;
      }}''')
    if "$init <: or { JsArrayExpression()" in text:
        vd_checks.append(f'''
      if (/^[A-Z][A-Z0-9_]+$/.test(node.id.name) && node.init &&
          node.init.type === "ArrayExpression") {{
        context.report({{ node: node.id, message: {m}, loc: node.id.loc }}));
        return;
      }}''')
    if "input" in text and "JsObjectBindingPattern" in text:
        vd_checks.append(f'''
      if (node.init &&
          node.init.type === "Identifier" &&
          node.init.name === "input" &&
          node.id.type === "ObjectPattern") {{
        context.report({{ node, message: {m}, loc: node.loc }}));
        return;
      }}''')
    if "make\\w+Routes" in text:
        vd_checks.append(f'''
      if (/^make\\w+Routes$/.test(node.id.name) && node.init &&
          node.init.type === "ArrowFunctionExpression" &&
          node.init.params.length > 0 &&
          node.init.params[0].type === "Identifier" &&
          /deps/.test(node.init.params[0].name)) {{
        context.report({{ node: node.id, message: {m}, loc: node.id.loc }}));
        return;
      }}''')
    if vd_checks:
        add("VariableDeclarator", f'''
    if (node.id.type === "Identifier"){{{"".join(vd_checks)}
      }}''')

    # ---- ClassDeclaration checks ----
    if "JsClassDeclaration" in text:
        add("ClassDeclaration", f'''
    if (node.id.type === "Identifier" &&
        /.*Repo(?:sitory)?\\s*$/.test(node.id.name)) {{
      if (node.superClass) {{
        context.report({{ node: node.superClass, message: {m}, loc: node.superClass.loc }}));
        return;
      }}
      for (const m of node.body.body) {{
        if (m.type === "MethodDefinition" && m.kind === "method" &&
            m.key.type === "Identifier" &&
            /^(?:normalize|heal)\\w*$/.test(m.key.name) &&
            m.access === "private") {{
          context.report({{ node: m.key, message: {m}, loc: m.key.loc }}));
          return;
        }}
      }}
    }}''')

    # ---- MethodDefinition checks ----
    md_checks = []
    if "$name <: `execute`" in text:
        md_checks.append(f'''
      if (node.key.type === "Identifier" && node.key.name === "execute" && node.value) {{
        const ret = node.value.returnType;
        if (ret && !(ret.typeAnnotation?.type === "TSVoidKeyword")) {{
          context.report({{ node: ret, message: {m}, loc: ret.loc }}));
          return;
        }}
        for (const p of node.value.params) {{
          if (p.typeAnnotation && p.typeAnnotation.typeAnnotation &&
              p.typeAnnotation.typeAnnotation.type === "TSTypeReference" &&
              /EnvelopeSchema$/.test(
                p.typeAnnotation.typeAnnotation.typeName?.name || "")) {{
            context.report({{
              node: p.typeAnnotation.typeAnnotation,
              message: {m},
              loc: p.typeAnnotation.loc,
            }}));
            return;
          }}
        }}
      }}''')
    if md_checks:
        add("MethodDefinition", f'''
    if (node.key.type === "Identifier"){{{"".join(md_checks)}
      }}''')

    # ---- JSX checks ----
    if "JsxOpeningElement" in text or "JsxSelfClosingElement" in text:
        add("JSXOpeningElement", f'''
    if (node.name.type === "JSXIdentifier") {{
      const tag = node.name.name;
      if (/^(input|select|textarea|label)$/.test(tag)) {{
        context.report({{ node: node.name, message: {m}, loc: node.name.loc }}));
        return;
      }}
      if (/^(table|thead|tbody|tfoot|tr|td|th)$/.test(tag)) {{
        context.report({{ node: node.name, message: {m}, loc: node.name.loc }}));
        return;
      }}
      if (tag === "Card") {{
        for (const attr of node.attributes) {{
          if (attr.type === "JSXAttribute" &&
              attr.name.type === "JSXIdentifier" &&
              attr.name.name === "feedback" &&
              attr.value && typeof attr.value.value === "string" &&
              /secondary/.test(attr.value.value)) {{
            context.report({{ node: attr, message: {m}, loc: attr.loc }}));
            return;
          }}
        }}
      }}
      if (tag === "Link") {{
        let hasOnClick = false, hasHref = false;
        for (const attr of node.attributes) {{
          if (attr.type === "JSXAttribute" &&
              attr.name.type === "JSXIdentifier") {{
            if (attr.name.name === "onClick") hasOnClick = true;
            if (attr.name.name === "href") hasHref = true;
          }}
        }}
        if (hasOnClick && !hasHref) {{
          context.report({{ node, message: {m}, loc: node.loc }}));
        }}
      }}
      for (const attr of node.attributes) {{
        if (attr.type === "JSXAttribute" &&
            attr.name.type === "JSXIdentifier" &&
            attr.name.name === "className" &&
            attr.value && typeof attr.value.value === "string") {{
          const cls = attr.value.value;
          if (/(?:^|[\\s:\\"'’])(?:max-w|min-w|max-h|min-h|w|h)-\\[[0-9.]+(?:px|rem)\\]/.test(cls)) {{
            context.report({{ node: attr, message: {m}, loc: attr.loc }}));
            return;
          }}
          if (/(?:^|[\\s:\\"'’])-?(?:gap|p|px|py|pt|pb|pl|pr|m|mx|my|mt|mb|ml|mr|space-x|space-y)-[0-9]+(?:\\.[0-9]+)?/.test(cls)) {{
            context.report({{ node: attr, message: {m}, loc: attr.loc }}));
            return;
          }}
        }}
      }}
    }}''')
        add("JSXSelfClosingElement", f'''
    if (node.name.type === "JSXIdentifier") {{
      const tag = node.name.name;
      if (/^(input|select|textarea|label)$/.test(tag)) {{
        context.report({{ node: node.name, message: {m}, loc: node.name.loc }}));
        return;
      }}
      if (/^(table|thead|tbody|tfoot|tr|td|th)$/.test(tag)) {{
        context.report({{ node: node.name, message: {m}, loc: node.name.loc }}));
        return;
      }}
    }}''')

    # ---- For loop checks ----
    if "JsForOfStatement" in text:
        add("ForOfStatement", f'''
    const bodyText = context.sourceCode.getText(node);
    if (/Array\\.from\\(\\s*\\{{/.test(bodyText) ||
        (!bodyText.includes("await") && !bodyText.includes("break") &&
         !bodyText.includes("return") &&
         (/\\.push\\(/.test(bodyText) || /\\.set\\(/.test(bodyText) ||
          /\\.add\\(/.test(bodyText) || /\\.unshift\\(/.test(bodyText)))) {{
      context.report({{ node, message: {m}, loc: node.loc }}));
    }}''')
    if "JsForInStatement" in text:
        add("ForInStatement", f'''
    context.report({{ node, message: {m}, loc: node.loc }}));
''')
    if "JsForStatement" in text:
        add("ForStatement", f'''
    context.report({{ node, message: {m}, loc: node.loc }}));
''')

    # If no visitors were generated, create a stub Program visitor
    if not visitors:
        add("Program", f'''
    // Ported from .grit rule but requires manual review of GritQL semantics
    context.report({{ node, message: {m} + " (port pending)", loc: node.loc }}));
''')

    # Build visitor object code
    visitor_parts = []
    for node_type, checks in visitors.items():
        checks_joined = "\n".join(checks)
        visitor_parts.append(f"      {node_type}(node) {{{checks_joined}\n      }},")

    rule_code = f'''// Ported from biome-plugins/{rule_name}.grit (GritQL)
// Original message: {message}
const mk = (create) => ({{
  meta: {{ type: "{severity}" }},
  create,
}});

export default {{
  rules: {{
    "{rule_name}": mk((context) => {{
      return {{
{chr(10).join(visitor_parts)}
      }};
    }}),
  }},
}};
'''

    return rule_name, rule_code


def main():
    if not os.path.isdir(GRIT_DIR):
        print(f"ERROR: {GRIT_DIR} not found", file=sys.stderr)
        sys.exit(1)

    os.makedirs(OX_DIR, exist_ok=True)

    rule_names = []
    for fname in sorted(os.listdir(GRIT_DIR)):
        if not fname.endswith(".grit"):
            continue
        rule_name = fname[:-5]
        grit_text = read(os.path.join(GRIT_DIR, fname))
        _, rule_code = build_rule(rule_name, grit_text)
        out_path = os.path.join(OX_DIR, f"{rule_name}.mjs")
        write(out_path, rule_code)
        rule_names.append(rule_name)
        print(f"PORTED: {rule_name}")

    # Rewrite index.mjs
    imports = "\n".join(
        f'import {{ rule as {name.replace("-", "_")} }} from "./{name}.mjs";'
        for name in rule_names
    )
    spreads = "\n    ".join(
        f'...{name.replace("-", "_")}.rules,' for name in rule_names
    )
    index_code = f'''import {{ rule as italianCopyJson }} from "./italian-copy-json.mjs";
import native from "./native-ports.mjs";
import p2 from "./plugin2.mjs";
import p3 from "./plugin3.mjs";
{imports}

export default {{
  meta: {{ name: "plannix" }},
  rules: {{
    ...p2.rules,
    ...p3.rules,
    ...native.rules,
    {spreads}
    "italian-copy-json": italianCopyJson,
  }},
}};
'''
    write(INDEX, index_code)
    print(f"\nWrote {INDEX} with {len(rule_names)} rules")


if __name__ == "__main__":
    main()
