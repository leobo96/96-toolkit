// Ported from biome-plugins/no-testing-library-render.grit (GritQL)
// Original message: [96] No new jsdom render tests: extract the pure logic, or cover the behavior in the UI suite.
const mk = (create) => ({
  meta: { type: "error" },
  create,
});

export default {
  rules: {
    "no-testing-library-render": mk((context) => {
      return {
      Literal(node) {
    if (typeof node.value === "string"){
      if (/^@testing-library\/react$/.test(node.value)) {
        context.report({ node, message: "[96] No new jsdom render tests: extract the pure logic, or cover the behavior in the UI suite.", loc: node.loc });
        return;
      }
      }
      },
      };
    }),
  },
};
