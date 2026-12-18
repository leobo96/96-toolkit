// Ported from biome-plugins/no-fields-update.grit (GritQL)
// Original message: [96] No useFieldArray fields.update(); it remounts the row. Use setValue on the item path.
const mk = (create) => ({
  meta: { type: "error" },
  create,
});

export default {
  rules: {
    "no-fields-update": mk((context) => {
      return {
      Program(node) {
    // Ported from .grit rule but requires manual review of GritQL semantics
    context.report({ node, message: "[96] No useFieldArray fields.update(); it remounts the row. Use setValue on the item path." + " (port pending)", loc: node.loc });

      },
      };
    }),
  },
};
