// Ported from biome-plugins/no-use-mock-data-toggle.grit (GritQL)
// Original message: [96] No USE_MOCK_DATA toggle; mock at the network boundary (MSW / Playwright route) instead.
const mk = (create) => ({
  meta: { type: "error" },
  create,
});

export default {
  rules: {
    "no-use-mock-data-toggle": mk((context) => {
      return {
      Identifier(node) {
    if (node.type === "Identifier"){
      if (/^USE_MOCK_DATA$/.test(node.name)) {
        context.report({ node, message: "[96] No USE_MOCK_DATA toggle; mock at the network boundary (MSW / Playwright route) instead.", loc: node.loc });
      }
      }
      },
      };
    }),
  },
};
