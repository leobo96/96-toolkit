// Ported from biome-plugins/no-switch-without-default.grit (GritQL)
// Original message: [96] Switch needs `default: { const _exhaustive: never = value; ... }` so new cases fail to compile. When switching on a property of a union (`x.type`), assign the whole object `x`.
const mk = (create) => ({
  meta: { type: "error" },
  create,
});

export default {
  rules: {
    "no-switch-without-default": mk((context) => {
      return {
      SwitchStatement(node) {
    const hasDefault = node.cases.some(c => c.test === null);
    if (!hasDefault) {
      context.report({ node, message: "[96] Switch needs `default: { const _exhaustive: never = value; ... }` so new cases fail to compile. When switching on a property of a union (`x.type`), assign the whole object `x`.", loc: node.loc });
    }
      },
      SwitchCase(node) {
    if (node.test === null) {
      const hasNever = node.consequent.some(stmt =>
        stmt.type === "VariableDeclaration" &&
        stmt.declarations.some(d =>
          d.init && d.init.type === "TSAsExpression" &&
          d.init.typeAnnotation.type === "TSNeverKeyword"));
      if (!hasNever) {
        context.report({ node, message: "[96] Switch needs `default: { const _exhaustive: never = value; ... }` so new cases fail to compile. When switching on a property of a union (`x.type`), assign the whole object `x`.", loc: node.loc });
      }
    }
      },
      };
    }),
  },
};
