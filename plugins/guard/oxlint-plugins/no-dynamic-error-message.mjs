// Ported from biome-plugins/no-dynamic-error-message.grit (GritQL)
// Original message: [96] Error messages are static; carry variable data in fields or `cause`, not in the message string.
const mk = (create) => ({
  meta: { type: "error" },
  create,
});

export default {
  rules: {
    "no-dynamic-error-message": mk((context) => {
      return {
      CallExpression(node) {
    if (node.callee.type === "Identifier" &&
        /\w*Error$/.test(node.callee.name) &&
        node.arguments.length >= 1) {
      const msg = node.arguments[0];
      if ((msg.type === "BinaryExpression" && msg.operator === "+") ||
          msg.type === "TemplateLiteral") {
        context.report({ node: msg, message: "[96] Error messages are static; carry variable data in fields or `cause`, not in the message string.", loc: msg.loc });
      }
    }
      },
      };
    }),
  },
};
