// Ported from biome-plugins/no-declare-then-assign-constructor.grit (GritQL)
// Original message: [96] Declare-then-assign constructor; use a parameter property (`private readonly deps: XDeps`).
const mk = (create) => ({
  meta: { type: "error" },
  create,
});

export default {
  rules: {
    "no-declare-then-assign-constructor": mk((context) => {
      return {
      Program(node) {
    // Ported from .grit rule but requires manual review of GritQL semantics
    context.report({ node, message: "[96] Declare-then-assign constructor; use a parameter property (`private readonly deps: XDeps`)." + " (port pending)", loc: node.loc });

      },
      };
    }),
  },
};
