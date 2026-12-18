// Ported from biome-plugins/no-undefined-assignment.grit (GritQL)
// Original message: [96] Never assign undefined; omit the key with a conditional spread: ...(x != null && { key: x }).
const mk = (create) => ({
  meta: { type: "error" },
  create,
});

export default {
  rules: {
    "no-undefined-assignment": mk((context) => {
      return {
      Property(node) {
    if (node.key.type === "Identifier"){
      if (node.value &&
          (node.value.type === "Identifier" && node.value.name === "undefined" ||
           (node.value.type === "UnaryExpression" && node.value.operator === "void"))) {
        context.report({ node, message: "[96] Never assign undefined; omit the key with a conditional spread: ...(x != null && { key: x }).", loc: node.loc });
      }
      }
      },
      };
    }),
  },
};
