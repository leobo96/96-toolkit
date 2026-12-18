// Ported from biome-plugins/no-process-env-in-core.grit (GritQL)
// Original message: [96] No process.env in core/: take the value in through the module factory arguments.
const mk = (create) => ({
  meta: { type: "error" },
  create,
});

export default {
  rules: {
    "no-process-env-in-core": mk((context) => {
      return {
      Program(node) {
    // Ported from .grit rule but requires manual review of GritQL semantics
    context.report({ node, message: "[96] No process.env in core/: take the value in through the module factory arguments." + " (port pending)", loc: node.loc });

      },
      };
    }),
  },
};
