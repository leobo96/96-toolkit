// Ported from biome-plugins/no-route-factory-test-deps-seam.grit (GritQL)
// Original message: [96] No makeXRoutes(deps?) seam that exists only for tests; extract a pure function instead.
const mk = (create) => ({
  meta: { type: "error" },
  create,
});

export default {
  rules: {
    "no-route-factory-test-deps-seam": mk((context) => {
      return {
      VariableDeclarator(node) {
    if (node.id.type === "Identifier"){
      if (/^make\w+Routes$/.test(node.id.name) && node.init &&
          node.init.type === "ArrowFunctionExpression" &&
          node.init.params.length > 0 &&
          node.init.params[0].type === "Identifier" &&
          /deps/.test(node.init.params[0].name)) {
        context.report({ node: node.id, message: "[96] No makeXRoutes(deps?) seam that exists only for tests; extract a pure function instead.", loc: node.id.loc });
        return;
      }
      }
      },
      };
    }),
  },
};
