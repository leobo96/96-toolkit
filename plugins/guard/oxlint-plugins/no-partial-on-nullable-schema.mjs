// Ported from biome-plugins/no-partial-on-nullable-schema.grit (GritQL)
// Original message: [96] .partial() on a Nullable schema half; build the command with Required.extend(unwrapNullable(Nullable).shape).
const mk = (create) => ({
  meta: { type: "error" },
  create,
});

export default {
  rules: {
    "no-partial-on-nullable-schema": mk((context) => {
      return {
      Program(node) {
    // Ported from .grit rule but requires manual review of GritQL semantics
    context.report({ node, message: "[96] .partial() on a Nullable schema half; build the command with Required.extend(unwrapNullable(Nullable).shape)." + " (port pending)", loc: node.loc });

      },
      };
    }),
  },
};
