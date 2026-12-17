// Spike: Plannix Grit rules ported to an oxlint JS plugin (ESLint-compatible API).
const strings = (re, message) => ({
  meta: { type: "problem" },
  create(context) {
    const test = (node, text) => {
      if (typeof text === "string" && re.test(text))
        context.report({ node, message });
    };
    return {
      Literal(node) {
        test(node, node.value);
      },
      TemplateElement(node) {
        test(node, node.value.cooked ?? node.value.raw);
      },
    };
  },
});

// className="..." only (Grit: JsxAttribute name=className, value=JsxString)
const classNameAttr = (re, message) => ({
  meta: { type: "problem" },
  create(context) {
    return {
      JSXAttribute(node) {
        if (node.name.name !== "className") return;
        const v = node.value;
        if (
          v &&
          v.type === "Literal" &&
          typeof v.value === "string" &&
          re.test(v.value)
        )
          context.report({ node: v, message });
      },
    };
  },
});

const jsxName = (n) =>
  n.type === "JSXIdentifier"
    ? n.name
    : n.type === "JSXMemberExpression"
      ? `${jsxName(n.object)}.${n.property.name}`
      : "";

const importSource = (test, message, fileOk = () => true) => ({
  meta: { type: "problem" },
  create(context) {
    if (!fileOk(context.filename)) return {};
    const check = (node) => {
      const s = node.source;
      if (s && typeof s.value === "string" && test(s.value))
        context.report({ node: s, message });
    };
    return {
      ImportDeclaration: check,
      ExportNamedDeclaration: check,
      ExportAllDeclaration: check,
    };
  },
});

const callMember = (names, message, extra = () => true) => ({
  meta: { type: "problem" },
  create(context) {
    return {
      CallExpression(node) {
        const f = node.callee;
        if (
          f.type !== "MemberExpression" ||
          f.computed ||
          f.property.type !== "Identifier"
        )
          return;
        if (names.includes(f.property.name) && extra(node, f))
          context.report({ node: f.property, message });
      },
    };
  },
});

const rules = {
  // ---- class-string rules (any string / template chunk / object key)
  "no-numeric-z-index": strings(
    /(?:^|[^\w-])(?:-?z-(?:[3-9]|1[1-9]|[2-9][0-9]|[0-9]{3,}|\[)|\[z-index:)/,
    "named z level",
  ),
  "no-font-weight-classes": strings(
    /(?:^|[^\w-])font-(?:medium|semibold|bold)(?:[^\w-]|$)/,
    "font weight from Typography",
  ),
  "no-inline-grid-class": strings(
    /(?:^|[\s"'`])(?:[\w-]+:)*inline-grid(?:[\s"'`]|$)/,
    "inline-grid",
  ),
  "no-none-size-class": strings(
    /(?:^|[\s"'`])(?:[\w-]+:)*-?(?:max-(?:h|block|inline)|min-(?:h|w|block|inline))-none(?:[\s"'`]|$)/,
    "none size",
  ),
  "no-legacy-text-sizes": strings(
    /(?:^|[^\w-])text-(?:xs|sm|base|lg|xl)(?:[^\w-]|$)/,
    "legacy text size",
  ),
  // ---- className attribute only
  "leo-no-arbitrary-tailwind-size": classNameAttr(
    /(?:^|[\s:"'])(?:max-w|min-w|max-h|min-h|w|h)-\[[0-9.]+(?:px|rem)\]/,
    "arbitrary size",
  ),
  "leo-no-raw-tailwind-spacing": classNameAttr(
    /(?:^|[\s:"'])-?(?:gap|p|px|py|pt|pb|pl|pr|m|mx|my|mt|mb|ml|mr|space-x|space-y)-[0-9]+(?:\.[0-9]+)?(?:[\s"']|$)/,
    "raw spacing",
  ),
  "leo-no-literal-motion-duration": {
    meta: { type: "problem" },
    create(context) {
      return {
        Property(node) {
          const k = node.key;
          const name =
            k.type === "Identifier"
              ? k.name
              : k.type === "Literal"
                ? k.value
                : null;
          if (
            name === "duration" &&
            node.value.type === "Literal" &&
            typeof node.value.value === "number"
          )
            context.report({ node, message: "literal duration" });
        },
        JSXAttribute(node) {
          const v = node.value;
          if (
            v &&
            v.type === "Literal" &&
            typeof v.value === "string" &&
            /(?:^|[\s:"'])duration-[0-9]+(?:[\s"']|$)/.test(v.value)
          )
            context.report({ node: v, message: "literal duration class" });
        },
      };
    },
  },
  "leo-no-hex-color-literal": {
    meta: { type: "problem" },
    create(context) {
      return {
        Literal(node) {
          if (
            typeof node.value === "string" &&
            /^#(?:[0-9A-Fa-f]{3}|[0-9A-Fa-f]{6}|[0-9A-Fa-f]{8})$/.test(
              node.value,
            ) &&
            node.parent.type !== "JSXAttribute"
          )
            context.report({ node, message: "hex colour" });
        },
      };
    },
  },
  // ---- syntax rules
  "leo-no-console-log-warn": {
    meta: { type: "problem" },
    create(context) {
      return {
        CallExpression(node) {
          const f = node.callee;
          if (
            f.type === "MemberExpression" &&
            !f.computed &&
            f.object.type === "Identifier" &&
            f.object.name === "console" &&
            (f.property.name === "log" || f.property.name === "warn")
          )
            context.report({ node, message: "console.log/warn" });
        },
      };
    },
  },
  "leo-no-as-cast": {
    meta: { type: "problem" },
    create(context) {
      const isConst = (t) =>
        t.type === "TSTypeReference" &&
        t.typeName.type === "Identifier" &&
        t.typeName.name === "const";
      return {
        TSAsExpression(node) {
          if (!isConst(node.typeAnnotation))
            context.report({
              node: node.typeAnnotation,
              message: "no as cast",
            });
        },
        TSTypeAssertion(node) {
          if (!isConst(node.typeAnnotation))
            context.report({
              node: node.typeAnnotation,
              message: "no as cast",
            });
        },
      };
    },
  },
  "leo-no-svg-import": importSource((s) => s.endsWith(".svg"), "svg import"),
  "leo-no-raw-form-elements": {
    meta: { type: "problem" },
    create(context) {
      return {
        JSXOpeningElement(node) {
          if (/^(?:input|select|textarea|label)$/.test(jsxName(node.name)))
            context.report({ node: node.name, message: "raw form element" });
        },
      };
    },
  },
  "no-raw-text-elements": {
    meta: { type: "problem" },
    create(context) {
      const roleProps =
        /className=[\s\S]*(?:[^\w-]|["'`{])(?:text-(?:body-lg|body|label-sm|label|caption|overline|title-[123]|display|numeric-(?:xl|lg)|tag|xxs|receipt|\[[\d.]+(?:px|rem)\])(?:[^\w-]|$)|leading-\[)/;
      const hasEl = (n) => {
        let f = false;
        const w = (x) => {
          if (f || !x || typeof x.type !== "string") return;
          if (x.type === "JSXElement") {
            f = true;
            return;
          }
          for (const k of Object.keys(x)) {
            if (k === "parent" || k === "loc" || k === "range") continue;
            const v = x[k];
            if (Array.isArray(v)) v.forEach(w);
            else if (v && typeof v === "object") w(v);
          }
        };
        node_children(n).forEach(w);
        return f;
      };
      const node_children = (n) => n.children;
      return {
        JSXElement(node) {
          if (
            context.filename.endsWith("/data-display/typography/typography.tsx")
          )
            return;
          const open = node.openingElement;
          if (open.selfClosing || !node.closingElement) return;
          const n = jsxName(open.name);
          const at = node.closingElement.name;
          const attrs = open.attributes;
          if (/^(?:p|h[1-6])$/.test(n))
            return context.report({ node: at, message: "raw text element" });
          if (n !== "span") return;
          if (attrs.length === 0)
            return context.report({ node: at, message: "raw span" });
          const src = context.sourceCode.text;
          const props = src.slice(
            attrs[0].range[0],
            attrs[attrs.length - 1].range[1],
          );
          if (!/className=[\s\S]*(?:text|font|leading)-/.test(props)) return;
          if (/aria-hidden/.test(props) && !roleProps.test(props)) return;
          if (!hasEl(node))
            context.report({ node: at, message: "raw span with text class" });
        },
      };
    },
  },
  "no-brand-color-on-typography": {
    meta: { type: "problem" },
    create(context) {
      const bad = (v) => typeof v === "string" && /brand_/.test(v);
      return {
        JSXOpeningElement(node) {
          const n = jsxName(node.name);
          if (n !== "Typography" && n !== "NumberText") return;
          for (const a of node.attributes) {
            if (
              a.type === "JSXAttribute" &&
              a.name.name === "colorScheme" &&
              bad(a.value?.value)
            )
              context.report({ node: a, message: "brand colour" });
            if (
              a.type === "JSXSpreadAttribute" &&
              a.argument.type === "ObjectExpression"
            )
              for (const p of a.argument.properties)
                if (p.key?.name === "colorScheme" && bad(p.value?.value))
                  context.report({ node: p, message: "brand colour" });
          }
        },
      };
    },
  },
  "no-typography-title-in-card-header": {
    meta: { type: "problem" },
    create(context) {
      return {
        JSXElement(node) {
          const open = node.openingElement;
          if (jsxName(open.name) !== "Typography") return;
          if (
            !open.attributes.some(
              (a) =>
                a.type === "JSXAttribute" &&
                a.name.name === "preset" &&
                a.value?.value === "title-3",
            )
          )
            return;
          for (let p = node.parent; p; p = p.parent)
            if (
              p.type === "JSXElement" &&
              jsxName(p.openingElement.name) === "Card.Header"
            )
              return context.report({ node, message: "Card.Title" });
        },
      };
    },
  },
  "leo-no-returntype-of-module-factory": {
    meta: { type: "problem" },
    create(context) {
      return {
        TSTypeReference(node) {
          if (
            /^ReturnType\s*<\s*typeof\s+create\w+Module\s*>$/.test(
              context.sourceCode.getText(node),
            )
          )
            context.report({ node, message: "module interface" });
        },
      };
    },
  },
  "leo-no-randomness-in-mutator": {
    meta: { type: "problem" },
    create(context) {
      const isRandom = (c) => {
        const f = c.callee;
        if (f.type === "Identifier") return f.name === "randomUUID";
        if (
          f.type === "MemberExpression" &&
          f.object.type === "Identifier" &&
          f.property.type === "Identifier"
        )
          return (
            (f.object.name === "Math" && f.property.name === "random") ||
            (f.object.name === "crypto" && f.property.name === "randomUUID")
          );
        return false;
      };
      return {
        CallExpression(node) {
          if (!isRandom(node)) return;
          for (let p = node.parent; p; p = p.parent)
            if (p.type === "MethodDefinition") {
              if (!p.static)
                context.report({ node, message: "randomness in mutator" });
              return;
            }
        },
      };
    },
  },
  // ---- import bans
  "no-sentry-sdk-import": importSource(
    (s) => /^@sentry\/(?:aws-serverless|node)$/.test(s),
    "sentry sdk",
    (f) =>
      !/\/be-utils\/src\/(?:logging\/sentry-logger\.adapter|observability\/sentry-runtime)\.ts$/.test(
        f,
      ),
  ),
  "no-mixpanel-browser-import": importSource(
    (s) => /^mixpanel-browser(?:\/.*)?$/.test(s),
    "mixpanel-browser",
    (f) => !f.endsWith("/tracking/src/TrackingService/TrackingService.ts"),
  ),
  "leo-no-vendor-sdk-in-modules": importSource(
    (s) =>
      /^(?:stripe|resend|airtable|mixpanel|@anthropic-ai\/sdk|svix)$/.test(s),
    "vendor sdk",
  ),
  // ---- Playwright
  "leo-no-wait-for-timeout": callMember(["waitForTimeout"], "waitForTimeout"),
  "no-e2e-positional-locator": callMember(
    ["first", "last", "nth"],
    "positional locator",
  ),
  "no-e2e-raw-css-locator": {
    meta: { type: "problem" },
    create(context) {
      return {
        CallExpression(node) {
          const f = node.callee;
          if (
            f.type !== "MemberExpression" ||
            f.computed ||
            f.property.name !== "locator"
          )
            return;
          const a = node.arguments[0];
          if (
            node.arguments.length !== 1 ||
            !a ||
            a.type !== "Literal" ||
            typeof a.value !== "string"
          )
            return;
          const raw = context.sourceCode.getText(a);
          if (raw === '"body"' || raw === '"html"') return;
          context.report({ node: a, message: "raw css locator" });
        },
      };
    },
  },
  "no-plain-playwright-test": {
    meta: { type: "problem" },
    create(context) {
      return {
        ImportDeclaration(node) {
          if (
            node.source.value !== "@playwright/test" ||
            node.importKind === "type"
          )
            return;
          if (
            node.specifiers.some(
              (s) =>
                s.type === "ImportSpecifier" &&
                s.importKind !== "type" &&
                ["test", "expect"].includes(s.imported.name),
            )
          )
            context.report({ node, message: "plain playwright test" });
        },
      };
    },
  },
  // ================= batch 2 =================
  "leo-no-dynamodb-scan": {
    meta: { type: "problem" },
    create(context) {
      return {
        CallExpression(node) {
          const f = node.callee;
          if (
            f.type === "MemberExpression" &&
            !f.computed &&
            f.property.type === "Identifier" &&
            f.property.name === "scan"
          )
            context.report({ node, message: "dynamodb scan" });
        },
        Identifier(node) {
          if (node.name !== "ScanCommand") return;
          const p = node.parent;
          if (p.type === "ImportSpecifier" || p.type === "ExportSpecifier")
            return;
          if (
            p.type === "Property" &&
            p.key === node &&
            !p.computed &&
            !p.shorthand
          )
            return;
          if (
            p.type === "MemberExpression" &&
            p.property === node &&
            !p.computed
          )
            return;
          context.report({ node, message: "dynamodb ScanCommand" });
        },
      };
    },
  },
  "leo-no-destructure-input": {
    meta: { type: "problem" },
    create(context) {
      return {
        VariableDeclaration(node) {
          if (node.kind !== "const") return;
          for (const d of node.declarations)
            if (
              d.id.type === "ObjectPattern" &&
              d.init &&
              d.init.type === "Identifier" &&
              d.init.name === "input"
            )
              return context.report({ node, message: "destructured input" });
        },
      };
    },
  },
  "leo-no-undefined-assignment": {
    meta: { type: "problem" },
    create(context) {
      const isUndef = (n) =>
        n && n.type === "Identifier" && n.name === "undefined";
      const bad = (v) =>
        isUndef(v) ||
        (v.type === "LogicalExpression" &&
          v.operator === "??" &&
          isUndef(v.right)) ||
        (v.type === "ConditionalExpression" &&
          (isUndef(v.consequent) || isUndef(v.alternate)));
      return {
        Property(node) {
          if (
            node.kind !== "init" ||
            node.method ||
            node.shorthand ||
            node.parent.type !== "ObjectExpression"
          )
            return;
          if (bad(node.value))
            context.report({ node, message: "assigning undefined" });
        },
      };
    },
  },
  "leo-no-partial-on-nullable-schema": {
    meta: { type: "problem" },
    create(context) {
      return {
        CallExpression(node) {
          const f = node.callee;
          if (
            f.type === "MemberExpression" &&
            !f.computed &&
            f.property.name === "partial" &&
            f.object.type === "Identifier" &&
            /^\w*NullableSchema$/.test(f.object.name)
          )
            context.report({ node, message: "partial on nullable" });
        },
      };
    },
  },
  "leo-no-link-onclick-without-href": {
    meta: { type: "problem" },
    create(context) {
      return {
        JSXOpeningElement(node) {
          if (jsxName(node.name) !== "Link" || node.selfClosing) return;
          const names = node.attributes
            .filter((a) => a.type === "JSXAttribute")
            .map((a) => a.name.name);
          if (names.includes("onClick") && !names.includes("href"))
            context.report({ node, message: "Link onClick without href" });
        },
      };
    },
  },
  "leo-no-sentry-capture": {
    meta: { type: "problem" },
    create(context) {
      if (
        /\/[^/]*(?:sentry[^/]*(?:logger|runtime)|logger[^/]*adapter)[^/]*$/.test(
          context.filename,
        )
      )
        return {};
      return {
        CallExpression(node) {
          const f = node.callee;
          if (
            f.type === "MemberExpression" &&
            !f.computed &&
            f.object.type === "Identifier" &&
            f.object.name === "Sentry" &&
            /^capture\w*$/.test(f.property.name)
          )
            context.report({ node, message: "Sentry.capture" });
        },
      };
    },
  },
  "no-e2e-regex-name": {
    meta: { type: "problem" },
    create(context) {
      const isRegex = (n) => n && n.type === "Literal" && n.regex;
      return {
        Property(node) {
          if (
            node.parent.type === "ObjectExpression" &&
            !node.computed &&
            ((node.key.type === "Identifier" && node.key.name === "name") ||
              (node.key.type === "Literal" && node.key.value === "name")) &&
            isRegex(node.value)
          )
            context.report({ node, message: "regex name" });
        },
        CallExpression(node) {
          const f = node.callee;
          if (
            f.type === "MemberExpression" &&
            !f.computed &&
            f.property.name === "getByLabel" &&
            node.arguments.length === 1 &&
            isRegex(node.arguments[0])
          )
            context.report({ node, message: "regex label" });
        },
      };
    },
  },
  "leo-no-silent-pass-catch": {
    meta: { type: "problem" },
    create(context) {
      return {
        CallExpression(node) {
          const f = node.callee;
          if (
            f.type !== "MemberExpression" ||
            f.computed ||
            f.property.name !== "catch" ||
            node.arguments.length !== 1
          )
            return;
          const a = node.arguments[0];
          if (
            a.type !== "ArrowFunctionExpression" ||
            a.params.length !== 0 ||
            a.body.type === "BlockStatement"
          )
            return;
          const b = a.body;
          if (
            (b.type === "Literal" && typeof b.value === "boolean") ||
            (b.type === "Identifier" && b.name === "undefined")
          )
            context.report({ node: b, message: "silent catch" });
        },
      };
    },
  },
  "leo-no-called-with-assertion": {
    meta: { type: "problem" },
    create(context) {
      const boundary =
        /(?:slack|stripe|mixpanel|activecampaign|airtable|flanks|intercom|helix|spoki|saltedge|sqs|dynamo|ddb|redis|sentry|beacon|scheduler|notifier|sendEmail|trackEvent|peopleSet|opt_out|capture(?:Exception|Event|Failure)|emitOtelLog|loggerError|(?:error|warn|log|console)Spy)/is;
      const exact =
        /^(?:send|put|get|query|post|deleteItem|trigger|fetch|fetchMock|fetchImpl|validatedFetch|publish|(?:client|stub)\.(?:get|put|delete)|(?:.*\.)?publish)$/s;
      return {
        CallExpression(node) {
          const f = node.callee;
          if (
            f.type !== "MemberExpression" ||
            f.computed ||
            !/^(?:toHaveBeenCalledWith|toHaveBeenLastCalledWith|toHaveBeenNthCalledWith)$/.test(
              f.property.name,
            )
          )
            return;
          const e = f.object;
          if (
            e.type !== "CallExpression" ||
            e.callee.type !== "Identifier" ||
            e.callee.name !== "expect" ||
            e.arguments.length !== 1
          )
            return;
          const subj = context.sourceCode.getText(e.arguments[0]);
          if (boundary.test(subj) || exact.test(subj)) return;
          context.report({
            node: f.property,
            message: "interaction assertion",
          });
        },
      };
    },
  },
  "leo-no-dynamic-error-message": {
    meta: { type: "problem" },
    create(context) {
      return {
        NewExpression(node) {
          const c = node.callee;
          if (
            c.type !== "Identifier" ||
            !/^\w*Error$/.test(c.name) ||
            node.arguments.length < 1
          )
            return;
          const m = node.arguments[0];
          if (
            (m.type === "BinaryExpression" && m.operator === "+") ||
            (m.type === "TemplateLiteral" && m.expressions.length > 0)
          )
            context.report({ node: m, message: "dynamic error message" });
        },
      };
    },
  },
  "leo-no-locale-string-methods": {
    meta: { type: "problem" },
    create(context) {
      return {
        CallExpression(node) {
          const f = node.callee;
          if (
            f.type === "MemberExpression" &&
            !f.computed &&
            /^(?:toLocaleDateString|toLocaleTimeString|toLocaleString)$/.test(
              f.property.name,
            )
          )
            context.report({ node: f.property, message: "toLocale*" });
        },
      };
    },
  },
  "leo-no-onclick-navigate": {
    meta: { type: "problem" },
    create(context) {
      const found = (n) => {
        if (!n || typeof n.type !== "string") return false;
        if (n.type === "CallExpression") {
          const f = n.callee;
          if (
            f.type === "MemberExpression" &&
            !f.computed &&
            (f.property.name === "push" || f.property.name === "replace")
          )
            return true;
          if (f.type === "Identifier" && f.name === "navigate") return true;
        }
        for (const k of Object.keys(n)) {
          if (k === "parent" || k === "loc" || k === "range") continue;
          const v = n[k];
          if (Array.isArray(v)) {
            if (v.some((x) => x && typeof x.type === "string" && found(x)))
              return true;
          } else if (v && typeof v.type === "string" && found(v)) return true;
        }
        return false;
      };
      return {
        JSXAttribute(node) {
          if (node.name.name === "onClick" && node.value && found(node.value))
            context.report({ node, message: "onClick navigate" });
        },
      };
    },
  },
  "no-registry-outside-wiring": {
    meta: { type: "problem" },
    create(context) {
      if (
        /\/(?:functions|scripts)\//.test(context.filename) ||
        context.filename.endsWith("/registry.middleware.ts")
      )
        return {};
      return {
        NewExpression(node) {
          if (
            node.callee.type === "Identifier" &&
            node.callee.name === "DependencyRegistry"
          )
            context.report({ node, message: "registry outside wiring" });
        },
      };
    },
  },
};

export default { meta: { name: "plannix" }, rules };
