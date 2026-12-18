// Ported from biome-plugins/no-arbitrary-tailwind-size.grit (GritQL)
// Original message: [96] Arbitrary Tailwind size (e.g. max-w-[560px]); use a named size token.
const mk = (create) => ({
  meta: { type: "error" },
  create,
});

export default {
  rules: {
    "no-arbitrary-tailwind-size": mk((context) => {
      return {
      Program(node) {
    // Ported from .grit rule but requires manual review of GritQL semantics
    context.report({ node, message: "[96] Arbitrary Tailwind size (e.g. max-w-[560px]); use a named size token." + " (port pending)", loc: node.loc });

      },
      };
    }),
  },
};
