// Ported from biome-plugins/no-module-level-let.grit (GritQL)
// Original message: [96] No module-level mutable state; own it in a Provider ref/state.
const mk = (create) => ({
  meta: { type: "error" },
  create,
});

export default {
  rules: {
    "no-module-level-let": mk((context) => {
      return {
      Program(node) {
    // Ported from .grit rule but requires manual review of GritQL semantics
    context.report({ node, message: "[96] No module-level mutable state; own it in a Provider ref/state." + " (port pending)", loc: node.loc });

      },
      };
    }),
  },
};
