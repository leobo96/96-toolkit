// Ported from biome-plugins/no-screaming-case-list.grit (GritQL)
// Original message: [96] ALL_CAPS is for numbers, never lists; name taxonomy arrays in camelCase (`coverageTypes`).
const mk = (create) => ({
  meta: { type: "error" },
  create,
});

export default {
  rules: {
    "no-screaming-case-list": mk((context) => {
      return {
      VariableDeclarator(node) {
    if (node.id.type === "Identifier"){
      if (/^[A-Z][A-Z0-9_]+$/.test(node.id.name) && node.init &&
          node.init.type === "ArrayExpression") {
        context.report({ node: node.id, message: "[96] ALL_CAPS is for numbers, never lists; name taxonomy arrays in camelCase (`coverageTypes`).", loc: node.id.loc });
        return;
      }
      }
      },
      };
    }),
  },
};
