// Ported from biome-plugins/no-switch-default-without-never.grit (GritQL)
// Original message: [96] Switch `default` must assign the value to a never-typed const (`const exhaustive: never = value`) so new cases fail to compile.
const mk = (create) => ({
  meta: { type: "error" },
  create,
});

export default {
  rules: {
    "no-switch-default-without-never": mk((context) => {
      return {
      SwitchCase(node) {
    if (node.test === null) {
      const hasNever = node.consequent.some(stmt =>
        stmt.type === "VariableDeclaration" &&
        stmt.declarations.some(d =>
          d.init && d.init.type === "TSAsExpression" &&
          d.init.typeAnnotation.type === "TSNeverKeyword"));
      if (!hasNever) {
        context.report({ node, message: "[96] Switch `default` must assign the value to a never-typed const (`const exhaustive: never = value`) so new cases fail to compile.", loc: node.loc });
      }
    }
      },
      };
    }),
  },
};
