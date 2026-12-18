// Ported from biome-plugins/no-literal-motion-duration.grit (GritQL)
// Original message: [96] Literal motion duration; use the motion duration tokens.
const mk = (create) => ({
  meta: { type: "error" },
  create,
});

export default {
  rules: {
    "no-literal-motion-duration": mk((context) => {
      return {
      VariableDeclarator(node) {
    if (node.id.type === "Identifier"){
      if (/^[a-z].*/.test(node.id.name) && node.init &&
          (node.init.type === "Literal" && typeof node.init.value === "number" ||
           node.init.type === "UnaryExpression" &&
           node.init.argument.type === "Literal")) {
        context.report({ node: node.id, message: "[96] Literal motion duration; use the motion duration tokens.", loc: node.id.loc });
        return;
      }
      }
      },
      };
    }),
  },
};
