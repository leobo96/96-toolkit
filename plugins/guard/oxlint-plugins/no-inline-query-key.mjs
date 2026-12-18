// Ported from biome-plugins/no-inline-query-key.grit (GritQL)
// Original message: [96] Inline queryKey array; build keys in the feature's query-key factory (exempt *.qk.* via biome overrides).
const mk = (create) => ({
  meta: { type: "error" },
  create,
});

export default {
  rules: {
    "no-inline-query-key": mk((context) => {
      return {
      Property(node) {
    if (node.key.type === "Identifier"){
      if (node.key.type === "Identifier" && node.key.name === "queryKey" &&
          node.value.type === "ArrayExpression") {
        context.report({ node, message: "[96] Inline queryKey array; build keys in the feature's query-key factory (exempt *.qk.* via biome overrides).", loc: node.loc });
      }
      }
      },
      };
    }),
  },
};
