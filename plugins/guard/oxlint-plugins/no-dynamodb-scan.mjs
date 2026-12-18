// Ported from biome-plugins/no-dynamodb-scan.grit (GritQL)
// Original message: [96] No DynamoDB Scan; use Query against a key or index.
const mk = (create) => ({
  meta: { type: "error" },
  create,
});

export default {
  rules: {
    "no-dynamodb-scan": mk((context) => {
      return {
      CallExpression(node) {
    if (node.callee.type === "MemberExpression" &&
        node.callee.property.type === "Identifier" &&
        node.callee.property.name === "scan") {
      context.report({ node: node.callee.property, message: "[96] No DynamoDB Scan; use Query against a key or index.", loc: node.callee.property.loc });
    }
      },
      Identifier(node) {
    if (/^ScanCommand$/.test(node.name)) {
      context.report({ node, message: "[96] No DynamoDB Scan; use Query against a key or index.", loc: node.loc });
    }
      },
      };
    }),
  },
};
