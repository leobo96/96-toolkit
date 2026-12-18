// Ported from biome-plugins/no-expect-in-story-play.grit (GritQL)
// Original message: [96] Story play functions drive UI state and do not assert; move the assertion to a CT or e2e test.
const mk = (create) => ({
  meta: { type: "error" },
  create,
});

export default {
  rules: {
    "no-expect-in-story-play": mk((context) => {
      return {
      Program(node) {
    // Ported from .grit rule but requires manual review of GritQL semantics
    context.report({ node, message: "[96] Story play functions drive UI state and do not assert; move the assertion to a CT or e2e test." + " (port pending)", loc: node.loc });

      },
      };
    }),
  },
};
