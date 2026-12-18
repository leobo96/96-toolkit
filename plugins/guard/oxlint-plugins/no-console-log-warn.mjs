// Ported from biome-plugins/no-console-log-warn.grit (GritQL)
// Original message: [96] No console.log/warn in production code; use the Logger port, or delete debug chatter. Apply to non-test files via biome overrides and scope scripts, CLIs and seed tools out (console is their interface).
const mk = (create) => ({
  meta: { type: "error" },
  create,
});

export default {
  rules: {
    "no-console-log-warn": mk((context) => {
      return {
      CallExpression(node) {
    if (node.callee.type === "MemberExpression" &&
        node.callee.object.type === "Identifier" &&
        node.callee.object.name === "console" &&
        node.callee.property.type === "Identifier" &&
        /^(log|warn)$/.test(node.callee.property.name)) {
      context.report({ node, message: "[96] No console.log/warn in production code; use the Logger port, or delete debug chatter. Apply to non-test files via biome overrides and scope scripts, CLIs and seed tools out (console is their interface).", loc: node.loc });
    }
      },
      };
    }),
  },
};
