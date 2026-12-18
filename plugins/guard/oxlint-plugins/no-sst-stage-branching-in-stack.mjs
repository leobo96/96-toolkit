// Ported from biome-plugins/no-sst-stage-branching-in-stack.grit (GritQL)
// Original message: [96] No process.env.SST_STAGE comparison in a stack file; STAGE-derived values go in sst-config (static-config.ts / table-config.ts).
const mk = (create) => ({
  meta: { type: "error" },
  create,
});

export default {
  rules: {
    "no-sst-stage-branching-in-stack": mk((context) => {
      return {
      Program(node) {
    // Ported from .grit rule but requires manual review of GritQL semantics
    context.report({ node, message: "[96] No process.env.SST_STAGE comparison in a stack file; STAGE-derived values go in sst-config (static-config.ts / table-config.ts)." + " (port pending)", loc: node.loc });

      },
      };
    }),
  },
};
