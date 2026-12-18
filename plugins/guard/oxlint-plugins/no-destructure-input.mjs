// Ported from biome-plugins/no-destructure-input.grit (GritQL)
// Original message: [96] Don't destructure the input parameter; read input.field so each field names the object it comes from.
const mk = (create) => ({
  meta: { type: "error" },
  create,
});

export default {
  rules: {
    "no-destructure-input": mk((context) => {
      return {
      VariableDeclarator(node) {
    if (node.id.type === "Identifier"){
      if (node.init &&
          node.init.type === "Identifier" &&
          node.init.name === "input" &&
          node.id.type === "ObjectPattern") {
        context.report({ node, message: "[96] Don't destructure the input parameter; read input.field so each field names the object it comes from.", loc: node.loc });
        return;
      }
      }
      },
      };
    }),
  },
};
