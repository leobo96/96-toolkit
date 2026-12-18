// Ported from biome-plugins/no-hex-color-literal.grit (GritQL)
// Original message: [96] Hex color literal; use a design token (exempt the token file via biome overrides).
const mk = (create) => ({
  meta: { type: "error" },
  create,
});

export default {
  rules: {
    "no-hex-color-literal": mk((context) => {
      return {
      Literal(node) {
    if (typeof node.value === "string"){
      if (/^#(?:[0-9A-Fa-f]{3}|[0-9A-Fa-f]{6}|[0-9A-Fa-f]{8})$/.test(node.value)) {
        context.report({ node, message: "[96] Hex color literal; use a design token (exempt the token file via biome overrides).", loc: node.loc });
        return;
      }
      }
      },
      };
    }),
  },
};
