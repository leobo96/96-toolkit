// Ported from biome-plugins/no-handler-construction-in-route.grit (GritQL)
// Original message: [96] A route never builds a handler, service or repository inline; resolve it from the DependencyRegistry (registry.get) so wiring stays in one place.
const mk = (create) => ({
  meta: { type: "error" },
  create,
});

export default {
  rules: {
    "no-handler-construction-in-route": mk((context) => {
      return {
      Program(node) {
    // Ported from .grit rule but requires manual review of GritQL semantics
    context.report({ node, message: "[96] A route never builds a handler, service or repository inline; resolve it from the DependencyRegistry (registry.get) so wiring stays in one place." + " (port pending)", loc: node.loc });

      },
      };
    }),
  },
};
