// Ported from biome-plugins/no-single-letter-identifier.grit (GritQL)
// Original message: [96] No single-letter names (`_` is allowed); name the value for what it is.
const mk = (create) => ({
  meta: { type: "error" },
  create,
});

export default {
  rules: {
    "no-single-letter-identifier": mk((context) => {
      return {
      Identifier(node) {
    if (node.type === "Identifier"){
      if (/^[A-Za-z]$/.test(node.name) && node.name !== "_") {
        context.report({ node, message: "[96] No single-letter names (`_` is allowed); name the value for what it is.", loc: node.loc });
      }
      }
      },
      };
    }),
  },
};
