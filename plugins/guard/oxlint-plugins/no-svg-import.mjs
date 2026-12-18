// Ported from biome-plugins/no-svg-import.grit (GritQL)
// Original message: [96] No ad hoc .svg imports; use the project's icon set.
const mk = (create) => ({
  meta: { type: "error" },
  create,
});

export default {
  rules: {
    "no-svg-import": mk((context) => {
      return {
      Literal(node) {
    if (typeof node.value === "string"){
      if (/\.svg$/.test(node.value)) {
        context.report({ node, message: "[96] No ad hoc .svg imports; use the project's icon set.", loc: node.loc });
        return;
      }
      }
      },
      };
    }),
  },
};
