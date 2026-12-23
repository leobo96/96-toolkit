// Flags `import { x }` followed by `export { x }` or `export default x`; a module's index.ts export list is the one exception.
export default {
  rules: {
    "no-import-reexport": {
      meta: { type: "problem" },
      create(context) {
        if (/(^|\/)index\.tsx?$/.test(context.filename)) return {};
        const imported = [];
        return {
          ImportDeclaration(node) {
            imported.push(...node.specifiers.map((specifier) => specifier.local.name));
          },
          "Program:exit"(program) {
            program.body
              .filter((s) => s.type === "ExportDefaultDeclaration" && imported.includes(s.declaration.name))
              .map((node) => context.report({ node, message: "[96] A file exports what it defines: import from the defining file instead of re-exporting an imported name." }));
            program.body
              .filter((statement) => statement.type === "ExportNamedDeclaration" && !statement.source && !statement.declaration)
              .flatMap((statement) => statement.specifiers)
              .filter((specifier) => imported.includes(specifier.local.name))
              .map((node) => context.report({ node, message: "[96] A file exports what it defines: import from the defining file instead of re-exporting an imported name." }));
          },
        };
      },
    },
  },
};
