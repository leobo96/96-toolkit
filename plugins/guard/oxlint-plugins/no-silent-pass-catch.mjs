// Ported from biome-plugins/no-silent-pass-catch.grit (GritQL)
// Original message: [96] Silent-pass guard: .catch(() => false/true/undefined) swallows the failure; assert the state instead.
const mk = (create) => ({
  meta: { type: "error" },
  create,
});

export default {
  rules: {
    "no-silent-pass-catch": mk((context) => {
      return {
      Property(node) {
    if (node.key.type === "Identifier"){
      if (node.value &&
          (node.value.type === "Identifier" && node.value.name === "undefined" ||
           (node.value.type === "UnaryExpression" && node.value.operator === "void"))) {
        context.report({ node, message: "[96] Silent-pass guard: .catch(() => false/true/undefined) swallows the failure; assert the state instead.", loc: node.loc });
      }
      }
      },
      };
    }),
  },
};
