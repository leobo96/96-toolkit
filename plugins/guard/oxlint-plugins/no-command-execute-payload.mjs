// Ported from biome-plugins/no-command-execute-payload.grit (GritQL)
// Original message: [96] A command's execute returns void or an object with a status field, never a payload; if it reads or derives, make it a query handler with a dedicated POST route.
const mk = (create) => ({
  meta: { type: "error" },
  create,
});

export default {
  rules: {
    "no-command-execute-payload": mk((context) => {
      return {
      Program(node) {
    // Ported from .grit rule but requires manual review of GritQL semantics
    context.report({ node, message: "[96] A command's execute returns void or an object with a status field, never a payload; if it reads or derives, make it a query handler with a dedicated POST route." + " (port pending)", loc: node.loc });

      },
      };
    }),
  },
};
