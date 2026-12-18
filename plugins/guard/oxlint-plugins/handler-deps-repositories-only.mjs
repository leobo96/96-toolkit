// Ported from biome-plugins/handler-deps-repositories-only.grit (GritQL)
// Original message: [96] A module handler is injected with repositories only; another module's facts are read-only repos in core/repos; the current time is `now` on the input.
const mk = (create) => ({
  meta: { type: "warn" },
  create,
});

export default {
  rules: {
    "handler-deps-repositories-only": mk((context) => {
      return {
      Program(node) {
    // Ported from .grit rule but requires manual review of GritQL semantics
    context.report({ node, message: "[96] A module handler is injected with repositories only; another module's facts are read-only repos in core/repos; the current time is `now` on the input." + " (port pending)", loc: node.loc });

      },
      };
    }),
  },
};
