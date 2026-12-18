// Ported from biome-plugins/no-static-async-method.grit (GritQL)
// Original message: [96] Candidate: static async method; prefer an injected instance method.
const mk = (create) => ({
  meta: { type: "error" },
  create,
});

export default {
  rules: {
    "no-static-async-method": mk((context) => {
      return {
      MethodDefinition(node) {
    if (node.kind === "method" && node.static && node.async &&
        node.key.type === "Identifier") {
      context.report({ node, message: "[96] Candidate: static async method; prefer an injected instance method.", loc: node.loc });
    }
      },
      };
    }),
  },
};
