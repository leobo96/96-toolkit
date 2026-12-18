// Ported from biome-plugins/no-locale-string-methods.grit (GritQL)
// Original message: [96] Don't call toLocale*String; format through the project's date/number formatters.
const mk = (create) => ({
  meta: { type: "error" },
  create,
});

export default {
  rules: {
    "no-locale-string-methods": mk((context) => {
      return {
      CallExpression(node) {
    if (node.callee.type === "MemberExpression" &&
        node.callee.property.type === "Identifier" &&
        /^(toLocaleDateString|toLocaleTimeString|toLocaleString)$/.test(node.callee.property.name)) {
      context.report({ node: node.callee.property, message: "[96] Don't call toLocale*String; format through the project's date/number formatters.", loc: node.callee.property.loc });
    }
      },
      };
    }),
  },
};
