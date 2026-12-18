// Ported from biome-plugins/no-handler-deps-on-handler.grit (GritQL)
// Original message: [96] A handler never takes another handler as a dep; merge the commands or compose a read view.
const mk = (create) => ({
  meta: { type: "error" },
  create,
});

export default {
  rules: {
    "no-handler-deps-on-handler": mk((context) => {
      return {
      Program(node) {
    // Ported from .grit rule but requires manual review of GritQL semantics
    context.report({ node, message: "[96] A handler never takes another handler as a dep; merge the commands or compose a read view." + " (port pending)", loc: node.loc });

      },
      };
    }),
  },
};
