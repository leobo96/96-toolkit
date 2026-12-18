// Ported from biome-plugins/no-repo-private-normalize.grit (GritQL)
// Original message: [96] Repo owns no private normalize/heal; read-boundary reconciliation lives on the Sanitizer.
const mk = (create) => ({
  meta: { type: "error" },
  create,
});

export default {
  rules: {
    "no-repo-private-normalize": mk((context) => {
      return {
      ClassDeclaration(node) {
    if (node.id.type === "Identifier" &&
        /.*Repo(?:sitory)?\s*$/.test(node.id.name)) {
      if (node.superClass) {
        context.report({ node: node.superClass, message: "[96] Repo owns no private normalize/heal; read-boundary reconciliation lives on the Sanitizer.", loc: node.superClass.loc });
        return;
      }
      for (const m of node.body.body) {
        if (m.type === "MethodDefinition" && m.kind === "method" &&
            m.key.type === "Identifier" &&
            /^(?:normalize|heal)\w*$/.test(m.key.name) &&
            m.access === "private") {
          context.report({ node: m.key, message: "[96] Repo owns no private normalize/heal; read-boundary reconciliation lives on the Sanitizer.", loc: m.key.loc });
          return;
        }
      }
    }
      },
      };
    }),
  },
};
