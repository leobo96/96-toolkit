// Ported from biome-plugins/no-wait-for-timeout.grit (GritQL)
// Original message: [96] Fixed sleep in a Playwright spec races the page; use a web-first assertion, waitForLoadState, expect.poll, or hold the mock with a gate (e.g. createGate()) until released.
const mk = (create) => ({
  meta: { type: "error" },
  create,
});

export default {
  rules: {
    "no-wait-for-timeout": mk((context) => {
      return {
      Program(node) {
    // Ported from .grit rule but requires manual review of GritQL semantics
    context.report({ node, message: "[96] Fixed sleep in a Playwright spec races the page; use a web-first assertion, waitForLoadState, expect.poll, or hold the mock with a gate (e.g. createGate()) until released." + " (port pending)", loc: node.loc });

      },
      };
    }),
  },
};
