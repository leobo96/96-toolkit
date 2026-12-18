// Ported from biome-plugins/no-raw-tailwind-spacing.grit (GritQL)
// Original message: [96] Raw numeric Tailwind spacing in className; use the semantic spacing tokens.
const mk = (create) => ({
  meta: { type: "error" },
  create,
});

export default {
  rules: {
    "no-raw-tailwind-spacing": mk((context) => {
      return {
      Program(node) {
    // Ported from .grit rule but requires manual review of GritQL semantics
    context.report({ node, message: "[96] Raw numeric Tailwind spacing in className; use the semantic spacing tokens." + " (port pending)", loc: node.loc });

      },
      };
    }),
  },
};
