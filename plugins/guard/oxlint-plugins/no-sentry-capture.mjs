// Ported from biome-plugins/no-sentry-capture.grit (GritQL)
// Original message: [96] No Sentry.capture* in app code; report through the Logger port (the Logger adapter file itself is exempt).
const mk = (create) => ({
  meta: { type: "error" },
  create,
});

export default {
  rules: {
    "no-sentry-capture": mk((context) => {
      return {
      Program(node) {
    // Ported from .grit rule but requires manual review of GritQL semantics
    context.report({ node, message: "[96] No Sentry.capture* in app code; report through the Logger port (the Logger adapter file itself is exempt)." + " (port pending)", loc: node.loc });

      },
      };
    }),
  },
};
