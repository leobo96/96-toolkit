// Ported from biome-plugins/no-render-smoke-test-name.grit (GritQL)
// Original message: [96] Render-only smoke test; assert a behavior or a state the user can see change.
const mk = (create) => ({
  meta: { type: "error" },
  create,
});

export default {
  rules: {
    "no-render-smoke-test-name": mk((context) => {
      return {
      Program(node) {
    // Ported from .grit rule but requires manual review of GritQL semantics
    context.report({ node, message: "[96] Render-only smoke test; assert a behavior or a state the user can see change." + " (port pending)", loc: node.loc });

      },
      };
    }),
  },
};
