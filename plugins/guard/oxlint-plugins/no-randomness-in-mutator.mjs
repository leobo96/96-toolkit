// Ported from biome-plugins/no-randomness-in-mutator.grit (GritQL)
// Original message: [96] A mutator never mints randomness: generate the id or token in the handler and pass it in; only static create mints its own id.
const mk = (create) => ({
  meta: { type: "error" },
  create,
});

export default {
  rules: {
    "no-randomness-in-mutator": mk((context) => {
      return {
      Program(node) {
    // Ported from .grit rule but requires manual review of GritQL semantics
    context.report({ node, message: "[96] A mutator never mints randomness: generate the id or token in the handler and pass it in; only static create mints its own id." + " (port pending)", loc: node.loc });

      },
      };
    }),
  },
};
