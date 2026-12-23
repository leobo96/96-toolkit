// Flags `title` on a story file's default export.
export default {
  rules: {
    "no-story-meta-title": {
      meta: { type: "problem" },
      create(context) {
        if (!context.filename.includes(".stories.")) return {};
        const unwrap = (node) => {
          if (node?.type === "TSSatisfiesExpression" || node?.type === "TSAsExpression") return unwrap(node.expression);
          if (node?.type === "CallExpression" && node.callee.property?.name === "meta") return unwrap(node.arguments[0]);
          return node;
        };
        return {
          "Program:exit"(program) {
            const topLevel = new Map(
              program.body
                .map((statement) => (statement.type === "ExportNamedDeclaration" ? statement.declaration : statement))
                .filter((statement) => statement?.type === "VariableDeclaration")
                .flatMap((statement) => statement.declarations)
                .map((declarator) => [declarator.id.name, declarator.init]),
            );
            const exported = program.body.flatMap((statement) => {
              if (statement.type === "ExportDefaultDeclaration") return [statement.declaration];
              return (statement.specifiers ?? [])
                .filter((specifier) => specifier.exported?.name === "default")
                .map((specifier) => specifier.local);
            });
            exported.map((declaration) => {
              const value = unwrap(declaration);
              const meta = value?.type === "Identifier" ? unwrap(topLevel.get(value.name)) : value;
              const node = meta?.properties?.find((property) => (property.key?.name ?? property.key?.value) === "title");
              if (node) context.report({ node, message: "[96] No title: in story meta; let Storybook auto-title from the file path." });
              return node;
            });
          },
        };
      },
    },
  },
};
