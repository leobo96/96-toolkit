// Ported from biome-plugins/no-returntype-of-module-factory.grit (GritQL)
// Original message: [96] Declare the module interface; never ReturnType<typeof createXModule>.
const mk = (create) => ({
  meta: { type: "error" },
  create,
});

export default {
  rules: {
    "no-returntype-of-module-factory": mk((context) => {
      return {
      Program(node) {
    // Ported from .grit rule but requires manual review of GritQL semantics
    context.report({ node, message: "[96] Declare the module interface; never ReturnType<typeof createXModule>." + " (port pending)", loc: node.loc });

      },
      };
    }),
  },
};
