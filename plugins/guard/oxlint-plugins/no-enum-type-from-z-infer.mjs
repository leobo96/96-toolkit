// Ported from biome-plugins/no-enum-type-from-z-infer.grit (GritQL)
// Original message: [96] Enum types come from the const array: `(typeof X)[number]`, not z.infer of a z.enum schema.
const mk = (create) => ({
  meta: { type: "error" },
  create,
});

export default {
  rules: {
    "no-enum-type-from-z-infer": mk((context) => {
      return {
      Program(node) {
    // Ported from .grit rule but requires manual review of GritQL semantics
    context.report({ node, message: "[96] Enum types come from the const array: `(typeof X)[number]`, not z.infer of a z.enum schema." + " (port pending)", loc: node.loc });

      },
      };
    }),
  },
};
