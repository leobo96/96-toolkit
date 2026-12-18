// Ported from biome-plugins/no-enabled-on-is-valid.grit (GritQL)
// Original message: [96] `enabled` gated on isValid alone lags useWatch; gate on a predicate derived from the watched values.
const mk = (create) => ({
  meta: { type: "error" },
  create,
});

export default {
  rules: {
    "no-enabled-on-is-valid": mk((context) => {
      return {
      Property(node) {
    if (node.key.type === "Identifier"){
      if (node.key.type === "Identifier" && node.key.name === "enabled" &&
          node.value.type === "CallExpression" &&
          node.value.callee.type === "Identifier" &&
          node.value.callee.name === "isValid") {
        context.report({ node, message: "[96] `enabled` gated on isValid alone lags useWatch; gate on a predicate derived from the watched values.", loc: node.loc });
      }
      }
      },
      };
    }),
  },
};
