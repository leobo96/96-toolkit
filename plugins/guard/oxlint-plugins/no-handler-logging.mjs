// Flags logger and console calls in handlers and flows (.ch.ts / .qh.ts / .flow.ts).
export default {
  rules: {
    "no-handler-logging": {
      meta: { type: "problem" },
      create(context) {
        if (!/\.(ch|qh|flow)\.ts$/.test(context.filename)) return {};
        return {
          CallExpression(node) {
            if (node.callee.type !== "MemberExpression") return;
            const target = node.callee.object;
            const name = target.name ?? target.property?.name ?? "";
            if (/^console$|logger$/i.test(name)) context.report({ node, message: "[96] Handlers and flows never log: return the outcome or throw, and let the wiring layer log it." });
          },
        };
      },
    },
  },
};
