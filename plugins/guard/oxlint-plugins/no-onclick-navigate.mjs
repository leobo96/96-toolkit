// Ported from biome-plugins/no-onclick-navigate.grit (GritQL)
// Original message: [96] Navigate with Link href (wrapping Button), not onClick router.push/navigate.
const mk = (create) => ({
  meta: { type: "error" },
  create,
});

export default {
  rules: {
    "no-onclick-navigate": mk((context) => {
      return {
      Program(node) {
    // Ported from .grit rule but requires manual review of GritQL semantics
    context.report({ node, message: "[96] Navigate with Link href (wrapping Button), not onClick router.push/navigate." + " (port pending)", loc: node.loc });

      },
      };
    }),
  },
};
