// Ported from biome-plugins/no-list-by-method.grit (GritQL)
// Original message: [96] No list_by_x methods; filter through list options (a filter expression), or justify the extra method in one line.
const mk = (create) => ({
  meta: { type: "error" },
  create,
});

export default {
  rules: {
    "no-list-by-method": mk((context) => {
      return {
      Program(node) {
    // Ported from .grit rule but requires manual review of GritQL semantics
    context.report({ node, message: "[96] No list_by_x methods; filter through list options (a filter expression), or justify the extra method in one line." + " (port pending)", loc: node.loc });

      },
      };
    }),
  },
};
