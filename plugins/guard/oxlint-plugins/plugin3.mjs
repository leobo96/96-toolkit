// Spike: the remaining Plannix Grit rules (batch 3) as oxlint JS plugin rules.
const SKIP = new Set(["parent", "loc", "range", "start", "end", "type"]);
const walk = (node, fn) => {
  if (!node || typeof node.type !== "string") return;
  fn(node);
  for (const k of Object.keys(node)) {
    if (SKIP.has(k)) continue;
    const v = node[k];
    if (Array.isArray(v)) for (const c of v) walk(c, fn);
    else if (v && typeof v === "object") walk(v, fn);
  }
};
const any = (node, pred) => {
  let found = false;
  walk(node, (n) => {
    if (!found && pred(n)) found = true;
  });
  return found;
};
const mk = (create) => ({ meta: { type: "problem" }, create });
const jsxName = (n) =>
  n.type === "JSXIdentifier"
    ? n.name
    : n.type === "JSXMemberExpression"
      ? `${jsxName(n.object)}.${n.property.name}`
      : "";
const keyName = (k) =>
  k.type === "Identifier"
    ? k.name
    : k.type === "Literal"
      ? String(k.value)
      : null;
const callName = (c) => (c.callee.type === "Identifier" ? c.callee.name : null);
const isMember = (n, obj, prop) =>
  n.type === "MemberExpression" &&
  !n.computed &&
  n.object.type === "Identifier" &&
  n.object.name === obj &&
  n.property.type === "Identifier" &&
  n.property.name === prop;
const JUMPS = new Set([
  "AwaitExpression",
  "YieldExpression",
  "ReturnStatement",
  "BreakStatement",
  "ContinueStatement",
  "ThrowStatement",
]);

// type alias or interface whose name matches; yields property signatures inside
const declsNamed = (re, onProp) =>
  mk((context) => {
    const text = (n) => context.sourceCode.getText(n);
    const handle = (node) => {
      if (!node.id || !re.test(node.id.name)) return;
      walk(node, (n) => {
        if (n.type === "TSPropertySignature") onProp(context, n, text(n));
      });
    };
    return { TSTypeAliasDeclaration: handle, TSInterfaceDeclaration: handle };
  });

const stringish = (context, fn) => ({
  Literal(node) {
    if (typeof node.value === "string")
      fn(node, context.sourceCode.getText(node));
  },
  TemplateElement(node) {
    fn(node, node.value.raw);
  },
});

const rules = {
  "leo-handler-deps-repositories-only": declsNamed(
    /(?:Command|QueryHandler)Deps\s*$/,
    (context, n, t) => {
      if (!/^[^:]*:\s*(?:I\w+Repository|\w+Repo)\b[^\n]*$/.test(t))
        context.report({ node: n, message: "repositories only" });
    },
  ),
  "leo-no-handler-deps-on-handler": declsNamed(/Deps\s*$/, (context, n, t) => {
    if (/^[^:]*:\s*\w+(?:Command|QueryHandler)\b[^\n]*$/.test(t))
      context.report({ node: n, message: "handler dep on handler" });
  }),
  "leo-no-bare-use-require-permission": mk((context) => ({
    CallExpression(node) {
      const f = node.callee;
      if (
        f.type !== "MemberExpression" ||
        f.computed ||
        f.property.name !== "use" ||
        node.arguments.length !== 1
      )
        return;
      const a = node.arguments[0];
      if (a.type === "CallExpression" && callName(a) === "requirePermission")
        context.report({ node, message: "bare use(requirePermission)" });
    },
  })),
  "leo-no-bare-uuid-entity-id": mk((context) => ({
    Property(node) {
      if (
        node.computed ||
        node.key.type !== "Identifier" ||
        node.key.name !== "id"
      )
        return;
      const v = node.value;
      if (v.type !== "CallExpression" || v.arguments.length) return;
      if (
        callName(v) === "randomUUID" ||
        isMember(v.callee, "crypto", "randomUUID")
      )
        context.report({ node, message: "bare uuid id" });
    },
  })),
  "leo-no-camelcase-numeric-constant": mk((context) => ({
    ExportNamedDeclaration(node) {
      const d = node.declaration;
      if (!d || d.type !== "VariableDeclaration" || d.kind !== "const") return;
      for (const decl of d.declarations) {
        const i = decl.init;
        if (decl.id.type !== "Identifier" || !/^[a-z]/.test(decl.id.name) || !i)
          continue;
        const num = (x) => x.type === "Literal" && typeof x.value === "number";
        if (num(i) || (i.type === "UnaryExpression" && num(i.argument)))
          context.report({
            node: decl.id,
            message: "camelCase numeric constant",
          });
      }
    },
  })),
  "leo-no-card-secondary": mk((context) => ({
    JSXOpeningElement(node) {
      if (jsxName(node.name) !== "Card") return;
      for (const a of node.attributes) {
        if (
          a.type === "JSXAttribute" &&
          a.name.name === "feedback" &&
          a.value &&
          /["']secondary["']/.test(context.sourceCode.getText(a.value))
        )
          context.report({ node: a, message: "card secondary" });
      }
    },
  })),
  "leo-no-command-execute-payload": mk((context) => ({
    MethodDefinition(node) {
      if (keyName(node.key) !== "execute" || !node.value.async) return;
      const rt = node.value.returnType?.typeAnnotation;
      if (
        !rt ||
        rt.type !== "TSTypeReference" ||
        rt.typeName.name !== "Promise"
      )
        return;
      const ta = rt.typeArguments ?? rt.typeParameters;
      if (!ta || ta.params.length !== 1) return;
      const t = context.sourceCode.getText(ta.params[0]);
      if (!/^(?:void|\{\s*status\b[^\n]*)$/.test(t))
        context.report({ node, message: "command returns payload" });
    },
  })),
  "leo-no-declare-then-assign-constructor": mk((context) => ({
    MethodDefinition(node) {
      if (node.kind !== "constructor" || !node.value.body) return;
      walk(node.value.body, (n) => {
        if (
          n.type === "AssignmentExpression" &&
          n.operator === "=" &&
          n.left.type === "MemberExpression" &&
          n.left.object.type === "ThisExpression" &&
          !n.left.computed &&
          n.left.property.type === "Identifier" &&
          n.right.type === "Identifier" &&
          n.right.name === n.left.property.name
        )
          context.report({ node: n, message: "declare then assign" });
      });
    },
  })),
  "leo-no-enabled-on-is-valid": mk((context) => ({
    Property(node) {
      if (node.computed || keyName(node.key) !== "enabled") return;
      const v = node.value;
      if (
        (v.type === "Identifier" && v.name === "isValid") ||
        (v.type === "MemberExpression" &&
          !v.computed &&
          v.property.name === "isValid")
      )
        context.report({ node, message: "enabled on isValid" });
    },
  })),
  "leo-no-enum-type-from-z-infer": mk((context) => ({
    TSTypeReference(node) {
      if (
        /^z\.infer\s*<\s*typeof\s+\w+(?:Type|Kind)Schema\s*>$/.test(
          context.sourceCode.getText(node),
        )
      )
        context.report({ node, message: "enum type from z.infer" });
    },
  })),
  "leo-no-envelope-typed-execute": mk((context) => ({
    MethodDefinition(node) {
      if (keyName(node.key) !== "execute") return;
      walk(node, (n) => {
        if (
          n.type === "TSTypeReference" &&
          /^z\.infer\s*<\s*typeof\s+\w+EnvelopeSchema\s*>$/.test(
            context.sourceCode.getText(n),
          )
        )
          context.report({ node: n, message: "envelope typed execute" });
      });
    },
  })),
  "leo-no-expect-in-story-play": mk((context) => ({
    Property(node) {
      if (node.computed || keyName(node.key) !== "play") return;
      walk(node.value, (n) => {
        if (n.type === "CallExpression" && callName(n) === "expect")
          context.report({ node: n, message: "expect in play" });
      });
    },
  })),
  "leo-no-fields-update": mk((context) => ({
    CallExpression(node) {
      if (isMember(node.callee, "fields", "update"))
        context.report({ node, message: "fields.update" });
    },
  })),
  "leo-no-handler-construction-in-route": mk((context) => ({
    NewExpression(node) {
      if (
        node.callee.type === "Identifier" &&
        /^[A-Z][A-Za-z]*(?:QueryHandler|CommandHandler|Service|Command|Repository|Repo)$/.test(
          node.callee.name,
        )
      )
        context.report({ node, message: "handler construction in route" });
    },
  })),
  "leo-no-handler-free-function-with-deps": mk((context) => ({
    FunctionDeclaration(node) {
      if (!node.id || !/^run[A-Z]\w*$/.test(node.id.name)) return;
      const p = node.params[0];
      const end = (node.returnType ?? node.body).range[0];
      const oneLine =
        p && !/\n/.test(context.sourceCode.text.slice(p.range[0] + 4, end));
      if (oneLine && p.type === "Identifier" && p.name === "deps")
        context.report({ node: node.id, message: "free function with deps" });
    },
  })),
  "leo-no-inline-query-key": mk((context) => ({
    Property(node) {
      if (
        !node.computed &&
        keyName(node.key) === "queryKey" &&
        node.value.type === "ArrayExpression"
      )
        context.report({ node, message: "inline queryKey" });
    },
  })),
  "leo-no-legacy-vocab-in-persistence-file": mk((context) => ({
    Identifier(node) {
      if (
        /^(?:(?:Legacy|Deprecated)[A-Za-z0-9]\w*|LEGACY_[A-Za-z0-9]\w*)$/.test(
          node.name,
        )
      )
        context.report({ node, message: "legacy vocabulary" });
    },
  })),
  "leo-no-list-by-method": mk((context) => {
    const chk = (key) => {
      if (key && key.type === "Identifier" && /^list_by_\w+$/.test(key.name))
        context.report({ node: key, message: "list_by method" });
    };
    return {
      MethodDefinition(n) {
        chk(n.key);
      },
      TSMethodSignature(n) {
        chk(n.key);
      },
      FunctionDeclaration(n) {
        chk(n.id);
      },
    };
  }),
  "leo-no-maybe-prefix": mk((context) => {
    const chk = (node, key) => {
      if (
        key &&
        key.type === "Identifier" &&
        /^maybe(?:Get)?[A-Z]/.test(key.name)
      )
        context.report({ node, message: "maybe prefix" });
    };
    return {
      MethodDefinition(n) {
        chk(n, n.key);
      },
      FunctionDeclaration(n) {
        chk(n, n.id);
      },
    };
  }),
  "leo-no-module-level-let": mk((context) => ({
    VariableDeclaration(node) {
      if (node.kind !== "let") return;
      const p = node.parent;
      if (
        p.type === "Program" ||
        (p.type === "ExportNamedDeclaration" && p.parent.type === "Program")
      )
        context.report({ node, message: "module-level let" });
    },
  })),
  "leo-no-original-display-wrapper": mk((context) => ({
    ObjectExpression(node) {
      const keys = node.properties
        .filter((p) => p.type === "Property" && !p.computed)
        .map((p) => keyName(p.key));
      if (keys.includes("original") && keys.includes("display"))
        context.report({ node, message: "original/display wrapper" });
    },
  })),
  "leo-no-owned-table-in-host": mk((context) => {
    const re =
      /\b(?:LIABILITIES_TABLE_NAME|PENSION_FUNDS_TABLE_NAME|INSURANCES_TABLE_NAME|disabilityPoliciesTable|healthPoliciesTable|homePoliciesTable|lifePoliciesTable|ltcPoliciesTable)\b/;
    const seed = context.filename.endsWith("/seed-fixtures/user.ts");
    const test = (node, t) => {
      if (!re.test(t)) return;
      if (seed && /\bLIABILITIES_TABLE_NAME\b/.test(t)) return;
      context.report({ node, message: "owned table in host" });
    };
    return {
      Identifier(node) {
        test(node, node.name);
      },
      Literal(node) {
        if (typeof node.value === "string")
          test(node, context.sourceCode.getText(node));
      },
      TemplateElement(node) {
        test(node, node.value.raw);
      },
    };
  }),
  "leo-no-process-env-in-core": mk((context) => ({
    MemberExpression(node) {
      if (isMember(node, "process", "env"))
        context.report({ node, message: "process.env in core" });
    },
  })),
  "leo-no-raw-table-elements": mk((context) => ({
    JSXOpeningElement(node) {
      if (
        node.name.type === "JSXIdentifier" &&
        /^(?:table|thead|tbody|tfoot|tr|td|th)$/.test(node.name.name)
      )
        context.report({ node: node.name, message: "raw table" });
    },
  })),
  "leo-no-render-smoke-test-name": mk((context) => ({
    CallExpression(node) {
      const n = callName(node);
      if ((n !== "it" && n !== "test") || !node.arguments.length) return;
      const a = node.arguments[0];
      if (/^["'`]renders\b[^\n]*$/.test(context.sourceCode.getText(a)))
        context.report({ node: a, message: "render smoke test" });
    },
  })),
  "leo-no-repo-extends-persistence": mk((context) => ({
    ClassDeclaration(node) {
      if (
        !node.id ||
        !/Repo(?:sitory)?$/.test(node.id.name) ||
        !node.superClass
      )
        return;
      if (
        /^\w*(?:Repo|Repository|Base)\w*$/.test(
          context.sourceCode.getText(node.superClass),
        )
      )
        context.report({
          node: node.superClass,
          message: "repo extends persistence",
        });
    },
  })),
  "leo-no-repo-private-normalize": mk((context) => ({
    ClassDeclaration(node) {
      if (!node.id || !/Repo(?:sitory)?$/.test(node.id.name)) return;
      walk(node.body, (n) => {
        if (
          n.type === "MethodDefinition" &&
          n.key.type === "Identifier" &&
          /^(?:normalize|heal)\w*$/.test(n.key.name) &&
          n.accessibility === "private" &&
          context.sourceCode.getCommentsBefore(n).length === 0
        )
          context.report({ node: n.key, message: "repo private normalize" });
      });
    },
  })),
  "leo-no-route-factory-test-deps-seam": mk((context) => {
    const seam = (p) =>
      p && p.type === "Identifier" && p.name === "deps" && p.optional;
    const nl = (a, b) => /\n/.test(context.sourceCode.text.slice(a, b));
    return {
      FunctionDeclaration(node) {
        if (
          node.id &&
          /^make\w+Routes$/.test(node.id.name) &&
          seam(node.params[0]) &&
          !nl(
            node.params[0].range[0] + 4,
            (node.returnType ?? node.body).range[0],
          )
        )
          context.report({ node: node.id, message: "deps seam" });
      },
      VariableDeclarator(node) {
        if (
          node.id.type !== "Identifier" ||
          !/^make\w+Routes$/.test(node.id.name)
        )
          return;
        const f = node.init;
        if (
          f &&
          f.type === "ArrowFunctionExpression" &&
          seam(f.params[0]) &&
          !nl(f.params[0].range[0] + 4, node.range[1])
        )
          context.report({ node: node.id, message: "deps seam" });
      },
    };
  }),
  "leo-no-screaming-case-list": mk((context) => ({
    VariableDeclarator(node) {
      if (
        node.id.type !== "Identifier" ||
        !/^[A-Z][A-Z0-9_]+$/.test(node.id.name) ||
        !node.init
      )
        return;
      const i = node.init;
      if (
        i.type === "ArrayExpression" ||
        (i.type === "TSAsExpression" && i.expression.type === "ArrayExpression")
      )
        context.report({ node: node.id, message: "screaming case list" });
    },
  })),
  "leo-no-single-letter-identifier": mk((context) => {
    const honoFile = /from ['"]hono['"/]/.test(context.sourceCode.text);
    const bindings = (p, out) => {
      if (!p) return out;
      switch (p.type) {
        case "Identifier":
          out.push(p);
          break;
        case "ObjectPattern":
          for (const q of p.properties)
            bindings(q.type === "RestElement" ? q.argument : q.value, out);
          break;
        case "ArrayPattern":
          for (const q of p.elements) bindings(q, out);
          break;
        case "AssignmentPattern":
          bindings(p.left, out);
          break;
        case "RestElement":
          bindings(p.argument, out);
          break;
        case "TSParameterProperty":
          bindings(p.parameter, out);
          break;
      }
      return out;
    };
    const check = (id, declarator) => {
      if (!/^[A-Za-z]$/.test(id.name)) return;
      if (
        id.name === "t" &&
        declarator &&
        declarator.id.type === "ObjectPattern" &&
        declarator.init &&
        declarator.init.type === "CallExpression" &&
        callName(declarator.init) === "useTranslation"
      )
        return;
      if (id.name === "c" && honoFile) return;
      context.report({ node: id, message: "single-letter identifier" });
    };
    const fn = (node) => {
      for (const p of node.params)
        for (const b of bindings(p, [])) check(b, null);
    };
    return {
      VariableDeclarator(node) {
        for (const b of bindings(node.id, [])) check(b, node);
      },
      FunctionDeclaration: fn,
      FunctionExpression: fn,
      ArrowFunctionExpression: fn,
      TSDeclareFunction: fn,
      TSFunctionType: (n) => {
        for (const p of n.params)
          for (const b of bindings(p, [])) check(b, null);
      },
      CatchClause(node) {
        for (const b of bindings(node.param, [])) check(b, null);
      },
    };
  }),
  "leo-no-sst-stage-branching-in-stack": mk((context) => ({
    BinaryExpression(node) {
      if (node.operator !== "===" && node.operator !== "!==") return;
      const l = node.left;
      if (
        l.type === "MemberExpression" &&
        !l.computed &&
        l.property.name === "SST_STAGE" &&
        isMember(l.object, "process", "env")
      )
        context.report({ node, message: "SST_STAGE branching" });
    },
  })),
  "leo-no-state-reexposing-getter": mk((context) => ({
    MethodDefinition(node) {
      if (node.kind !== "get") return;
      const st = node.value.body?.body;
      if (
        !st ||
        st.length !== 1 ||
        st[0].type !== "ReturnStatement" ||
        !st[0].argument
      )
        return;
      const a = st[0].argument;
      if (a.type !== "MemberExpression" || a.computed) return;
      const thisPriv = (x) =>
        x.type === "MemberExpression" &&
        x.object.type === "ThisExpression" &&
        x.property.type === "PrivateIdentifier";
      let hit = false;
      if (thisPriv(a)) hit = true;
      else if (
        a.object.type === "MemberExpression" &&
        thisPriv(a.object) &&
        a.property.type === "Identifier" &&
        node.key.type === "Identifier" &&
        node.key.name === a.property.name
      )
        hit = true;
      else if (
        a.object.type === "ThisExpression" &&
        a.property.type === "Identifier" &&
        a.property.name.startsWith("_")
      )
        hit = true;
      if (hit) context.report({ node, message: "state re-exposing getter" });
    },
  })),
  "leo-no-static-async-method": mk((context) => ({
    MethodDefinition(node) {
      if (
        node.static &&
        node.value.async &&
        node.kind === "method" &&
        !node.value.returnType &&
        !node.value.typeParameters &&
        !node.accessibility
      )
        context.report({ node, message: "static async method" });
    },
  })),
  "leo-no-switch-default-without-never": mk((context) => ({
    SwitchCase(node) {
      if (node.test !== null) return;
      const ok = any(
        node,
        (n) =>
          n.type === "VariableDeclaration" &&
          n.kind === "const" &&
          n.declarations.some(
            (d) =>
              d.id.typeAnnotation?.typeAnnotation?.type === "TSNeverKeyword" &&
              d.init,
          ),
      );
      if (!ok) context.report({ node, message: "default without never" });
    },
  })),
  "leo-no-switch-without-default": mk((context) => ({
    SwitchStatement(node) {
      if (!any(node, (n) => n.type === "SwitchCase" && n.test === null))
        context.report({ node, message: "switch without default" });
    },
  })),
  "leo-no-testing-library-render": mk((context) => {
    const chk = (node) => {
      if (node.source && node.source.value === "@testing-library/react")
        context.report({
          node: node.source,
          message: "testing-library render",
        });
    };
    return {
      ImportDeclaration: chk,
      ExportNamedDeclaration: chk,
      ExportAllDeclaration: chk,
    };
  }),
  "leo-no-use-mock-data-toggle": mk((context) => ({
    Identifier(node) {
      if (node.name === "USE_MOCK_DATA")
        context.report({ node, message: "USE_MOCK_DATA" });
    },
  })),
  "leo-prefer-array-methods": mk((context) => {
    const text = (n) => context.sourceCode.getText(n);
    const noJump = (b) => !any(b, (n) => JUMPS.has(n.type));
    return {
      CallExpression(node) {
        const f = node.callee;
        if (
          f.type === "MemberExpression" &&
          !f.computed &&
          f.property.name === "forEach" &&
          node.arguments.length === 1
        )
          context.report({ node, message: "forEach" });
      },
      ForOfStatement(node) {
        if (node.await) return;
        if (/^Array\.from\(\s*\{\s*length/.test(text(node.right))) {
          context.report({ node, message: "for-of Array.from length" });
          return;
        }
        if (!noJump(node.body)) return;
        const acc = any(
          node.body,
          (n) =>
            n.type === "AssignmentExpression" ||
            (n.type === "CallExpression" &&
              n.callee.type === "MemberExpression" &&
              !n.callee.computed &&
              ((["push", "add", "unshift"].includes(n.callee.property.name) &&
                n.arguments.length === 1) ||
                (n.callee.property.name === "set" &&
                  n.arguments.length === 2))),
        );
        if (acc) context.report({ node, message: "accumulating for-of" });
      },
      ForInStatement(node) {
        if (noJump(node.body)) context.report({ node, message: "for-in" });
      },
      ForStatement(node) {
        const t = node.test,
          u = node.update;
        if (
          !t ||
          !u ||
          t.type !== "BinaryExpression" ||
          t.operator !== "<" ||
          t.right.type !== "MemberExpression" ||
          t.right.property.name !== "length"
        )
          return;
        if (/\+\+/.test(text(u)) && !/\+\+/.test(text(node.body)))
          context.report({ node, message: "index loop" });
      },
    };
  }),
  "no-e2e-bare-timeout": mk((context) => ({
    Property(node) {
      if (
        !node.computed &&
        keyName(node.key) === "timeout" &&
        node.value.type === "Literal" &&
        typeof node.value.value === "number"
      )
        context.report({ node: node.value, message: "bare timeout" });
    },
  })),
  "no-hand-formatted-figures": mk((context) => ({
    JSXElement(node) {
      if (jsxName(node.openingElement.name) !== "Typography") return;
      for (const c of node.children) {
        if (
          c.type !== "JSXExpressionContainer" ||
          c.expression.type !== "CallExpression"
        )
          continue;
        const call = c.expression,
          f = call.callee;
        const fmt =
          (f.type === "Identifier" &&
            /^fmt(?:Eur|Num|Perc|Quantity)[A-Za-z]*$/.test(f.name)) ||
          (f.type === "MemberExpression" &&
            !f.computed &&
            ((f.object.type === "Identifier" &&
              f.object.name === "FigureFormat" &&
              /^[A-Za-z]+$/.test(f.property.name)) ||
              f.property.name === "toLocaleString"));
        if (fmt)
          context.report({ node: call, message: "hand formatted figure" });
      }
    },
  })),
  "no-inner-measure": mk((context) => {
    const measure = /max-w-(?:measure|\[[^\]\s]*\d(?:\.\d+)?ch[^\]\s]*\])/;
    const prose = /^(?:[\s\S]*[\s"'`:])?prose(?:[\s"'`][\s\S]*)?$/;
    return {
      ...stringish(context, (node, t) => {
        if (measure.test(t)) context.report({ node, message: "inner measure" });
        if (prose.test(t) && !/max-w-none/.test(t))
          context.report({ node, message: "bare prose" });
      }),
      Identifier(node) {
        if (/^READING_MEASURE(?:_BODY)?$/.test(node.name))
          context.report({ node, message: "READING_MEASURE" });
      },
    };
  }),
  "no-mixpanel-sdk-sends": mk((context) => {
    if (
      context.filename.endsWith("/be-utils/src/mix-panel/mix-panel.clients.ts")
    )
      return {};
    const text = (n) => context.sourceCode.getText(n);
    const methods =
      /^(?:track|track_pageview|track_links|track_forms|track_with_groups|register|register_once|alias|set_group|add_group|get_group)$/;
    return {
      CallExpression(node) {
        const f = node.callee;
        if (
          f.type === "MemberExpression" &&
          !f.computed &&
          /^(?:this\.)?mp$/.test(text(f.object)) &&
          methods.test(f.property.name)
        )
          context.report({ node: f.property, message: "mixpanel sdk send" });
      },
      MemberExpression(node) {
        if (
          !node.computed &&
          node.property.name === "people" &&
          /^(?:this\.)?mp$/.test(text(node.object))
        )
          context.report({ node: node.object, message: "mixpanel people" });
      },
    };
  }),
  "no-mock-own-modules": mk((context) => ({
    CallExpression(node) {
      const f = node.callee;
      if (
        f.type !== "MemberExpression" ||
        f.computed ||
        f.object.type !== "Identifier" ||
        f.object.name !== "vi" ||
        !/^(?:mock|doMock)$/.test(f.property.name) ||
        !node.arguments.length
      )
        return;
      const a = node.arguments[0];
      if (
        /^["'`](?:(?:hono-apps|infra-config|be-utils|aws-utils|px-const|plannix-sdk|connections-sdk|fe-common|shadcn-primitives|@plannix\/[\w-]+)[/"'`]|@\/|env\/|lib\/|src\/|bc\/|\.{1,2}\/)/.test(
          context.sourceCode.getText(a),
        )
      )
        context.report({ node: a, message: "mock own module" });
    },
  })),
  "no-navigate-in-effect": mk((context) => {
    const text = (n) => context.sourceCode.getText(n);
    const effect = (c) => {
      if (c.type !== "CallExpression" || c.arguments.length !== 2) return false;
      const f = c.callee;
      if (f.type === "Identifier")
        return f.name === "useEffect" || f.name === "useLayoutEffect";
      return (
        f.type === "MemberExpression" &&
        !f.computed &&
        f.object.type === "Identifier" &&
        f.object.name === "React" &&
        (f.property.name === "useEffect" ||
          f.property.name === "useLayoutEffect")
      );
    };
    return {
      CallExpression(node) {
        const f = node.callee;
        const nav =
          (f.type === "Identifier" && f.name === "navigate") ||
          (f.type === "MemberExpression" &&
            !f.computed &&
            (f.property.name === "push" || f.property.name === "navigate") &&
            /^[a-z_]*router$/i.test(text(f.object)));
        if (!nav) return;
        for (let p = node.parent; p; p = p.parent)
          if (effect(p)) {
            context.report({ node, message: "navigate in effect" });
            return;
          }
      },
    };
  }),
  "no-nested-overload-signature": mk((context) => ({
    TSDeclareFunction(node) {
      for (let p = node.parent; p; p = p.parent) {
        if (
          p.type === "BlockStatement" &&
          /Function/.test(p.parent?.type ?? "")
        ) {
          context.report({ node, message: "nested overload" });
          return;
        }
      }
    },
  })),
  "no-observability-assertions": mk((context) => ({
    CallExpression(node) {
      if (callName(node) !== "expect" || !node.arguments.length) return;
      const a = node.arguments[0];
      if (
        /^(?:captureMessage|captureException|logSpy|consoleSpy|warnSpy)$/.test(
          context.sourceCode.getText(a),
        )
      )
        context.report({ node: a, message: "observability assertion" });
    },
  })),
  "no-raw-text-classes": mk((context) => {
    const re =
      /^[^<]*className=[^<]*(?:[^\w-]|["'`{])(?:text-(?:body-lg|body|label-sm|label|caption|overline|title-[123](?:-mobile)?|display(?:-mobile)?|numeric-(?:xl|lg)(?:-mobile)?|tag-xs|tag|xxs|receipt|\[[\d.]+(?:px|rem)\])(?:[^\w-]|$)|leading-\[)/;
    return {
      JSXOpeningElement(node) {
        if (
          !node.attributes.length ||
          /^(?:input|textarea|select|pre|text|tspan)$/.test(jsxName(node.name))
        )
          return;
        const src = context.sourceCode.text;
        const props = src.slice(
          node.attributes[0].range[0],
          node.attributes[node.attributes.length - 1].range[1],
        );
        if (re.test(props) && !/\*\*:text-/.test(props)) {
          const el = node.parent;
          context.report({
            node:
              !node.selfClosing && el.closingElement
                ? el.closingElement.name
                : node.name,
            message: "raw text class",
          });
        }
      },
    };
  }),
  "no-unknown-cast-in-tests": mk((context) => ({
    TSAsExpression(node) {
      const e = node.expression;
      if (
        e.type === "TSAsExpression" &&
        e.typeAnnotation.type === "TSUnknownKeyword"
      )
        context.report({ node: node.typeAnnotation, message: "as unknown as" });
    },
  })),
};

export default { meta: { name: "plannix3" }, rules };
