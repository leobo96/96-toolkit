// Ported from biome-plugins/no-handler-free-function-with-deps.grit (GritQL)
// Original message: [96] Handlers are classes with constructor deps; no exported run<Thing>(deps, arg) function.
const mk = (create) => ({
  meta: { type: "error" },
  create,
});

export default {
  rules: {
    "no-handler-free-function-with-deps": mk((context) => {
      return {
      Program(node) {
    // Ported from .grit rule but requires manual review of GritQL semantics
    context.report({ node, message: "[96] Handlers are classes with constructor deps; no exported run<Thing>(deps, arg) function." + " (port pending)", loc: node.loc });

      },
      };
    }),
  },
};
