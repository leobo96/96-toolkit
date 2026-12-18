// Ported from biome-plugins/no-bare-uuid-entity-id.grit (GritQL)
// Original message: [96] Entity ids carry a domain prefix: `prefix_${randomUUID()}`.
const mk = (create) => ({
  meta: { type: "error" },
  create,
});

export default {
  rules: {
    "no-bare-uuid-entity-id": mk((context) => {
      return {
      Property(node) {
    if (node.key.type === "Identifier"){
      if (node.key.type === "Identifier" && node.key.name === "id" &&
          node.value.type === "CallExpression" &&
          node.value.callee.type === "Identifier" &&
          /^randomUUID$/.test(node.value.callee.name)) {
        context.report({ node, message: "[96] Entity ids carry a domain prefix: `prefix_${randomUUID()}`.", loc: node.loc });
      }
      }
      },
      };
    }),
  },
};
