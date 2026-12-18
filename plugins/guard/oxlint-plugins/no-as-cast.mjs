// Ported from biome-plugins/no-as-cast.grit (GritQL)
// Original message: [96] No `as` casts except `as const`; narrow with safeParse or fix the upstream type.
const mk = (create) => ({
  meta: { type: "error" },
  create,
});

export default {
  rules: {
    "no-as-cast": mk((context) => {
      return {
      TSAsExpression(node) {
    context.report({ node: node.typeAnnotation, message: "[96] No `as` casts except `as const`; narrow with safeParse or fix the upstream type.", loc: node.typeAnnotation.loc });

      },
      };
    }),
  },
};
