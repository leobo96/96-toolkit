// Ported from biome-plugins/no-bare-use-require-permission.grit (GritQL)
// Original message: [96] Bare .use(requirePermission(...)); scope it with a path: .use(\
const mk = (create) => ({
  meta: { type: "error" },
  create,
});

export default {
  rules: {
    "no-bare-use-require-permission": mk((context) => {
      return {
      Program(node) {
    // Ported from .grit rule but requires manual review of GritQL semantics
    context.report({ node, message: "[96] Bare .use(requirePermission(...)); scope it with a path: .use(\\" + " (port pending)", loc: node.loc });

      },
      };
    }),
  },
};
