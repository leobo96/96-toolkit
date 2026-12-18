// Ported from biome-plugins/no-maybe-prefix.grit (GritQL)
// Original message: [96] Name a lookup that can return nothing find<Thing>, not maybe<Thing>.
const mk = (create) => ({
  meta: { type: "error" },
  create,
});

export default {
  rules: {
    "no-maybe-prefix": mk((context) => {
      return {
      Program(node) {
    // Ported from .grit rule but requires manual review of GritQL semantics
    context.report({ node, message: "[96] Name a lookup that can return nothing find<Thing>, not maybe<Thing>." + " (port pending)", loc: node.loc });

      },
      };
    }),
  },
};
