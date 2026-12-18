// Ported from biome-plugins/no-called-with-assertion.grit (GritQL)
// Original message: [96] Interaction assertion in a UI test; assert the visible result instead (scope this rule to UI test globs). Spies on boundary names (Slack, Stripe, Mixpanel, ActiveCampaign, Airtable, Flanks, Intercom, Helix, Spoki, SQS, DynamoDB, Redis, Sentry, scheduler, notifier, fetch, publish) are exempt by name; keep any other only for a true boundary call.
const mk = (create) => ({
  meta: { type: "error" },
  create,
});

export default {
  rules: {
    "no-called-with-assertion": mk((context) => {
      return {
      CallExpression(node) {
    if (node.callee.type === "MemberExpression" &&
        node.callee.object.type === "CallExpression" &&
        node.callee.object.callee.type === "Identifier" &&
        node.callee.object.callee.name === "expect" &&
        node.callee.property.type === "Identifier" &&
        /^(toHaveBeenCalledWith|toHaveBeenLastCalledWith|toHaveBeenNthCalledWith)$/.test(node.callee.property.name)) {
      context.report({ node: node.callee.property, message: "[96] Interaction assertion in a UI test; assert the visible result instead (scope this rule to UI test globs). Spies on boundary names (Slack, Stripe, Mixpanel, ActiveCampaign, Airtable, Flanks, Intercom, Helix, Spoki, SQS, DynamoDB, Redis, Sentry, scheduler, notifier, fetch, publish) are exempt by name; keep any other only for a true boundary call.", loc: node.callee.property.loc });
    }
      },
      };
    }),
  },
};
