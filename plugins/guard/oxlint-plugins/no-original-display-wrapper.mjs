// Ported from biome-plugins/no-original-display-wrapper.grit (GritQL)
// Original message: [96] No { original, display } wrapper; use two sibling keys `xxx` + `xxx_in_display_currency`.
const mk = (create) => ({
  meta: { type: "error" },
  create,
});

export default {
  rules: {
    "no-original-display-wrapper": mk((context) => {
      return {
      Program(node) {
    // Ported from .grit rule but requires manual review of GritQL semantics
    context.report({ node, message: "[96] No { original, display } wrapper; use two sibling keys `xxx` + `xxx_in_display_currency`." + " (port pending)", loc: node.loc });

      },
      };
    }),
  },
};
