// Flags logger and console calls in command and query handlers (.ch.ts / .qh.ts).
export default {
  rules: {
    "no-handler-logging": {
      meta: { type: "problem" },
      create(context) {
        if (!/\.(ch|qh)\.ts$/.test(context.filename)) return {};
        return {
          CallExpression(node) {
            if (node.callee.type !== "MemberExpression") return;
            const target = node.callee.object;
            const name = target.name ?? target.property?.name ?? "";
            if (/^console$|logger$/i.test(name)) context.report({ node, message: "[96] Handlers never log: return the outcome or throw, and let the wiring layer log it." });
          },
        };
      },
    },
  },
};
