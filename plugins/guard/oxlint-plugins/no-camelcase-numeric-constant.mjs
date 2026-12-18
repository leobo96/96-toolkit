// Ported from biome-plugins/no-camelcase-numeric-constant.grit (GritQL)
// Original message: [96] Exported numeric constants are SCREAMING_SNAKE_CASE (`MAX_RETRIES`).
const mk = (create) => ({
  meta: { type: "error" },
  create,
});

export default {
  rules: {
    "no-camelcase-numeric-constant": mk((context) => {
      return {
      VariableDeclarator(node) {
    if (node.id.type === "Identifier"){
      if (/^[a-z].*/.test(node.id.name) && node.init &&
          (node.init.type === "Literal" && typeof node.init.value === "number" ||
           node.init.type === "UnaryExpression" &&
           node.init.argument.type === "Literal")) {
        context.report({ node: node.id, message: "[96] Exported numeric constants are SCREAMING_SNAKE_CASE (`MAX_RETRIES`).", loc: node.id.loc });
        return;
      }
      }
      },
      };
    }),
  },
};
